package devpilot.backend.service;

import devpilot.backend.entity.user;
import devpilot.backend.repository.UserRepository;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.encrypt.TextEncryptor;
import org.springframework.stereotype.Service;

import java.util.Map;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class UserService {
    public final UserRepository userRepository;
    public final TextEncryptor tokenEncryptor;

    @Transactional
    public user upsertFromGitHub(Map<String, Object> attributes, String accessToken, String scopes) {
        Long githubId = Long.valueOf(
                String.valueOf(attributes.get("id"))
        );

        String login = String.valueOf(
                attributes.get("login")
        );

        String name = attributes.get("name") != null
                ? String.valueOf(attributes.get("name"))
                : login;

        String avatarUrl = attributes.get("avatar_url") != null
                ? String.valueOf(attributes.get("avatar_url"))
                : null;

        String encryptedToken = tokenEncryptor.encrypt(accessToken);

        user user = userRepository
                .findByGithubId(githubId)
                .orElseGet(user::new);

        user.setGithubId(githubId);
        user.setGithubUsername(login);
        user.setDisplayname(name);
        user.setAvtaarUrl(avatarUrl);
        user.setAccessToken(encryptedToken);
        user.setTokenScopes(scopes);

        return userRepository.save(user);
    }

    @Transactional()// readonly error
    public user requiredById(UUID id){
        return userRepository.findById(id)
                .orElseThrow(()->new IllegalArgumentException("user not found"));
    }

    public String decryptAccessToken(user user){
        return tokenEncryptor.decrypt(user.getAccessToken());
    }

    private static Long tolong(Object value){
        if(value instanceof Number number){
            return number.longValue();
        }
        return Long.parseLong(String.valueOf(value));
    }


}
