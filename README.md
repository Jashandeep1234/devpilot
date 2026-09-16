# 🚀 DevPilot — AI-Powered Codebase Intelligence Platform

**DevPilot** is a full-stack, enterprise-grade AI codebase assistant that indexes your GitHub repositories into vector embeddings and provides real-time, context-aware RAG (Retrieval-Augmented Generation) chat with precise source code line citations.

---

## 🌟 Key Features

- **🔑 GitHub OAuth 2.0 Authentication**: Seamless single sign-on with GitHub to import and access your public and private repositories.
- **⚡ Automated Repository Chunker & Indexer**: Parses repository source code files into semantic chunks and generates high-dimensional vector embeddings.
- **🔍 Vector Store Search (PgVector)**: Cosine similarity search over 3072-dimensional embeddings stored directly in PostgreSQL with the `pgvector` extension.
- **💬 Real-Time SSE Chat Streaming**: Token-by-token streaming chat responses powered by Spring AI and Google Gemini 2.0 Flash (`gemini-2.0-flash`).
- **📌 Source File Line Citations**: Every AI response includes clickable citations with exact file paths and line ranges.
- **🎨 Modern Responsive UI**: Next.js 16 App Router interface built with Shadcn UI, Tailwind CSS, dark/light theme switching, and glassmorphism styling.

---

## 🛠️ Architecture & Tech Stack

```mermaid
graph TD
    User([User Browser]) -->|Next.js App Router / Port 3000| Frontend[Client - Next.js 16 + React]
    Frontend -->|OAuth2 / REST API / Port 8080| Backend[Backend - Spring Boot 3 + Java 21]
    Frontend -->|SSE EventStream| Backend
    Backend -->|OAuth2 Sign-In| GitHub[GitHub API]
    Backend -->|Spring AI RAG & Embeddings| Gemini[Google Gemini 2.0 Flash / text-embedding-004]
    Backend -->|Vector & JPA Persistence| Postgres[(PostgreSQL 16 + PgVector / Port 5434)]
```

### **Tech Stack Breakdown**

| Component | Technology | Description |
|---|---|---|
| **Frontend** | Next.js 16, React 19, Tailwind CSS, Shadcn UI | Modern App Router UI with responsive design & streaming support |
| **State & Data** | TanStack React Query | Cache management and seamless client state syncing |
| **Backend** | Spring Boot 3, Java 21, Spring AI 2.0 | Reactive asynchronous AI service & REST endpoints |
| **AI / LLM** | Google Gemini 2.0 Flash (`gemini-2.0-flash`) | Fast inference model for chat generation |
| **Embedding Model** | Google `text-embedding-004` | 3072-dimensional vector embedding generation |
| **Vector Store** | PostgreSQL 16 + PgVector | Vector storage with Cosine Distance distance matching |
| **Authentication** | Spring Security OAuth2 + GitHub | Session-based authentication with GitHub user scopes |

---

## 📋 Prerequisites

Make sure you have the following installed on your machine before running DevPilot:

- **Java**: JDK 21 or higher
- **Node.js**: v18.0.0 or higher
- **Docker & Docker Compose**: For running PostgreSQL + PgVector
- **Google Gemini API Key**: Obtainable from [Google AI Studio](https://aistudio.google.com/)
- **GitHub OAuth App**: Create an OAuth app on [GitHub Developer Settings](https://github.com/settings/developers)
  - **Homepage URL**: `http://localhost:3000`
  - **Authorization callback URL**: `http://localhost:8080/login/oauth2/code/github`

---

## ⚙️ Configuration & Setup

### 1. Database Setup (Docker)

Start the PostgreSQL database with `pgvector` enabled:

```bash
docker-compose up -d
```

This starts PostgreSQL on port `5434` with user `devpilot`, password `password`, and database `Jashanekam`.

### 2. Backend Configuration

Set up environment variables or update `backend/src/main/resources/application.properties`:

```properties
# Spring Datasource
spring.datasource.url=jdbc:postgresql://localhost:5434/Jashanekam
spring.datasource.username=devpilot
spring.datasource.password=password

# GitHub OAuth2
spring.security.oauth2.client.registration.github.client-id=YOUR_GITHUB_CLIENT_ID
spring.security.oauth2.client.registration.github.client-secret=YOUR_GITHUB_CLIENT_SECRET

# Google Gemini AI Key & Models
spring.ai.google.genai.api-key=YOUR_GEMINI_API_KEY
spring.ai.google.genai.chat.model=gemini-2.0-flash
spring.ai.google.genai.embedding.model=text-embedding-004

# PgVector Dimensions
spring.ai.vectorstore.pgvector.dimensions=3072
spring.ai.vectorstore.pgvector.distance-type=COSINE_DISTANCE
```

### 3. Frontend Configuration

Create `client/.env.local`:

```env
NEXT_PUBLIC_API_BASE_URL=http://localhost:8080
```

---

## 🏃 Running the Application

### Step 1: Start PostgreSQL (PgVector)

```bash
docker-compose up -d
```

### Step 2: Start Spring Boot Backend

Navigate to `backend` directory and run:

```bash
# Windows
.\mvnw.cmd spring-boot:run

# Linux / macOS
./mvnw spring-boot:run
```

The backend server will start at `http://localhost:8080`.

### Step 3: Start Next.js Frontend

Navigate to `client` directory and run:

```bash
npm install
npm run dev
```

The frontend server will start at `http://localhost:3000`.

---

## 🗺️ Application Routes & APIs

### Frontend Routes
- `http://localhost:3000/` — DevPilot Home Page (Product introduction & Sign In action)
- `http://localhost:3000/login` — Sign In page with GitHub OAuth redirect button
- `http://localhost:3000/dashboard` — Repository dashboard & workspace overview
- `http://localhost:3000/dashboard/repositories` — GitHub repository list & indexing controls
- `http://localhost:3000/chat/[repoId]` — Interactive codebase chat & streaming RAG session

### Key Backend API Endpoints
- `GET /oauth2/authorization/github` — Initiates GitHub OAuth authentication
- `GET /api/auth/me` — Fetches current authenticated user context
- `POST /api/auth/logout` — Logs out and clears user HTTP session
- `GET /api/repos` — Lists user GitHub repositories
- `POST /api/repos/{repoId}/index` — Triggers background repository file chunking & vector indexing
- `GET /api/chat/sessions/{sessionId}/messages` — SSE stream endpoint for real-time AI responses

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).
