# COMPONENT DOCUMENTATION SYSTEM

Documentation is mandatory throughout development.

The project must maintain **two levels of documentation**:

1. Global project documentation
2. Component-specific documentation

---

# 1. GLOBAL README

Maintain:

```text
README.md
```

This file must always contain the current high-level state of the project.

Update it whenever a significant architectural or implementation change occurs.

It should contain:

- Project overview
- Current architecture
- Technology stack
- Project structure
- Setup instructions
- Environment variables
- How to run frontend
- How to run backend
- Current completed components
- Current component being developed
- Known issues
- Next development steps

Do not allow the README to become outdated.

---

# 2. COMPONENT DOCUMENTATION

Every major component must have its own documentation directory.

Use:

```text
docs/
├── 01-foundation/
├── 02-dashboard/
├── 03-map/
├── 04-area-selection/
├── 05-geospatial-analysis/
├── 06-flood-model/
├── 07-weather/
├── 08-damage-assessment/
├── 09-vision-model/
├── 10-rescue-prioritization/
├── 11-resource-recommendation/
├── 12-ai-report/
├── 13-ai-assistant/
├── 14-integration/
└── 15-deployment/
```

Each component directory should contain:

```text
README.md
```

Additional documentation/files can be added when useful.

---

# 3. COMPONENT README CONTENT

Every component README must contain:

## Overview

What the component does.

## Purpose

Why the component exists in IndusGuard AI.

## User Flow

Explain how the user interacts with it.

Example:

```text
User selects area
        ↓
Map generates GeoJSON
        ↓
Backend receives geometry
        ↓
Geospatial features extracted
        ↓
Flood model analyzes features
        ↓
Risk returned to frontend
```

## Architecture

Explain:

- frontend files
- backend files
- services
- APIs
- models
- data flow

## Files

List the important files belonging to the component.

Example:

```text
frontend/components/map/Map.tsx
frontend/components/map/AreaSelector.tsx
backend/app/services/geospatial.py
backend/app/api/risk.py
```

## Dependencies

Document dependencies required by the component.

## API Endpoints

Document relevant endpoints.

Example:

```text
POST /api/risk/analyze-area
```

Include:

- request
- response
- purpose

## Data Structures

Document important request/response objects.

## Environment Variables

Document any environment variables required.

## Current Implementation

Explain what currently works.

## Known Limitations

Be honest about limitations.

Example:

```text
- Uses sample elevation data
- Does not perform real-time satellite processing
- Polygon analysis currently uses cached features
```

## Testing

Explain how to test the component.

## Future Improvements

List improvements that are intentionally outside the MVP.

---

# 4. UPDATE DOCUMENTATION AFTER EVERY COMPONENT

Whenever you modify a component, update its README.

This includes:

- new files
- deleted files
- changed APIs
- changed data structures
- changed model
- changed dependencies
- configuration changes
- bug fixes
- limitations
- implementation decisions

Do not wait until the end of the project.

Documentation must evolve with the code.

---

# 5. ARCHITECTURAL DECISIONS

If an important technical decision is made, document it.

For example:

```text
Decision:
Use Leaflet instead of Mapbox.

Reason:
Leaflet + OpenStreetMap is sufficient for the MVP and avoids unnecessary API complexity.
```

For significant decisions, add:

```text
Decision
Reason
Alternatives considered
Why the selected option was chosen
```

---

# 6. COMPONENT STATUS

Every component README must have a status section:

```text
Status: NOT STARTED
```

Possible statuses:

```text
NOT STARTED
IN PROGRESS
FUNCTIONAL
TESTING
COMPLETED
BLOCKED
```

Update the status whenever the component progresses.

---

# 7. COMPONENT ENTRY POINT

Every component README must begin with a short "Start Here" section.

Example:

```text
# Area Selection

## Start Here

This component handles drawing rectangles/polygons on the Leaflet map
and converting the selected geometry into GeoJSON.

Main entry points:

frontend/components/map/AreaSelector.tsx
backend/app/api/risk.py
backend/app/services/geospatial.py
```

This allows me to enter any component later and immediately understand where its implementation lives.

---

# 8. CROSS-COMPONENT DEPENDENCIES

If a component depends on another component, document it.

Example:

```text
Dependencies:

Area Selection
    ↓
Geospatial Analysis
    ↓
Flood Model
```

Also document which components consume its output.

---

# 9. KEEP DOCUMENTATION PRACTICAL

Do not generate useless documentation.

Documentation should help a developer quickly answer:

1. What does this component do?
2. Where is its code?
3. How does the data flow?
4. What API does it use?
5. How do I run/test it?
6. What currently works?
7. What is broken?
8. What component does it depend on?
9. What should I modify if I want to change it?

Prefer concise technical documentation over long explanations.

---

# 10. COMPONENT HANDOFF RULE

Whenever a component is completed, Claude Code must provide:

```text
Component Completed:
<name>

Files Created:
...

Files Modified:
...

APIs Added/Changed:
...

Dependencies Added:
...

Documentation Updated:
...

Known Issues:
...

How To Test:
...

Next Component:
...
```

The component README must be updated before declaring the component complete.

---

# 11. NEW COMPONENT RULE

Before starting a new component:

1. Read its README if it already exists.
2. Read the READMEs of its direct dependencies.
3. Inspect the current implementation.
4. Understand existing interfaces.
5. Do not duplicate functionality already implemented.

This allows development to resume safely even if the project is paused or development jumps between components.

---

# 12. DOCUMENTATION DIRECTORY

The final structure should approximately look like:

```text
indusguard-ai/
│
├── README.md
├── MVP_SPEC.md
├── .env.example
├── .gitignore
│
├── frontend/
│
├── backend/
│
├── models/
│
├── data/
│
└── docs/
    │
    ├── 01-foundation/
    │   └── README.md
    │
    ├── 02-dashboard/
    │   └── README.md
    │
    ├── 03-map/
    │   └── README.md
    │
    ├── 04-area-selection/
    │   └── README.md
    │
    ├── 05-geospatial-analysis/
    │   └── README.md
    │
    ├── 06-flood-model/
    │   └── README.md
    │
    ├── 07-weather/
    │   └── README.md
    │
    ├── 08-damage-assessment/
    │   └── README.md
    │
    ├── 09-vision-model/
    │   └── README.md
    │
    ├── 10-rescue-prioritization/
    │   └── README.md
    │
    ├── 11-resource-recommendation/
    │   └── README.md
    │
    ├── 12-ai-report/
    │   └── README.md
    │
    ├── 13-ai-assistant/
    │   └── README.md
    │
    ├── 14-integration/
    │   └── README.md
    │
    └── 15-deployment/
        └── README.md
```

The documentation structure is part of the architecture and must be maintained throughout development.