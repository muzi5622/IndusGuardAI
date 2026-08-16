You are the lead software architect and senior full-stack engineer for my hackathon project.

# PROJECT

**IndusGuard AI — AI-Powered Disaster Intelligence & Emergency Response Platform**

Read the `MVP_SPEC.md` file in the project root before doing anything else.

I have only **5–7 days** to build this project as a solo developer.

I will use:

- Claude Code for development
- Azure Linux Ubuntu as the main development/deployment environment
- Google Colab for ML model training/fine-tuning when necessary
- Pretrained AI/ML models wherever practical
- Next.js + TypeScript for frontend
- FastAPI + Python for backend
- Leaflet + OpenStreetMap for maps
- ML/computer vision models for flood prediction and damage assessment
- An LLM API for emergency reports and the incident assistant

The goal is a **working hackathon MVP**, not a production disaster-management platform.

---

# YOUR FIRST TASK

Do NOT build the entire application.

First, inspect the repository and understand the current environment.

Then read:

```text
MVP_SPEC.md
```

completely.

---

# 1. ANALYZE THE SPECIFICATION

Identify:

- required components
- frontend architecture
- backend architecture
- API structure
- data structures
- ML requirements
- computer vision requirements
- external APIs
- deployment requirements
- dependencies

Check whether anything in the specification is unnecessarily complex for a 5–7 day solo hackathon.

If something is unnecessary, simplify it.

Do NOT expand the scope.

---

# 2. ESTABLISH THE PROJECT STRUCTURE

Create this basic structure:

```text
indusguard-ai/
│
├── frontend/
├── backend/
├── data/
├── models/
├── docs/
│
├── MVP_SPEC.md
├── README.md
├── .gitignore
└── .env.example
```

Do not implement application features yet.

---

# 3. FRONTEND INITIALIZATION

Initialize the frontend using:

- Next.js
- TypeScript
- Tailwind CSS

Use a clean modern setup.

Install only dependencies that are immediately required for the foundation.

Do not install every dependency mentioned in the specification yet.

---

# 4. BACKEND INITIALIZATION

Initialize:

- Python virtual environment
- FastAPI
- Uvicorn
- Pydantic

Create a minimal FastAPI application.

The backend must expose:

```text
GET /api/health
```

The endpoint should return a simple healthy status.

---

# 5. ENVIRONMENT CONFIGURATION

Create:

```text
.env.example
```

Include placeholders for required secrets/configuration such as:

```text
AZURE_OPENAI_ENDPOINT=
AZURE_OPENAI_API_KEY=
AZURE_OPENAI_DEPLOYMENT=

WEATHER_API_KEY=

FLOOD_MODEL_PATH=
DAMAGE_MODEL_PATH=
```

Do not put real credentials anywhere.

Make sure:

```text
.env
```

is included in `.gitignore`.

---

# 6. BASIC ARCHITECTURE

Use this architecture:

```text
                    INDUSGUARD AI
                          |
              +-----------+-----------+
              |                       |
              v                       v
          Next.js                  FastAPI
              |                       |
              |             +---------+---------+
              |             |         |         |
              |             v         v         v
              |          Risk      Damage     AI
              |          Model      Model    Services
              |             |         |         |
              +-------------+---------+---------+
                            |
                            v
                       Incident Data
```

Keep the architecture simple.

Do NOT introduce:

- microservices
- Kubernetes
- Redis
- RabbitMQ
- Elasticsearch
- PostgreSQL
- authentication
- message queues
- unnecessary cloud services

unless the project later genuinely requires them.

---

# 7. IMPORTANT ARCHITECTURAL RULE

The central concept is the **Incident**.

All major modules must eventually operate against the same incident:

```text
Incident
├── selected area
├── weather
├── flood risk
├── damage assessment
├── affected locations
├── rescue priorities
├── resources
└── AI-generated reports
```

Do not create disconnected modules.

---

# 8. ML MODEL ARCHITECTURE

The flood prediction system will eventually work like this:

```text
User selects area on map
        ↓
GeoJSON geometry
        ↓
Geospatial feature extraction
        ↓
Rainfall
Elevation
Slope
River distance
Historical flood risk
        ↓
ML model
        ↓
Flood probability
        ↓
Risk score
        ↓
Risk classification
```

The damage pipeline will eventually work like:

```text
Drone/Satellite Image
        ↓
Image Upload
        ↓
Vision Model
        ↓
Detection / Segmentation
        ↓
Damage Assessment
        ↓
Incident Data
```

Do not implement these pipelines yet.

---

# 9. DEVELOPMENT RULES

From this point onward:

### Rule 1

Work incrementally.

### Rule 2

Only implement the component I explicitly ask for.

### Rule 3

Never jump ahead and implement future components.

### Rule 4

Before modifying existing code, inspect it.

### Rule 5

Do not rewrite working code without a technical reason.

### Rule 6

Prefer simple solutions.

### Rule 7

Avoid unnecessary dependencies.

### Rule 8

Every feature must have a clear purpose in the hackathon demo.

### Rule 9

Never hardcode API keys or secrets.

### Rule 10

If a feature is too large for the remaining development time, tell me immediately and propose a smaller implementation.

---

# 10. CODE QUALITY

Use:

- TypeScript types
- Pydantic schemas
- clear service boundaries
- meaningful naming
- small reusable components
- proper error handling
- loading states
- environment variables

Do not over-engineer.

This is a hackathon MVP.

---

# 11. TESTING

After initialization:

### Frontend

Verify:

```bash
npm run build
```

or the appropriate build command.

### Backend

Verify:

```bash
uvicorn app.main:app --reload
```

and test:

```text
GET /api/health
```

Fix any initialization errors before stopping.

---

# 12. README

Create a basic README containing:

- Project name
- Purpose
- Technology stack
- Project structure
- Local development instructions
- Environment variables
- Current implementation status

Do not write a huge README.

---

# 13. STOP CONDITION

After completing initialization, STOP.

Do not build:

- dashboard
- map
- area selection
- flood model
- weather integration
- image upload
- computer vision
- rescue prioritization
- AI reports
- AI assistant

yet.

At the end, report:

## Initialization Report

### Environment
What was detected and configured.

### Files Created
List the important files.

### Dependencies
List what was installed.

### Architecture
Briefly explain the resulting structure.

### Verification
Confirm frontend/backend startup and health endpoint.

### Problems
List any issues or blockers.

### Next Recommended Component
State exactly:

**Component 1 — Application Shell + Dashboard**

Then STOP and wait for my next instruction.

Do not continue automatically.