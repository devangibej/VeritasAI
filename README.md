<div align="center">

# 🛡️ VeritasAI
### Multimodal Fake News, Digital Media Forensics & Explainable Fact-Checking System

[![Python](https://img.shields.io/badge/Python-3.12-3776AB?style=flat-square&logo=python&logoColor=white)](https://www.python.org/)
[![FastAPI](https://img.shields.io/badge/FastAPI-0.115+-009688?style=flat-square&logo=fastapi&logoColor=white)](https://fastapi.tiangolo.com/)
[![React](https://img.shields.io/badge/React-18.3-61DAFB?style=flat-square&logo=react&logoColor=black)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-6.0-646CFF?style=flat-square&logo=vite&logoColor=white)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-38B2AC?style=flat-square&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![MongoDB](https://img.shields.io/badge/MongoDB-6.0+-47A248?style=flat-square&logo=mongodb&logoColor=white)](https://www.mongodb.com/)
[![License](https://img.shields.io/badge/License-MIT-blue.svg?style=flat-square)](LICENSE)

*An intelligent, explainable decision-support platform designed to analyze textual news articles, detect digital photograph tampering via Error Level Analysis (ELA), uncover deepfake video manipulation through temporal keyframe inspection, and cross-reference claims against authoritative scientific and journalistic archives.*

[Key Features](#-key-features) • [System Architecture](#-system-architecture) • [Screenshots](#-application-screenshots) • [Installation](#-installation--setup) • [Security & Secrets](#-security--safe-configuration) • [Testing](#-testing-and-validation)

---

</div>

## 📌 Problem Statement

The rapid acceleration of digital information networks and synthetic media generation tools has created a surge in coordinated disinformation campaigns. Contemporary verification approaches exhibit three acute shortcomings:
1. **Unimodal Fragmentation:** Most detection tools inspect *either* raw text *or* isolated images, failing to correlate claims across textual rhetoric, photographic evidence, and video recordings.
2. **Black-Box Opacity:** Conventional deep learning models output binary "real" or "fake" probabilities without providing verifiable rationales, cited sources, or localized visual tamper highlights.
3. **Evidentiary Sparsity Misclassification:** Many existing systems routinely classify unindexed or novel statements as false simply because corroborating records are absent from the immediate training distribution.

## 🎯 Objectives

- **Multimodal Verification Pipeline:** Ingest and verify claims across text articles, digital images (JPG, PNG, WEBP), and video files (MP4, MOV, WEBM) in a unified workflow.
- **Explainable AI (XAI) Categorization:** Classify claims into four defensible, non-binary stances: **Supported**, **Contradicted**, **Mixed Evidence**, and **Insufficient Evidence**, maintaining epistemic humility.
- **Physical & Mathematical Forensics:** Implement Error Level Analysis (ELA), EXIF software signature auditing, Laplacian blur variance ratios, and 2D FFT frequency analysis to identify localized image splicing.
- **Video Temporal Forensics:** Extract keyframe sequences, audit facial bounding regions using Haar Cascades, and evaluate inter-frame motion jitter to compute manipulation risk.
- **Zero-Crash Resilience:** Dual-tier persistence combining MongoDB with an automatic, local JSON-backed fallback store ensuring uninterrupted operation across environments.
- **Automated Dossier Compilation:** Generate professional, tamper-evident forensic PDF dossiers in real time using ReportLab.

---

## 🚀 Key Features

### 1. 📝 NLP Text & Claim Analysis
- **Propositional Extraction:** Decomposes complex paragraphs into atomic, testable claims using sentence tokenization and grammatical verb filtering.
- **Sensationalism Index (0–100):** Algorithmic scoring that identifies clickbait patterns, hyperbolic rhetoric, emotional adverbs, and punctuation intensity.
- **Sentiment & Objectivity Scoring:** Computes sentiment polarity (Positive, Negative, Neutral) and quantifies objectivity ratios against loaded vocabulary markers.
- **Named Entity Recognition (NER):** Extracts organizations (e.g., WHO, CDC, NASA), officials, geopolitical entities, and quantitative statistical claims.

### 2. 🔍 Digital Image Forensics
- **Error Level Analysis (ELA):** Re-compresses images at 90% JPEG quality to compute pixel-level difference matrices, highlighting localized re-compression anomalies characteristic of digital splicing.
- **EXIF Metadata Auditing:** Extracts embedded camera tags and inspects metadata headers for editing software signatures (e.g., Photoshop, Canva, Stable Diffusion, Midjourney).
- **Quadrant Laplacian Variance:** Divides images into quadrants to detect artificial differences in blur and depth of field.
- **FFT Frequency Spectrum:** Analyzes high-frequency density to detect artificial surface smoothing produced by generative AI diffusion models.

### 3. 🎬 Video Deepfake & Temporal Forensics
- **Evenly Distributed Keyframe Sampling:** Extracts up to 8 keyframes across video durations for frame-by-frame forensic inspection.
- **Facial Region Auditing:** Detects faces via Haar Cascades and calculates Laplacian boundary sharpness ratios to identify face-swap blending artifacts.
- **Inter-Frame Temporal Delta:** Computes frame-to-frame pixel difference metrics to identify unnatural temporal flicker and motion discontinuities.
- **Interactive Risk Timeline:** Visualizes per-frame risk scores across video runtimes.

### 4. 📚 Evidence Cross-Referencing
- **Curated Fact-Checking Archive:** Matches extracted claims against verified records from high-credibility global institutions (Reuters Fact Check, NASA, CDC, WHO, IPCC, Nature).
- **Domain Credibility Scoring:** Weights evidence based on established organizational authority (scores up to 99.0%).
- **Balanced Reporting:** Explicitly segregates supporting and contradicting evidence with direct links and publication citations.

### 5. 📄 Cryptographic PDF Dossier Generation
- Direct export of structured, multi-page PDF verification dossiers powered by ReportLab.
- Dossiers include unique Verification IDs, executive summaries, claims tables, forensic metrics, detected indicators, and explicit analytical limitations.

---

## 🏗️ System Architecture

VeritasAI adopts a decoupled client-server architecture engineered for speed, modularity, and offline fault tolerance:

```
┌──────────────────────────────────────────────────────────────────────────────────┐
│                            PRESENTATION TIER (Frontend)                          │
│     React 18.3 • Vite 6.0 • Tailwind CSS 3.4 • Framer Motion • Recharts • Lucide │
└────────────────────────────────────────┬─────────────────────────────────────────┘
                                         │ RESTful APIs (HTTP / JSON / Multipart)
┌────────────────────────────────────────▼─────────────────────────────────────────┐
│                              APPLICATION TIER (FastAPI)                          │
│                                                                                  │
│   ┌────────────────────┐   ┌────────────────────────┐   ┌────────────────────┐   │
│   │   Auth & Security  │   │  Forensic Orchestrator │   │  Dossier Compiler  │   │
│   │ (JWT / BCrypt / me)│   │ (/api/analyze/* routes)│   │  (ReportLab PDF)   │   │
│   └────────────────────┘   └───────────┬────────────┘   └────────────────────┘   │
│                                        │                                         │
│         ┌──────────────────────────────┼──────────────────────────────┐          │
│         ▼                              ▼                              ▼          │
│   ┌───────────────┐            ┌───────────────┐             ┌───────────────┐   │
│   │ TextNLP Engine│            │ ImageForensics│             │ VideoTemporal │   │
│   │ (Regex / NER) │            │  (ELA / EXIF) │             │(Haar / absdiff│   │
│   └───────────────┘            └───────────────┘             └───────────────┘   │
└────────────────────────────────────────┬─────────────────────────────────────────┘
                                         │ DatabaseManager (Auto-Fallback)
┌────────────────────────────────────────▼─────────────────────────────────────────┐
│                              PERSISTENCE TIER (Dual-Tier)                        │
│                                                                                  │
│    Primary: MongoDB (PyMongo)                Resilient Fallback: Local JSON      │
│    Collections: users, verifications,        Atomic store for offline/demo       │
│    reports, evidence, media                  environments (zero crash downtime)   │
└──────────────────────────────────────────────────────────────────────────────────┘
```

---

## 📸 Application Screenshots

<div align="center">

### Modern Cyber-Forensics Hub & Landing Page
![VeritasAI Homepage](docs/screenshots/01_homepage.png)
*Figure 1: VeritasAI interactive verification hub with glassmorphism design and dark cyber theme.*

---

### Interactive Security Analytics Dashboard
![Forensic Analytics Dashboard](docs/screenshots/02_dashboard.png)
*Figure 2: Real-time verification KPIs, distribution charts (Recharts), and modality breakdowns.*

---

### NLP Text Verification & Propositional Claim Analysis
![Text Verification Interface](docs/screenshots/03_text_verification.png)
*Figure 3: Article ingestion, clickbait scoring, sentiment breakdown, and extracted claims table.*

---

### Image Forensics & Error Level Analysis (ELA) Heatmap
![Image Forensics Viewer](docs/screenshots/04_image_verification.png)
*Figure 4: Side-by-side original image vs. enhanced ELA compression difference heatmap and EXIF metadata audit.*

---

### Video Temporal Deepfake Inspector
![Video Forensics Interface](docs/screenshots/05_video_verification.png)
*Figure 5: Keyframe filmstrip inspector with Haar face detection, boundary gradients, and temporal timeline.*

---

### Curated Evidence Explorer
![Evidence Explorer](docs/screenshots/06_evidence_explorer.png)
*Figure 6: Multi-repository evidence explorer with domain credibility scores and verified source citations.*

---

### Verification Dossier Gallery & PDF Export
![Verification Dossiers](docs/screenshots/08_reports_dossier.png)
*Figure 7: Report archive with one-click tamper-evident PDF dossier export.*

---

### FastAPI Interactive OpenAPI Documentation (Swagger UI)
![FastAPI Swagger UI](docs/screenshots/10_fastapi_swagger_docs.png)
*Figure 8: Fully documented REST endpoints accessible at `/docs`.*

</div>

---

## 📂 Repository Structure

```
VeritasAI/
│
├── .env.example              # Safe environment variable configuration template
├── .gitignore                # Comprehensive Git ignore rules (secrets, venv, cache)
├── README.md                 # Professional repository documentation
├── start_all.bat             # One-click Windows script to start both Backend and Frontend
├── start_backend.bat         # Standalone script to launch the FastAPI server
├── start_frontend.bat        # Standalone script to launch the Vite dev server
│
├── backend/                  # Python FastAPI Backend
│   ├── main.py               # Application entrypoint, CORS, routes & lifespan lifecycle
│   ├── requirements.txt      # Python dependencies with pinned minimum versions
│   ├── veritas_db_fallback.json # Resilient local storage store (seeded demo accounts)
│   └── app/
│       ├── config.py         # Application settings, path resolution & Pydantic config
│       ├── ai_models/        # Core algorithmic forensic and linguistic engines
│       │   ├── image_ela.py  # Error Level Analysis, EXIF metadata, Laplacian & FFT
│       │   ├── text_nlp.py   # Sensationalism heuristics, sentiment & entity extraction
│       │   └── video_temporal.py # Keyframe extraction, Haar face detection & jitter
│       ├── database/
│       │   └── db.py         # DatabaseManager with MongoDB + atomic JSON fallback
│       ├── models/           # Pydantic data schemas (User, Evidence, Verification)
│       ├── routes/           # FastAPI REST API endpoints
│       │   ├── analyze.py    # POST /api/analyze/text, /image, /video
│       │   ├── auth.py       # POST /api/auth/register, /login, /me, /forgot-password
│       │   ├── evidence.py   # POST /api/evidence/search, GET /api/evidence/sources
│       │   ├── history.py    # GET /api/history, /history/stats, DELETE /api/history/{id}
│       │   └── reports.py    # GET /api/reports/{id}, GET /api/reports/{id}/download-pdf
│       ├── services/         # Modular business logic services
│       └── utils/
│           ├── pdf_generator.py # ReportLab PDF dossier generation engine
│           └── security.py   # BCrypt hashing & PyJWT token encode/decode handlers
│
├── frontend/                 # React.js + Vite Frontend
│   ├── index.html            # HTML entry with Google Inter & JetBrains Mono fonts
│   ├── package.json          # Node dependencies and scripts
│   ├── postcss.config.js     # PostCSS configuration for Tailwind CSS
│   ├── tailwind.config.js    # Custom cyber-forensic theme colors, glows & gradients
│   ├── vite.config.js        # Vite config with API proxy to localhost:8000
│   ├── public/               # Static icons and vector assets
│   └── src/
│       ├── App.jsx           # Master router, navigation state & dossier modal
│       ├── index.css         # Custom cyber-grid, glassmorphism & scanner animations
│       ├── main.jsx          # React DOM root entry
│       ├── components/       # Modular UI components (ElaViewer, VideoFrameInspector, etc.)
│       ├── context/          # React Context (AuthContext for JWT session state)
│       ├── pages/            # View pages (Landing, Dashboard, Text, Image, Video, etc.)
│       └── services/         # Frontend API HTTP client service (api.js)
│
├── docs/                     # Documentation assets
│   └── screenshots/          # High-resolution application screenshots and diagrams
│
├── reports/                  # Report archives
│   ├── VeritasAI_Project_Report.pdf  # 25-page formal academic project report
│   ├── VeritasAI_Project_Report.docx # Editable Microsoft Word report version
│   ├── VER-DEMO-901B.pdf     # Seed demo dossier (COVID-19 vaccine debunk)
│   └── VER-DEMO-412C.pdf     # Seed demo dossier (Satellite imagery analysis)
│
└── uploads/                  # Runtime media directory (ignored by git, kept via .gitkeep)
    ├── forensics/            # Generated ELA difference heatmaps
    ├── frames/               # Extracted video keyframe captures
    └── media/                # User-uploaded source images and videos
```

---

## 🛠️ Technology Stack

| Layer | Technologies Used | Description |
| :--- | :--- | :--- |
| **Frontend** | React 18.3, Vite 6.0 | Single-Page Application (SPA) with lightning-fast HMR |
| **Styling** | Tailwind CSS 3.4, PostCSS | Cyber-grid aesthetic, glassmorphism, responsive UI |
| **Animations & Icons** | Framer Motion, Lucide React | Hardware-accelerated UI transitions and forensic icons |
| **Visualizations** | Recharts, Custom SVG Gauges | Interactive area charts, pie charts, and confidence donuts |
| **Backend API** | Python 3.12, FastAPI, Uvicorn | High-performance asynchronous RESTful API framework |
| **Data Validation** | Pydantic v2 | Strict request/response payload typing and schema enforcement |
| **Database** | MongoDB, PyMongo | Document-oriented NoSQL storage for multimodal dossiers |
| **Resilient Storage** | Synchronized JSON Store | Automatic local fallback ensuring 100% continuous uptime |
| **Computer Vision** | OpenCV (cv2), Pillow (PIL), NumPy | Image ELA, Laplacian variance, FFT, Haar Cascade face detection |
| **Document Engine** | ReportLab | Programmatic compilation of tamper-evident PDF dossiers |
| **Authentication** | BCrypt, PyJWT | Salted password hashing and stateless HMAC-SHA256 JWT sessions |

---

## ⚙️ Installation & Setup

### Prerequisites
- **Python:** 3.10 or higher (Python 3.12 recommended)
- **Node.js:** 18.x or higher (Node.js 20.x recommended) and `npm`
- **Git:** Installed and configured
- *(Optional)* **MongoDB Community Server:** If you wish to use live MongoDB instead of the built-in resilient JSON store.

---

### Step 1: Clone the Repository
```bash
git clone https://github.com/your-username/VeritasAI.git
cd VeritasAI
```

### Step 2: Configure Environment Variables
Copy the provided `.env.example` file to create your local `.env`:
```bash
# On Windows Command Prompt / PowerShell:
copy .env.example .env

# On Linux / macOS:
cp .env.example .env
```
*(By default, VeritasAI runs immediately out-of-the-box using the built-in resilient JSON database without requiring any changes.)*

---

### Step 3: Backend Setup
```bash
# Navigate to backend directory
cd backend

# Create a Python virtual environment (recommended)
python -m venv venv

# Activate the virtual environment:
# On Windows:
venv\Scripts\activate
# On Linux/macOS:
source venv/bin/activate

# Install required Python dependencies
pip install -r requirements.txt
```

---

### Step 4: Frontend Setup
Open a new terminal window:
```bash
# Navigate to frontend directory
cd frontend

# Install Node dependencies
npm install
```

---

## 🚀 Running the Application

### Option A: One-Click Startup (Windows)
Double-click `start_all.bat` in the project root, or execute:
```cmd
start_all.bat
```
This automatically opens the FastAPI backend on `http://127.0.0.1:8000`, the Vite frontend dev server on `http://localhost:5173`, and opens your default browser.

### Option B: Manual Startup

**1. Launch the Backend Server:**
```bash
cd backend
python -m uvicorn main:app --host 127.0.0.1 --port 8000 --reload
```
- API Base URL: `http://127.0.0.1:8000`
- Interactive Swagger Documentation: `http://127.0.0.1:8000/docs`
- Health Check Endpoint: `http://127.0.0.1:8000/api/health`

**2. Launch the Frontend Dev Server:**
```bash
cd frontend
npm run dev
```
- Open `http://localhost:5173` in your web browser.

---

## 🔐 Security & Safe Configuration

VeritasAI is structured following industry-standard security guidelines to ensure that sensitive secrets are never committed to version control:

1. **Zero Hardcoded Secrets:**
   All sensitive values (JWT secret keys, database URIs, credentials) are loaded dynamically via `os.getenv(...)` with safe fallback defaults for local demonstration.
2. **Ignored Configuration Files:**
   The root `.gitignore` explicitly prevents `.env`, `*.env`, `.env.*.local`, and private key files from being committed. Only `.env.example` is tracked.
3. **Safe Seed Credentials:**
   The initial demonstration analyst account stored in `backend/veritas_db_fallback.json` uses non-sensitive mock credentials for academic evaluation:
   - **Email:** `analyst@veritas.ai`
   - **Password:** `veritas2026`
   - *(Users can register new personal accounts with individual salted BCrypt hashes via `/api/auth/register`)*.
4. **Input Sanitization & Upload Boundaries:**
   - File uploads are capped at 50 MB (`MAX_UPLOAD_SIZE_MB`).
   - Uploaded files are assigned random UUID hexadecimal prefixes to prevent path traversal and collision attacks.
   - User media files and extracted frames are excluded from Git tracking via `.gitignore` while retaining folder hierarchy through `.gitkeep`.

---

## 🧪 Testing and Validation

### 1. API Health Check
Verify that all backend forensic engines and storage modules are active:
```bash
curl http://127.0.0.1:8000/api/health
```
**Expected Response:**
```json
{
  "status": "online",
  "system": "VeritasAI",
  "version": "2.4.0",
  "database": {
    "connected_to_mongodb": false,
    "engine": "JSON-Backed Resilient Storage"
  },
  "modules": {
    "text_nlp_engine": "Active (Transformer-style linguistic heuristics & entity tagging)",
    "image_forensics_ela": "Active (Error Level Analysis & Laplacian frequency)",
    "video_temporal_engine": "Active (OpenCV Haar Cascade & Optical Flow)",
    "evidence_retrieval": "Active (Multi-repository fact-checking index)",
    "pdf_dossier_engine": "Active (ReportLab Enterprise PDF compiler)"
  }
}
```

### 2. Interactive Swagger UI Testing
1. Visit `http://127.0.0.1:8000/docs` in your browser.
2. Test `POST /api/analyze/text` with sample claim:
   ```json
   {
     "content": "Drinking coffee every day prevents all forms of cancer permanently."
   }
   ```
3. Observe the structured response containing extracted claims, Reuters/CDC refutations, confidence score, and decision explanation.

### 3. Frontend End-to-End Verification
- **Text Verification:** Navigate to `http://localhost:5173/text-verification`, click any preset claim button (e.g., COVID vaccine microchips, Moon landing), and review the claim breakdown.
- **Image Forensics:** Upload any JPG/PNG image under `http://localhost:5173/image-verification` to view the generated ELA difference heatmap and EXIF metadata audit.
- **Dossier Download:** Click **Download PDF Dossier** on any verification report to receive a compiled PDF document.

---

## 🔮 Future Scope & Roadmap

- [ ] **Transformer Checkpoints:** Integrate local fine-tuned Hugging Face transformer models (e.g., DeBERTa-v3) for natural language inference.
- [ ] **Live News Crawler:** Optional authenticated search crawler to query live press APIs when operating in environments with outbound network access.
- [ ] **Facial Landmark Mesh:** Incorporate 68-point facial landmark meshes to detect gaze angle and eye blink irregularities in deepfake videos.
- [ ] **Blockchain Provenance:** Cryptographically hash generated verification dossiers to public distributed ledgers for immutable timestamp auditing.

---

## 📄 License & Attribution

This project is open-source under the [MIT License](LICENSE). 

*Developed as an engineering capstone and research project for explainable multimodal fake news detection and digital media forensics.*
