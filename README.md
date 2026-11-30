# Personalized AI Learning & Placement Assistant

An AI-powered learning workspace that brings tutoring, research, document-based learning, practice, and placement preparation together in one application.

The platform combines conversational AI learning tools with a focused placement-preparation dashboard. It is designed to help learners explore topics, work with learning materials, practice concepts, and organize preparation progress in one place.

## Key Features

### AI-Powered Learning Workspace
- Conversational learning assistance for asking questions and exploring technical topics.
- Learning workflows for quizzes, research, problem solving, visualization, and guided study.
- A connected workspace for learning materials, notes, tasks, and study activity.

### Knowledge and Document-Based Learning
- Organize learning resources and subject materials.
- Work with documents and retrieval-based responses to support learning.
- Revisit useful learning records and previous study sessions.

### Personalized Placement Preparation
- Dedicated placement-preparation dashboard.
- Topic progress trackers for Java and DSA, Python and SQL, AI/ML, Core CS, and aptitude.
- Company-wise preparation checklists for HCLTech, Infosys, and TCS.
- Mock-test score entry and tracking.
- Progress saved in the browser using local storage.
- Completion-based focus suggestions to identify topics that still need attention.

## Technology Stack
- **Backend:** Python, FastAPI
- **Frontend:** Next.js, React, TypeScript
- **Local model runtime:** Ollama
- **Version control:** Git and GitHub

## Run Locally

### Prerequisites
- Python
- Node.js and npm
- Ollama (when using a local language model)

### Install backend dependencies

From the project root:

```powershell
python -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install --upgrade pip
python -m pip install -r requirements/full.txt
python -m pip install -e . --no-deps
```

### Install frontend dependencies

```powershell
cd web
npm ci --legacy-peer-deps
cd ..
```

### Initialize configuration

```powershell
deeptutor init
```

Follow the prompts to select the model provider, model, embedding provider, and application ports.

### Start the backend

In a PowerShell terminal from the project root:

```powershell
.\.venv\Scripts\Activate.ps1
deeptutor serve --host 127.0.0.1 --port 8001
```

### Start the frontend

Open a second PowerShell terminal:

```powershell
cd web
npx next dev --webpack --port 3782
```

Open the frontend at:

```text
http://localhost:3782
```

The ports may differ if you selected different values during initialization.

## Placement Dashboard

Open **Placement Prep** from the application navigation. Update topic completion as you study, maintain company-specific preparation progress, and record mock-test scores. Dashboard progress is stored in the browser on the device where it is used.

## Project Structure

```text
.
├── deeptutor/                 # Backend application
├── web/                       # Next.js frontend
│   ├── app/                   # Application routes
│   └── features/
│       └── placement-prep/    # Placement preparation dashboard
├── requirements/              # Python dependency groups
├── data/                      # Local application data
├── LICENSE
└── README.md
```

## Future Improvements
- More configurable company-specific preparation plans.
- Additional aptitude and technical mock-test categories.
- Exportable preparation progress and score reports.
- More personalized study-planning options.

## License and Third-Party Notices

This repository includes modified components of the **DeepTutor** open-source project, distributed under the **Apache License 2.0**. The upstream project is maintained by HKUDS. The applicable license and retained source notices are included in this repository; see [`LICENSE`](LICENSE).

Upstream project: https://github.com/HKUDS/DeepTutor

---

**Personalized AI Learning & Placement Assistant**  
Built and customized by Annapurna.
