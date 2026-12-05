# 🎓 SmartPYQ

### Your Smart Companion for University Exam Preparation

SmartPYQ is an AI-powered Previous Year Question Paper (PYQ) and examination preparation platform designed to help university students access question papers, understand examination patterns, identify repeated questions, and prepare more effectively.

Built with a vision to make academic resources more accessible, organized, and intelligent.

---

## 🚀 Project Overview

Finding previous year question papers, identifying frequently asked questions, and understanding examination trends can be time-consuming.

SmartPYQ aims to simplify this process through a centralized question paper repository combined with AI-powered academic assistance.

The platform brings together question paper management, intelligent search, academic analysis, and exam preparation tools in one place.

## ✨ Key Features

### 📚 Question Paper Library
- Organized question papers by course, department, semester, subject, and year.
- Search and filter functionality.
- PDF preview and download.
- Centralized academic resource management.

### 🤖 AI Academic Assistant
- AI-powered academic assistance.
- Question-based doubt solving.
- Exam preparation support.
- Concept explanations and answer generation.

### 🔍 Intelligent Question Analysis
- Exact repeated-question identification.
- Detection of rephrased and conceptually similar questions.
- Frequently asked topic analysis.
- Examination trend analysis.

### 📊 Academic Insights
- Year-wise question analysis.
- Important topic identification.
- Unit-wise question classification using verified syllabi.
- Question frequency analysis.

### ⚙️ Customizable Experience
- Multiple interface themes.
- Personalized appearance settings.
- Responsive user interface.

*Note: Features are being developed progressively. Availability and analysis accuracy depend on the actual question papers and verified academic data integrated into the platform.*

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| React.js | Frontend development |
| Vite | Development and build tool |
| JavaScript | Application logic |
| CSS | Styling and responsive design |
| Lucide React | Icons |
| React Router | Navigation |
| Python | Backend development |
| FastAPI | Backend API |
| SQLite | Database |
| Ollama | Local AI model integration |
| FAISS | Vector search (planned integration) |

---

## 📁 Project Structure

```text
SmartPYQ/
│
├── backend/
│   ├── main.py
│   └── requirements.txt
│
├── public/
│   ├── demo-papers/
│   └── icons.svg
│
├── src/
│   ├── components/
│   ├── context/
│   ├── data/
│   ├── pages/
│   ├── utils/
│   ├── App.jsx
│   ├── App.css
│   ├── LandingPage.jsx
│   ├── ThemeContext.jsx
│   └── main.jsx
│
├── .gitignore
├── DEVELOPMENT_PROGRESS.md
├── index.html
├── package.json
└── README.md
```

---

## 💻 Getting Started

### Prerequisites

Make sure you have installed:

- Node.js and npm
- Python 3.10+
- Git

### 1. Clone the repository

```bash
git clone https://github.com/PurvaGattani/SmartPYQ.git
```

### 2. Navigate to the project

```bash
cd SmartPYQ
```

### 3. Install frontend dependencies

```bash
npm install
```

### 4. Start the frontend

```bash
npm run dev
```

Open the local development URL displayed in your terminal, usually:

```text
http://localhost:5173
```

### 5. Set up the backend

Open another terminal:

```bash
cd backend
```

Create a virtual environment:

```bash
python -m venv venv
```

Activate it on Windows:

```bash
venv\Scripts\activate
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Start the FastAPI server:

```bash
uvicorn main:app --reload
```

Backend API documentation, when the server is running:

```text
http://127.0.0.1:8000/docs
```

---

## 🎯 Target Audience

SmartPYQ is designed primarily for university students, with an initial focus on Ramdeobaba University (RBU), Nagpur.

The platform aims to support:

- B.Tech
- BCA
- MCA
- MBA
- M.Tech

---

## 🗺️ Development Roadmap

- [x] Initial React + Vite project setup
- [x] Landing page
- [x] Dashboard interface
- [x] Login interface
- [x] Question paper library interface
- [x] AI assistant interface
- [x] Theme customization
- [x] Initial FastAPI backend setup
- [ ] Complete backend and database integration
- [ ] Authorized PYQ collection and bulk PDF import
- [ ] Automated PDF text extraction
- [ ] Intelligent question search
- [ ] Exact and semantic repeated-question detection
- [ ] Unit-wise question classification
- [ ] Examination trend analytics
- [ ] Complete RAG-based AI academic assistant
- [ ] Testing and deployment

---

## 🔐 Data and Privacy

SmartPYQ aims to use authorized academic resources and verified question paper collections.

- No fabricated question papers or statistics.
- No unauthorized access to restricted resources.
- Secure handling of credentials and application secrets.
- Clear distinction between demonstration content and verified university papers.

---

## 👩‍💻 Developer

**Purva Gattani**

Computer Science and Engineering Student

Ramdeobaba University, Nagpur

- GitHub: [@PurvaGattani](https://github.com/PurvaGattani)

---

## 🤝 Contributions

Suggestions, feedback, and contributions are welcome as the project evolves.

If you find an issue or have an idea for improvement, feel free to open an issue or submit a pull request.

---

## ⭐ Support

If you find this project interesting, consider giving the repository a star!

**SmartPYQ – Prepare Smarter. Practice Better. Perform Brighter.**
