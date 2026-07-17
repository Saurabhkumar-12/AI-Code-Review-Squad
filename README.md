# AI Code Review Squad 🤖🔍

AI Code Review Squad is a full-stack, multi-agent code review platform. It analyzes code diffs using four specialized, parallel AI review agents and compiles the results into a prioritized, interactive audit report using a lead orchestrator agent.

## Features

- **Parallel Review Agents**: Concurrently runs 4 specialized agents:
  - **Security Agent**: Checks for OWASP vulnerabilities, credentials exposure, and code injection issues.
  - **Style Agent**: Evaluates styling, linting violations, naming consistency, and readability.
  - **Test Coverage Agent**: Identifies missing test cases, boundary conditions, and quality assurance gaps.
  - **Architecture Agent**: Checks design patterns, SOLID principles, performance bottlenecking, and coupling.
- **Lead Orchestrator**: Merges and deduplicates findings, prioritizes them as **Blockers**, **Suggestions**, or **Nitpicks**, and compiles a markdown executive summary.
- **Premium Glassmorphic Dashboard**: A stunning, animated developer workspace built with React, Vite, Tailwind, Framer Motion, and Lucide React.
- **Unified Port Server**: Can serve the React frontend static build directly from the Node.js backend for zero-config single-port hosting.
- **Interactive Diff Viewer**: Renders the diff and injects agent findings inline under the exact line numbers.

---

## Directory Structure

```text
├── backend/
│   ├── agents/
│   │   ├── securityAgent.js      # Security Agent Prompt & Logic
│   │   ├── styleAgent.js         # Style Agent Prompt & Logic
│   │   ├── testCoverageAgent.js  # QA & Test Agent Prompt & Logic
│   │   ├── architectureAgent.js  # Design Pattern Agent Prompt & Logic
│   │   └── orchestratorAgent.js  # Consolidation & Deduplication Agent
│   ├── services/
│   │   └── llmClient.js          # Reusable Anthropic API call wrapper
│   ├── package.json              # Express server dependencies
│   ├── server.js                 # API endpoint & static serving configuration
│   ├── .env.example              # Template backend env
│   └── .env                      # Local backend configs (created during setup)
│
├── frontend/
│   ├── src/
│   │   ├── pages/
│   │   │   └── Dashboard.jsx     # Main Glassmorphism Workbench UI
│   │   ├── App.jsx               # Entry component routing
│   │   └── index.css             # Main styling, Tailwind & scrollbar styles
│   ├── package.json              # Frontend React dependencies
│   ├── .env.example              # Template frontend env
│   └── .env                      # Local frontend configs
```

---

## Setup & Installation

### Prerequisite
Ensure [Node.js](https://nodejs.org/) (v18 or higher) is installed.

### 1. Backend Configuration
Navigate to the `backend/` directory:
```bash
cd backend
```
Create a `.env` file from the example:
```bash
cp .env.example .env
```
Open the `.env` file and fill in your Anthropic API Key:
```env
PORT=5000
ANTHROPIC_API_KEY="your-actual-anthropic-api-key-here"
```
Install backend dependencies:
```bash
npm install
```

### 2. Frontend Configuration
Navigate to the `frontend/` directory:
```bash
cd ../frontend
```
Create a `.env` file from the example:
```bash
cp .env.example .env
```
Install frontend dependencies:
```bash
npm install
```

---

## Running the Application

You can run this application in two modes:

### Option A: Unified Mode (Recommended / Single Port)
This compiles the React app and serves it directly from the Express server on port `5000`.

1. Build the React frontend:
   ```bash
   cd frontend
   npm run build
   ```
2. Start the Express backend:
   ```bash
   cd ../backend
   npm start
   ```
3. Open your browser to: [http://localhost:5000](http://localhost:5000)

---

### Option B: Split Development Mode (Hot Reloading)
This runs the frontend (with hot reloading) and backend separately.

1. Start the Backend API (runs on port `5000`):
   ```bash
   cd backend
   npm run dev
   ```
2. In a separate terminal, start the Frontend dev server (runs on port `5173`):
   ```bash
   cd frontend
   npm run dev
   ```
3. Open your browser to: [http://localhost:5173](http://localhost:5173)

---

## Verification & Testing

To verify the installation:
1. Open the web interface.
2. Click **Load Sample Diff** at the top right. This inputs a sample authentication service diff with a SQL Injection vulnerability, a hardcoded key, missing test coverage, and code design smells.
3. Click **Analyze Diff with AI Agents**.
4. Observe the animated loading phases showing each agent scanning the code.
5. Review the consolidated results grouped into **Blockers**, **Suggestions**, and **Nitpicks**.
6. Switch to the **Annotated Diff View** tab to see code comments aligned with specific lines of code.
