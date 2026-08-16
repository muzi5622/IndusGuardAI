# IndusGuard AI
## AI-Powered Disaster Intelligence & Emergency Response Platform

**Version:** 1.0 — Hackathon MVP  
**Development Window:** 5–7 days  
**Primary Developer:** Solo  
**Development Environment:** Azure Linux Ubuntu  
**AI Development:** Claude Code  
**Model Training/Fine-Tuning:** Google Colab  
**Deployment Target:** Azure Linux Ubuntu  

---

# 1. PROJECT OVERVIEW

## 1.1 Project Name

**IndusGuard AI**

### Tagline

**Predict. Assess. Respond.**

### Full Title

**IndusGuard AI — An AI-Powered Disaster Intelligence & Emergency Response Platform**

---

# 2. PROBLEM

Flood disasters are often managed reactively.

Emergency responders may lack timely information about:

- Which areas are at risk
- How severe the flood may become
- Which communities are most vulnerable
- Which roads may become inaccessible
- How much infrastructure has been damaged
- Which locations should receive rescue resources first

This creates delays in decision-making and inefficient allocation of limited emergency resources.

---

# 3. SOLUTION

IndusGuard AI combines geospatial analysis, machine learning, computer vision, and generative AI into a single disaster intelligence platform.

The system provides two primary intelligence pipelines:

### Pipeline A — Before / During Flood

**Select an area on the map → analyze environmental and geographic features → estimate flood risk → identify vulnerable areas → prioritize response.**

### Pipeline B — During / After Flood

**Upload drone/satellite/aerial imagery → AI analyzes the image → identify flooding and infrastructure damage → estimate impact → prioritize affected locations → generate emergency report.**

Both pipelines feed into the same disaster incident and response system.

---

# 4. CORE PRODUCT VISION

The platform should demonstrate this complete workflow:

```text
                     INDUSGUARD AI
                           |
            +--------------+--------------+
            |                             |
            v                             v
      FLOOD PREDICTION              DAMAGE ASSESSMENT
            |                             |
            v                             v
     Select Area on Map            Upload Imagery
            |                             |
            v                             v
   Geospatial Features              Vision Model
            |                             |
            v                             v
       ML Risk Model             Damage Detection
            |                             |
            +-------------+---------------+
                          |
                          v
                 INCIDENT INTELLIGENCE
                          |
             +------------+------------+
             |            |            |
             v            v            v
          Risk Score    Damage     Priority
                         Score       Score
             |            |            |
             +------------+------------+
                          |
                          v
                  RESPONSE CENTER
                          |
             +------------+------------+
             |            |            |
             v            v            v
         Resources     Shelters     AI Report
                          |
                          v
                    AI Assistant
```

---

# 5. HACKATHON OBJECTIVE

The objective is NOT to create a production-grade disaster management system.

The objective is to create a highly convincing, functional AI-first prototype demonstrating:

- Geospatial intelligence
- Flood risk prediction
- Machine learning
- Computer vision
- Satellite/drone image analysis
- Rescue prioritization
- Generative AI
- Interactive mapping
- Decision support

The final application should be understandable to judges within approximately two minutes.

---

# 6. MVP SCOPE

The MVP consists of seven primary components:

1. Dashboard
2. Interactive Map + Area Selection
3. Flood Risk Prediction
4. Drone/Satellite Damage Assessment
5. Rescue Prioritization
6. AI Emergency Report
7. AI Incident Assistant

---

# 7. COMPONENT 1 — COMMAND DASHBOARD

The dashboard is the main entry point.

It should provide a high-level overview of the selected disaster incident.

## Dashboard Elements

### Header

Display:

- IndusGuard AI
- Current incident
- Location
- Incident status
- Last data update

### Summary Cards

Display:

```text
Flood Risk
87/100

Population at Risk
12,450

Buildings Affected
487

Blocked Roads
19

Critical Locations
4
```

### Main Map

The map should occupy a large portion of the dashboard.

It displays:

- Selected analysis area
- Flood risk zones
- Villages
- Roads
- Hospitals
- Shelters
- Damage markers
- Rescue priority markers

### Weather Panel

Display:

- Temperature
- Rainfall
- Forecast precipitation
- Humidity
- Wind

### Priority Panel

Display the highest-priority locations.

Example:

```text
CRITICAL

Village A
98/100

Immediate rescue recommended
```

---

# 8. COMPONENT 2 — INTERACTIVE MAP + AREA SELECTION

This is one of the most important features.

Use:

- Leaflet
- React Leaflet
- OpenStreetMap
- Leaflet drawing tools or equivalent lightweight geometry-drawing library

The user must be able to select an area.

## Supported Selection Types

At minimum:

### Rectangle

User draws a rectangular bounding box.

### Polygon

User clicks multiple points to create an arbitrary area.

The selected geometry must be stored as GeoJSON.

Example:

```json
{
  "type": "Polygon",
  "coordinates": [
    [
      [72.34, 35.12],
      [72.41, 35.12],
      [72.41, 35.18],
      [72.34, 35.18],
      [72.34, 35.12]
    ]
  ]
}
```

---

# 9. AREA ANALYSIS WORKFLOW

When the user selects an area:

```text
User draws area
       ↓
Geometry converted to GeoJSON
       ↓
Backend receives geometry
       ↓
Geospatial feature extraction
       ↓
Flood ML model
       ↓
Risk score
       ↓
Risk visualization
```

The selected area should remain visible on the map.

The UI should provide:

**Analyze Selected Area**

button.

---

# 10. GEOSPATIAL FEATURE EXTRACTION

The selected area becomes the input to the flood analysis system.

Potential features:

- Rainfall
- Forecast precipitation
- Elevation
- Mean elevation
- Minimum elevation
- Maximum elevation
- Slope
- Distance to nearest river
- Historical flood risk
- Population
- Land-use information where available

The MVP does NOT need every feature.

Minimum useful feature set:

```text
Rainfall
Elevation
Slope
River Distance
Historical Flood Risk
```

If some data sources cannot be integrated within the 5–7 day window, use clearly labeled demo/sample data.

---

# 11. FLOOD RISK PREDICTION

## Goal

Estimate flood risk for the selected geographic area.

The model should return:

```text
Risk Probability
Risk Score
Risk Classification
```

Example:

```text
Flood Risk

87%

EXTREME
```

---

# 12. MACHINE LEARNING STRATEGY

Do NOT train a complex model from scratch.

Use the following priority:

### Priority 1

Use an appropriate pretrained model or existing research implementation if available.

### Priority 2

Fine-tune a lightweight model using Google Colab.

### Priority 3

Use a simple supervised ML model trained on structured flood-risk features.

Potential models:

- Random Forest
- XGBoost
- LightGBM
- Gradient Boosting
- Logistic Regression

The choice should depend on the available dataset.

For a 5–7 day hackathon, a strong tabular model is preferable to an unnecessarily complex deep-learning model.

---

# 13. FLOOD RISK MODEL INPUT

Example:

```json
{
  "rainfall_mm": 142,
  "forecast_rainfall_mm": 88,
  "mean_elevation_m": 812,
  "mean_slope": 7.4,
  "river_distance_km": 1.2,
  "historical_flood_risk": 0.73
}
```

---

# 14. FLOOD RISK MODEL OUTPUT

Example:

```json
{
  "risk_probability": 0.87,
  "risk_score": 87,
  "risk_level": "EXTREME"
}
```

Risk classification:

```text
0–25     LOW
26–50    MODERATE
51–75    HIGH
76–100   EXTREME
```

---

# 15. MODEL EXPLAINABILITY

The application should show why the model produced the result.

Example:

```text
Risk Score: 87/100

Major contributing factors:

Rainfall
HIGH

River proximity
HIGH

Elevation
MODERATE

Historical flood risk
HIGH
```

If a model such as Random Forest or XGBoost is used, feature importance can be displayed.

The application must not claim scientific certainty.

Use language such as:

> AI-assisted flood risk estimate

rather than:

> Guaranteed flood prediction

---

# 16. FLOOD RISK MAP

The selected area should be visualized according to risk.

Risk levels:

```text
LOW       → Green
MODERATE  → Yellow
HIGH      → Orange
EXTREME   → Red
```

The map should support:

- Risk polygons
- Selected area
- Villages
- Roads
- Rivers
- Hospitals
- Shelters

---

# 17. COMPONENT 3 — WEATHER DATA

Use one weather API.

The system should retrieve:

- Current temperature
- Precipitation
- Forecast rainfall
- Humidity
- Wind

Weather data should be associated with the selected location.

Do not integrate multiple weather providers.

---

# 18. COMPONENT 4 — DRONE / SATELLITE DAMAGE ASSESSMENT

This is the second major AI pipeline.

The user should be able to upload:

- Drone image
- Satellite image
- Aerial image
- Flood photograph

Supported image formats:

```text
JPG
JPEG
PNG
WEBP
```

---

# 19. DAMAGE ASSESSMENT PIPELINE

```text
Upload Image
      ↓
Image Validation
      ↓
Vision Model
      ↓
Detection / Segmentation
      ↓
Structured Results
      ↓
Damage Classification
      ↓
Map / Statistics
```

---

# 20. COMPUTER VISION MODEL

Use an existing pretrained model or fine-tuned model.

Potential approaches:

### YOLO

Useful for object detection.

Potential targets:

- Buildings
- Vehicles
- Roads
- Bridges
- People
- Infrastructure

### Segmentation

Use segmentation where appropriate to identify:

- Flooded areas
- Water coverage
- Damaged regions

### Multimodal Vision Model

Can be used as a secondary reasoning layer for image interpretation.

Do not depend on a single model for unsupported claims.

---

# 21. MODEL TRAINING

If a suitable dataset is available:

Use Google Colab to:

1. Download dataset
2. Clean dataset
3. Convert annotations
4. Train/fine-tune model
5. Evaluate model
6. Export model
7. Deploy model to Azure Ubuntu

Preferred output:

```text
best.pt
```

or an appropriate ONNX model.

Do not train from scratch unless the dataset and time make it practical.

---

# 22. DAMAGE DETECTION OUTPUT

Example:

```json
{
  "severity": "SEVERE",
  "buildings_detected": 487,
  "damaged_buildings": 91,
  "roads_affected": 19,
  "bridges_affected": 3,
  "vehicles_affected": 42
}
```

Where possible, also return:

- Bounding boxes
- Segmentation masks
- Confidence scores
- Class labels

---

# 23. IMAGE VISUALIZATION

The frontend should display the original image with AI results overlaid.

Example:

```text
+---------------------------------------+
|                                       |
|        FLOOD IMAGE                    |
|                                       |
|   [Building]       [Damaged Road]     |
|                                       |
|             [Flooded Area]            |
|                                       |
+---------------------------------------+
```

Each detection should show:

- Object type
- Confidence
- Damage status

---

# 24. DAMAGE SEVERITY

Use:

```text
LOW
MODERATE
SEVERE
CRITICAL
```

The severity classification should be based on available model outputs and configured rules.

Do not fabricate precision.

---

# 25. DAMAGE MAP

Damage locations should be visualized on the main map.

Possible markers:

```text
🏠 Building damage
🛣 Road blockage
🌉 Bridge damage
🌊 Flooded area
```

Where exact geolocation is unavailable, clearly mark results as image-based detections rather than precise geographic coordinates.

---

# 26. COMPONENT 5 — RESCUE PRIORITIZATION

Affected locations should receive a priority score.

Example factors:

```text
Flood Severity             30%
Population at Risk         25%
Hospital Accessibility     15%
Road Accessibility         15%
Critical Infrastructure    15%
```

Output:

```text
Village A
98/100
CRITICAL

Village B
81/100
HIGH

Village C
64/100
MODERATE
```

---

# 27. PRIORITY EXPLANATION

Each priority score must be explainable.

Example:

```text
Village A — 98/100

Reasons:

✓ Severe flood conditions
✓ 4,200 people at risk
✓ Main access road blocked
✓ Hospital access limited
✓ School inside affected zone
```

---

# 28. RESOURCE RECOMMENDATION

Based on available resources, provide recommendations.

Resources may include:

- Rescue boats
- Ambulances
- Rescue teams
- Medical teams
- Helicopters
- Shelters

Example:

```text
Village A

Recommended:
1 Rescue Boat
1 Ambulance
1 Medical Team
Emergency Shelter
```

This is decision support only.

It must not be presented as a real emergency dispatch system.

---

# 29. COMPONENT 6 — AI EMERGENCY REPORT

The LLM receives structured incident data.

Example:

```json
{
  "incident": "Swat Flood",
  "risk_score": 87,
  "population_at_risk": 12450,
  "buildings_damaged": 487,
  "roads_blocked": 19,
  "priority_locations": [
    "Village A",
    "Village C",
    "Village D"
  ]
}
```

Generate:

# Flood Impact Report

Sections:

1. Situation Overview
2. Flood Risk
3. Population Impact
4. Infrastructure Damage
5. Critical Locations
6. Rescue Priorities
7. Resource Recommendations
8. Recommended Immediate Actions

---

# 30. COMPONENT 7 — AI INCIDENT ASSISTANT

The assistant should answer questions using the current incident data.

Examples:

```text
Which area has the highest flood risk?

Which village should be rescued first?

Why is Village A critical?

How many buildings are damaged?

Which roads are blocked?

What resources should be deployed?

Generate an emergency summary.
```

The assistant must not invent unavailable information.

If the required information does not exist:

> I don't have enough data to determine that.

---

# 31. CENTRAL INCIDENT OBJECT

All modules must share the same incident context.

Example:

```json
{
  "id": "INC-001",
  "name": "Swat Flood Incident",
  "location": "Swat",
  "status": "ACTIVE",

  "risk": {
    "score": 87,
    "level": "EXTREME"
  },

  "weather": {},

  "selected_area": {},

  "damage": {},

  "locations": [],

  "priorities": [],

  "resources": []
}
```

This object is the central state of the MVP.

---

# 32. FRONTEND TECHNOLOGY

Use:

- Next.js
- TypeScript
- Tailwind CSS
- shadcn/ui
- Leaflet
- React Leaflet
- Recharts
- Lucide Icons

Avoid unnecessary dependencies.

---

# 33. FRONTEND STRUCTURE

Suggested structure:

```text
frontend/
├── app/
│   ├── layout.tsx
│   ├── page.tsx
│   └── globals.css
│
├── components/
│   ├── dashboard/
│   ├── map/
│   ├── flood-risk/
│   ├── damage/
│   ├── response/
│   ├── ai/
│   └── ui/
│
├── lib/
│   ├── api.ts
│   ├── types.ts
│   └── utils.ts
│
└── public/
```

A single dashboard application is preferred over multiple complicated routes.

---

# 34. BACKEND TECHNOLOGY

Use:

- Python
- FastAPI
- Pydantic
- NumPy
- Pandas
- Scikit-learn
- Rasterio where required
- GeoPandas where required
- Shapely
- Pillow
- PyTorch only if required by the selected vision model

Do not install heavy dependencies unless they are actually needed.

---

# 35. BACKEND STRUCTURE

```text
backend/
├── app/
│   ├── main.py
│   │
│   ├── api/
│   │   ├── incidents.py
│   │   ├── weather.py
│   │   ├── risk.py
│   │   ├── damage.py
│   │   ├── response.py
│   │   └── ai.py
│   │
│   ├── services/
│   │   ├── geospatial.py
│   │   ├── weather.py
│   │   ├── flood_model.py
│   │   ├── damage_model.py
│   │   ├── prioritization.py
│   │   ├── report.py
│   │   └── assistant.py
│   │
│   ├── schemas/
│   ├── models/
│   └── data/
│
├── requirements.txt
└── .env.example
```

---

# 36. API ENDPOINTS

## Health

```text
GET /api/health
```

## Incidents

```text
GET /api/incidents
GET /api/incidents/{incident_id}
```

## Weather

```text
GET /api/incidents/{incident_id}/weather
```

## Area Analysis

```text
POST /api/risk/analyze-area
```

Input:

```json
{
  "geometry": {}
}
```

Output:

```json
{
  "risk_score": 87,
  "risk_probability": 0.87,
  "risk_level": "EXTREME",
  "features": {}
}
```

## Damage Assessment

```text
POST /api/damage/analyze
```

Input:

Multipart image upload.

Output:

```json
{
  "severity": "SEVERE",
  "detections": [],
  "statistics": {}
}
```

## Priorities

```text
GET /api/incidents/{incident_id}/priorities
```

## Report

```text
POST /api/incidents/{incident_id}/report
```

## Assistant

```text
POST /api/incidents/{incident_id}/chat
```

---

# 37. AZURE UBUNTU ENVIRONMENT

The primary deployment environment is a Linux Ubuntu machine running on Azure.

Expected architecture:

```text
Internet
   |
   v
Azure Ubuntu
   |
   +-- Nginx
   |
   +-- Next.js
   |
   +-- FastAPI
   |
   +-- ML Models
   |
   +-- Uploaded Images
```

Use systemd or another lightweight process manager where appropriate.

Docker is optional.

Do not introduce Kubernetes.

---

# 38. AZURE DEPLOYMENT PRINCIPLES

The application should be deployable to a single Ubuntu server.

Recommended:

```text
Nginx
   |
   +--> Next.js
   |
   +--> FastAPI
```

ML models can run through the FastAPI backend.

The backend should expose internal model inference endpoints.

---

# 39. MODEL DEPLOYMENT

Models trained or fine-tuned in Google Colab should be exported and copied to the Azure Ubuntu server.

Example:

```text
Google Colab
     |
     v
model training
     |
     v
best.pt / model.onnx
     |
     v
Azure Ubuntu
     |
     v
FastAPI inference
```

Model paths must be configured through environment variables or application configuration.

Never hardcode absolute local paths from Google Colab.

---

# 40. AI / LLM ARCHITECTURE

Use a cloud LLM API for:

- Emergency reports
- Incident assistant
- Reasoning over structured incident data

Do not attempt to run a large language model locally on the Azure Ubuntu server unless there is a specific reason.

The application should abstract the LLM provider.

Example:

```text
LLMService
   |
   +-- generate_report()
   |
   +-- answer_incident_question()
```

---

# 41. ENVIRONMENT VARIABLES

Create:

```text
.env.example
```

Possible variables:

```text
AZURE_OPENAI_ENDPOINT=
AZURE_OPENAI_API_KEY=
AZURE_OPENAI_DEPLOYMENT=

WEATHER_API_KEY=

MODEL_PATH=
DAMAGE_MODEL_PATH=
```

Never commit:

```text
.env
```

Never hardcode API keys.

---

# 42. DATA STORAGE

For the MVP:

Preferred:

```text
JSON
```

or:

```text
SQLite
```

Do not introduce PostgreSQL unless necessary.

The incident data should be easy to reset for the hackathon demonstration.

---

# 43. SAMPLE INCIDENT

Include a prepared demo incident.

Example:

```text
Incident:
Swat Flood Incident

Location:
Swat, Pakistan

Risk Score:
87

Risk Level:
EXTREME

Population at Risk:
12,450

Buildings Affected:
487

Roads Blocked:
19

Bridges Affected:
3
```

Clearly label synthetic/demo data where applicable.

---

# 44. DATA SOURCES

Potential sources:

- OpenStreetMap
- Weather API
- Public elevation datasets
- Public flood datasets
- Historical flood datasets
- Satellite imagery datasets
- Drone imagery datasets
- Government/public datasets where accessible

Do not make the project dependent on a data source that may fail during the hackathon.

Always maintain a local fallback dataset.

---

# 45. FALLBACK MODE

This is critical.

The application must still work if:

- Weather API fails
- Internet connection fails
- AI API fails
- Model fails
- External data source fails

For the hackathon, provide fallback/demo data.

Example:

```text
LIVE API
   |
   | failure
   v
DEMO DATA
```

The UI should clearly indicate:

```text
Demo / fallback data
```

rather than pretending it is live data.

---

# 46. SECURITY

Minimum requirements:

- Environment variables for secrets
- `.env` ignored
- Validate file uploads
- Limit upload size
- Validate image MIME types
- Sanitize filenames
- Do not expose model paths
- Do not expose API keys to frontend
- Backend-only AI API calls

---

# 47. PERFORMANCE

The MVP should prioritize responsiveness.

Target:

- Dashboard loads quickly
- Map loads quickly
- Risk calculation < several seconds
- Image analysis displays progress
- AI report generation shows loading state

Use loading states everywhere AI/model inference can take time.

---

# 48. ERROR HANDLING

Every external dependency must have error handling.

Examples:

```text
Weather unavailable
→ Use fallback weather data

Vision model unavailable
→ Display clear model error

LLM unavailable
→ Allow dashboard and analysis to continue

Invalid image
→ Show validation message

Invalid map geometry
→ Reject request with useful error
```

Never allow a failed API request to crash the entire dashboard.

---

# 49. UI DESIGN

The application should look like a professional emergency operations center.

Style:

- Dark interface
- Professional typography
- High information density
- Clear cards
- Large interactive map
- Risk indicators
- Alert badges
- Data visualization
- Subtle animations

Avoid:

- Generic chatbot appearance
- Excessive gradients
- Unnecessary glassmorphism
- Excessive animations
- Huge decorative elements
- Fake futuristic UI

The map and intelligence data should dominate the interface.

---

# 50. RESPONSIVE DESIGN

Desktop is the primary target.

The hackathon demonstration will likely be performed on a laptop/desktop.

Mobile support is secondary.

Do not waste development time creating a mobile application.

---

# 51. DEVELOPMENT PHASES

## Phase 1 — Foundation

Create:

- Repository
- Frontend
- Backend
- Environment configuration
- Basic API
- Basic dashboard

---

## Phase 2 — Map

Implement:

- Leaflet
- OpenStreetMap
- Map controls
- Rectangle drawing
- Polygon drawing
- GeoJSON conversion
- Selected area state

---

## Phase 3 — Flood Prediction

Implement:

- Geospatial feature extraction
- Weather integration
- ML model
- Risk score
- Risk classification
- Risk visualization

---

## Phase 4 — Damage Assessment

Implement:

- Image upload
- Image validation
- Vision model
- Detection results
- Bounding boxes/masks
- Damage statistics
- Severity classification

---

## Phase 5 — Response

Implement:

- Priority algorithm
- Ranked locations
- Resource recommendations
- Shelter recommendations

---

## Phase 6 — Generative AI

Implement:

- Emergency report
- AI incident assistant

---

## Phase 7 — Integration

Connect:

```text
Map
 ↓
Risk
 ↓
Damage
 ↓
Priority
 ↓
Response
 ↓
Report
 ↓
Assistant
```

---

# 52. 5–7 DAY DEVELOPMENT PLAN

## DAY 1

Foundation:

- Ubuntu environment
- Git repository
- Next.js
- FastAPI
- Dashboard shell
- API connection
- Basic map

Goal:

A working dashboard.

---

## DAY 2

Map intelligence:

- Rectangle selection
- Polygon selection
- GeoJSON
- Area analysis UI
- Sample geographic data

Goal:

User can select an area.

---

## DAY 3

Flood prediction:

- Feature extraction
- Weather integration
- ML model
- Risk score
- Risk visualization

Goal:

Selected area → flood risk.

---

## DAY 4

Damage assessment:

- Image upload
- Vision model
- Detection
- Damage classification
- Results visualization

Goal:

Image → damage assessment.

---

## DAY 5

Response intelligence:

- Priority scoring
- Resource recommendations
- Shelters
- Incident statistics
- Map markers

Goal:

Risk + damage → response priorities.

---

## DAY 6

Generative AI:

- Emergency report
- AI assistant
- Incident context
- Prompt engineering

Goal:

Incident data → useful AI decisions/reports.

---

## DAY 7

Polish:

- Bug fixing
- UI refinement
- Loading states
- Error states
- Deployment
- Demo preparation
- Presentation

No major new features on Day 7.

---

# 53. FEATURES TO AVOID

The following are explicitly OUT OF SCOPE:

- Kubernetes
- Microservices
- Redis
- RabbitMQ
- Elasticsearch
- Complex authentication
- Multi-tenancy
- Mobile application
- Real-time drone streaming
- Real-time satellite ingestion
- Custom hydrological simulation
- Training huge deep-learning models from scratch
- Real emergency dispatch
- Real-time rescue vehicle tracking
- Complex GIS infrastructure
- Advanced routing algorithms
- Production-grade disaster management

These features can be mentioned as future work but should not be implemented in the MVP.

---

# 54. HACKATHON DEMONSTRATION

The final demonstration should tell one coherent story.

## Scenario

**Swat Flood Incident**

---

## STEP 1 — Select Area

User opens the map.

User draws a polygon around an affected/high-risk region.

Click:

**Analyze Area**

---

## STEP 2 — Flood Risk

System analyzes:

- Rainfall
- Elevation
- Slope
- River distance
- Historical risk

Output:

```text
Flood Risk
87/100

EXTREME
```

---

## STEP 3 — Impact

Dashboard updates:

```text
Population at Risk
4,280

Critical Locations
4
```

---

## STEP 4 — Upload Drone Image

User opens Damage Assessment.

Uploads drone imagery.

---

## STEP 5 — AI Detection

AI identifies:

```text
Buildings
487

Damaged Buildings
91

Blocked Roads
19

Damaged Bridges
3
```

Bounding boxes/masks appear on the image.

---

## STEP 6 — Rescue Prioritization

System calculates:

```text
Village A
98/100
CRITICAL

Village B
81/100
HIGH

Village C
64/100
MODERATE
```

---

## STEP 7 — Resource Recommendation

System recommends:

```text
Village A

Rescue Boat
Ambulance
Medical Team
Emergency Shelter
```

---

## STEP 8 — AI Report

Click:

**Generate Emergency Report**

The system generates a structured disaster report.

---

## STEP 9 — AI Assistant

Ask:

> Which village should we rescue first?

The assistant answers using the current incident data and explains why.

---

# 55. SUCCESS CRITERIA

The MVP is considered successful if a judge can observe:

### Before the disaster

**Select an area → predict flood risk.**

### During/after the disaster

**Upload imagery → detect damage.**

### Decision support

**Rank affected areas → recommend resources.**

### Generative AI

**Generate report → answer incident questions.**

The entire workflow should operate from one dashboard.

---

# 56. ARCHITECTURAL PRINCIPLE

The application must be built as one platform.

Do NOT create two disconnected applications.

Flood prediction and damage assessment must share:

- Incident
- Map
- Geographic locations
- Risk data
- Damage data
- Priority data
- Resources

The platform should answer:

> **What is going to happen?**

and then:

> **What happened?**

and finally:

> **What should we do?**

---

# 57. FINAL PRODUCT POSITIONING

IndusGuard AI is not simply:

> A flood prediction model.

It is not simply:

> A damage detection model.

It is:

> **An AI-powered disaster intelligence platform that combines predictive risk analysis, geospatial intelligence, computer vision, and AI-assisted response planning to help emergency teams make faster and more informed decisions.**

---

# 58. DEVELOPMENT RULE FOR CLAUDE CODE

Claude Code must work incrementally.

Never implement the entire MVP in one operation.

The development sequence is:

```text
01 Foundation
02 Dashboard
03 Map
04 Area Selection
05 Geospatial Analysis
06 Flood ML
07 Damage Upload
08 Vision Model
09 Damage Visualization
10 Prioritization
11 Resource Recommendation
12 AI Report
13 AI Assistant
14 Integration
15 Deployment
```

When instructed to implement a component:

1. Inspect the current code.
2. Understand existing architecture.
3. Implement only the requested component.
4. Run tests/build checks.
5. Fix errors.
6. Report exactly what changed.
7. Do not implement future components.
8. Do not introduce unnecessary dependencies.
9. Do not rewrite working code without reason.
10. Stop and wait for the next instruction.

---

# 59. GOLDEN RULE

**Build the smallest working version first.**

Priorities:

```text
FUNCTIONAL
    ↓
INTEGRATED
    ↓
RELIABLE
    ↓
VISUALLY POLISHED
    ↓
ADVANCED
```

A working simple model is better than an unfinished sophisticated model.

A working demo is better than an impressive architecture diagram.

A complete end-to-end workflow is more valuable than ten unfinished features.

---

# END OF MVP SPECIFICATION