package devpilot.backend.service.ai;

import com.fasterxml.jackson.databind.ObjectMapper;
import devpilot.backend.dto.ChatMessageResponse;
import devpilot.backend.dto.CitationDto;
import devpilot.backend.entity.ChatMessage;
import devpilot.backend.entity.MessageRole;
import devpilot.backend.repository.ChatMessageRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.ai.chat.client.ChatClient;
import org.springframework.ai.chat.model.ChatModel;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Component;
import org.springframework.web.servlet.mvc.method.annotation.SseEmitter;

import java.io.IOException;
import java.util.List;
import java.util.UUID;

/**
 * Generation step: call Gemini via Spring AI and stream tokens to the browser over SSE.
 *
 * <p>The Gemini SDK's streaming is blocking (ResponseStream iterates over an HTTP body),
 * so we run it in a virtual thread to avoid blocking Tomcat's NIO thread pool.
 * Objects are serialised explicitly as JSON so Spring doesn't attempt to use a missing
 * SSE-specific converter.
 */
@Component
@RequiredArgsConstructor
@Slf4j
public class ChatStreamHandler {

    private static final ObjectMapper MAPPER = new ObjectMapper().registerModule(new com.fasterxml.jackson.datatype.jsr310.JavaTimeModule());

    private final ChatModel chatModel;
    private final ChatMessageRepository chatMessageRepository;
    private final CitationMapper citationMapper;

    public SseEmitter stream(
            UUID sessionId,
            ChatMessageResponse savedUserMessage,
            List<CitationDto> citations,
            String systemPrompt,
            String userPrompt) {

        SseEmitter emitter = new SseEmitter(RagSettings.STREAM_TIMEOUT_MS);

        // Run blocking Gemini I/O in a virtual thread so we never block Tomcat NIO threads.
        Thread.ofVirtual().name("gemini-stream-" + sessionId).start(() -> {
            StringBuilder fullReply = new StringBuilder();
            try {
                // 1. Send the persisted user message back so the client can replace the optimistic one.
                sendJson(emitter, "user_message", savedUserMessage);

                // 2. Stream tokens from Gemini synchronously (blocking in this virtual thread).
                ChatClient.builder(chatModel)
                        .build()
                        .prompt()
                        .system(systemPrompt)
                        .user(userPrompt)
                        .stream()
                        .content()
                        .doOnNext(token -> appendToken(emitter, fullReply, token))
                        .doOnError(err -> {
                            log.error("Chat stream error", err);
                            emitter.completeWithError(err);
                        })
                        .doOnComplete(() -> completeStream(emitter, sessionId, fullReply, citations))
                        .blockLast(); // blocks this virtual thread until Gemini finishes

            } catch (Exception ex) {
                log.error("Unexpected error in chat stream thread", ex);
                emitter.completeWithError(ex);
            }
        });

        return emitter;
    }

    // ── helpers ────────────────────────────────────────────────────────────────

    private void appendToken(SseEmitter emitter, StringBuilder fullReply, String token) {
        fullReply.append(token);
        try {
            // token is a plain string; serialise it as a JSON string so the client can JSON.parse it.
            emitter.send(SseEmitter.event()
                    .name("token")
                    .data(MAPPER.writeValueAsString(token), MediaType.APPLICATION_JSON));
        } catch (IOException ex) {
            throw new IllegalStateException("Failed to send token over SSE", ex);
        }
    }

    private void completeStream(
            SseEmitter emitter,
            UUID sessionId,
            StringBuilder fullReply,
            List<CitationDto> citations) {
        try {
            ChatMessage assistant = chatMessageRepository.save(ChatMessage.builder()
                    .sessionId(sessionId)
                    .role(MessageRole.ASSISTANT)
                    .content(fullReply.toString())
                    .citations(citationMapper.toJson(citations))
                    .build());

            sendJson(emitter, "assistant_message", toMessageResponse(assistant));

            emitter.send(SseEmitter.event()
                    .name("done")
                    .data("\"[DONE]\"", MediaType.APPLICATION_JSON));
            emitter.complete();
        } catch (Exception ex) {
            log.error("Error completing chat stream", ex);
            emitter.completeWithError(ex);
        }
    }

    /** Serialise {@code payload} to JSON and send it as an SSE event. */
    private void sendJson(SseEmitter emitter, String eventName, Object payload) throws IOException {
        emitter.send(SseEmitter.event()
                .name(eventName)
                .data(MAPPER.writeValueAsString(payload), MediaType.APPLICATION_JSON));
    }

    private ChatMessageResponse toMessageResponse(ChatMessage message) {
        return new ChatMessageResponse(
                message.getId(),
                message.getRole(),
                message.getContent(),
                citationMapper.fromJson(message.getCitations()),
                message.getCreatedAt());
    }
}
