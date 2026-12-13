# MeshAI

MeshAI is a full-stack AI-powered assistant that allows users
to upload documents to a knowledge base and ask questions
through an interactive chat interface. It uses
Retrieval-Augmented Generation (RAG), MongoDB, and Nebius AI
to generate context-aware responses.

**Live:** <https://mytodoapps.ignorelist.com>

## Tech stack

- React
- TypeScript
- Express
- MongoDB
- Node.js
- Docker
- Caddy
- AWS EC2
- GitHub Actions
- Nebius AI

## Getting started

### Prerequisites

- Node.js 20+
- Docker and Docker Compose
- Nebius AI API key

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/lanzpascual17-cyber/ai-se_project_mesh-ai.git
   ```

2. Navigate to the project directory:

   ```bash
   cd ai-se_project_mesh-ai
   ```

3. Copy `.env.example` to `.env`:

   ```bash
   cp .env.example .env
   ```

4. Fill in the required environment variables and set
   `SITE_ADDRESS` to `localhost`.

5. Start the application using Docker:

   ```bash
   docker compose up --build
   ```

6. Open http://localhost in your browser.

### Running in development mode

1. Install all project dependencies:

   ```bash
   npm run install:all
   ```

2. Make sure MongoDB is running locally.

3. Configure the `.env` file inside the `server` directory
   with the required backend environment variables.

4. Start the frontend and backend:

   ```bash
   npm run dev
   ```

5. Open http://localhost:5173 in your browser.

## Required environment variables

| Variable         | Description                                                           |
| ---------------- | --------------------------------------------------------------------- |
| `JWT_SECRET`     | Secret key used to sign authentication tokens                         |
| `NEBIUS_API_KEY` | API key used to access the Nebius AI service                          |
| `MONGO_URI`      | MongoDB connection string                                             |
| `SITE_ADDRESS`   | Domain name used by Caddy. Use localhost for local Docker development |

## Optional environment variables

| Variable   | Description                                        |
| ---------- | -------------------------------------------------- |
| `PORT`     | Backend server port. Defaults to 3000              |
| `NODE_ENV` | Application environment: development or production |

Never commit your `.env` files or expose API keys and secrets.
Use `.env.example` as a configuration template.
