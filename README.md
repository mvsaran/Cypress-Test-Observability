# Cypress Test Observability 🚀

👉 **"Turning Cypress tests into observable, measurable user journeys."**

Modern Cypress test automation provides pass/fail results, logs, and screenshots, but it lacks observability into test execution behavior. This project is a Test Observability Engine built on top of Cypress that converts test execution into observable user journeys.

---

## 🎯 Problem Statement

When a test fails or is flaky, teams struggle to answer:
* Which step is slow?
* Which API causes delay?
* Why is a test flaky?
* Where does user experience degrade?
* Which part of the journey is unstable?

**This leads to:** slow debugging, hidden performance issues, and poor user experience detection.

Cypress naturally focuses on functional correctness ("did the element appear?"), but it doesn't give a granular, unified timeline of *why* an element took 4 seconds to appear—was it a slow API, a slow UI render, or browser lag?

## 💡 Solution

We've built a **Test Observability Engine** using Cypress Native Hooks and Custom Commands that captures:
1. **Command-Level Telemetry** (`Cypress.on('command:start')`)
2. **Step-Level Tracking** (`cy.startStep()`, `cy.endStep()`)
3. **Network Observability** (`cy.intercept()`)
4. **UI Readiness Metrics** (Time for elements to become visible/clickable)
5. **Flakiness Trends** (Multi-run analysis)

It then provides actionable insights, bottleneck detection, and a visual journey dashboard.

---

## 🏗️ Architecture Diagram

```ascii
+-------------------------------------------------------------+
|                     Cypress Test Runner                     |
+---+----------------------------+----------------------------+
    |                            |                            |
    v                            v                            v
[ Test Code ]             [ Native Hooks ]           [ Custom Commands ]
cy.startStep              Cypress.on('command:start')  cy.measureClickableTime
cy.visit                  Cypress.on('fail')           cy.endStep
cy.intercept
    |                            |                            |
    +-------------+--------------+--------------+-------------+
                  |                             |
                  v                             v
+-------------------------------------------------------------+
|                    Observability Engine                     |
|  (collector.js, stepTracker.js, networkTracker.js)          |
+-----------------------------------------+-------------------+
                                          |
                                          v
+-------------------------------------------------------------+
|                      Reporting System                       |
|   1. Save raw JSON on afterEach via cy.task                 |
|   2. reportGenerator.js aggregates Multi-Run Flakiness      |
+-----------------------------------------+-------------------+
                                          |
                                          v
+-------------------------------------------------------------+
|                    Observability Dashboard                  |
|  (Flakiness Heatmap, Timeline View, Network Bottlenecks)    |
+-------------------------------------------------------------+
```

---

## 🚀 Benefits

* **Faster Debugging:** Instantly see if a failure was caused by a slow API or unclickable UI element.
* **Flakiness Visibility:** Run tests multiple times and identify which specific step in the journey fails randomly.
* **Performance Insights:** Detect slow steps and slow APIs automatically.
* **Better UX Validation:** Measure time-to-clickable and time-to-visible to ensure excellent user experience.

---

## 🧪 Output Examples

**Before (Standard Cypress output):**
```
Test Passed ✅
```

**After (Observability Output):**
```
Journey: Checkout Flow

🔎 Search → 2.1s
📦 Product → 3.8s ⚠️ slow
🛒 Cart → 1.2s
💳 Checkout → FAILED

API /api/products → 2.9s ⚠️
Checkout stability → 72% ⚠️ flaky
```

---

## 🛠️ Demo Steps

Want to see it in action? This repository includes a simulated e-commerce app with built-in flakiness and network delays.

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Run the Full Demo**
   This single command starts the dummy app, runs the Cypress observability test 3 times (to calculate flakiness), generates the report, and opens the dashboard!
   ```bash
   npm run demo
   ```

   *Alternatively, step by step:*
   ```bash
   # 1. Start the mock local server
   npm start

   # 2. Run the tests 3 times (captures observability telemetry)
   npm run test:observability

   # 3. Aggregate data and build the dashboard payload
   npm run observability:report

   # 4. Serve the dashboard UI
   npm run dashboard
   ```

3. **View the Dashboard**
   Open your browser to `http://localhost:8080` to see the generated Observability metrics.

---

## ⚙️ Configurable Inputs

You can customize the observability execution and thresholds:

1. **Change Number of Runs (Flakiness Analysis)**
   By default, the engine runs 3 times. You can change this using an environment variable:
   ```bash
   # Windows (PowerShell)
   $env:CYPRESS_RUNS=5; npm run test:observability
   
   # Mac/Linux
   CYPRESS_RUNS=5 npm run test:observability
   ```

2. **Tweak Mock App Latency & Flakiness**
   You can manually edit `demo-app/server.js` to simulate different scenarios:
   *   **Latency:** Edit `setTimeout` in the `/api/products` route.
   *   **Flakiness:** Adjust the `Math.random() > 0.7` probability in the `/api/checkout` route.

3. **Dashboard Thresholds**
   Edit `dashboard/app.js` to change when a step or API is flagged as "slow" (currently > 2000ms).

---

## 🏗️ Project Structure

```text
cypress-test-observability/
├── cypress/
│   ├── e2e/                # Test scenarios
│   └── support/
│       └── observability/  # Core telemetry engines (collector, network, steps)
├── demo-app/               # Mock Backend & Frontend for demo
├── dashboard/              # Visual reporting UI (HTML/CSS/JS)
├── reports/                # Raw telemetry JSON output
├── utils/                  # Data aggregation & report generation logic
├── scripts/                # Multi-run coordination scripts
├── cypress.config.js       # Cypress setup with custom tasks
└── package.json            # Demo scripts & dependencies
```

Enjoy exploring your new test metrics! 🎉

---

**Author: Saran Kumar**

