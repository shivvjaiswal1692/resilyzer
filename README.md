# 🚀 Resilyzer: AI-Powered Resume Analyzer

> Analyze. Improve. Get Job-Ready.

Resilyzer is an AI-powered resume analysis platform that evaluates resumes against a target job role and provides actionable feedback across ATS compatibility, technical skills, projects, experience, education, formatting, and role-specific requirements.

Users can **paste their resume or upload a PDF, DOCX, or TXT file**, select their target job role, and receive a comprehensive AI-generated resume report.

---

## ✨ Features

### 📊 Comprehensive Resume Scoring

Resilyzer evaluates the resume across multiple dimensions:

- **Overall Resume Score**
- **ATS Score**
- **Technical Skills Score**
- **Projects Score**
- **Experience Score**
- **Education Score**
- **Resume Formatting Score**
- **Job Role Fit Score**

Each category is scored out of **100** and presented through an easy-to-understand visual dashboard.

---

### 🎯 Job-Role Specific Analysis

Enter the role you are targeting, such as:

```text
AI/ML Engineer
Software Engineer
Data Analyst
Full Stack Developer
Data Scientist
```

Resilyzer tailors the analysis according to the selected role.

The AI evaluates:

- Role-specific technical skills
- Relevant technologies
- Missing skills
- Expected keywords
- Project relevance
- Experience relevance
- Overall role compatibility

---

### 🤖 AI-Powered Resume Analysis

Powered by the **Google Gemini API**, Resilyzer analyzes the actual content of the resume and generates structured feedback.

The analysis includes:

- Resume strengths
- Resume weaknesses
- Detailed analysis
- Technical gaps
- ATS improvements
- Project improvements
- Experience improvements
- Role-specific recommendations

---

### 📄 Multiple Resume Input Options

Users can provide their resume through:

- 📋 **Paste Resume Text**
- 📕 **PDF**
- 📘 **DOCX**
- 📄 **TXT**

PDF resumes are processed using Gemini's document understanding capabilities, while DOCX files are converted to text before analysis.

---

### 🔍 Missing Keywords

Resilyzer identifies important technologies, concepts, frameworks, and skills that are missing or insufficiently represented in the resume.

Example:

```text
Missing Keywords

• PyTorch
• TensorFlow
• Scikit-learn
• NumPy
• Pandas
• MLOps
• Deep Learning
• Model Evaluation
```

---

### 💡 Recommended Skills

The system recommends skills that could improve the candidate's profile for the selected role.

Example:

```text
Recommended Skills

• Model Training & Fine-Tuning
• PyTorch
• TensorFlow
• MLOps
• Docker
• Vector Databases
• LLM Orchestration
```

---

### 🛠️ Actionable Resume Improvements

Instead of generic feedback, Resilyzer provides specific improvements such as:

- Add measurable impact to project descriptions
- Improve technical depth
- Add GitHub/demo links
- Correct inconsistent dates
- Improve ATS keyword coverage
- Remove irrelevant information
- Fix spelling and formatting issues
- Add relevant technical skills
- Improve project bullet points

---

### 🔄 Automatic Gemini Retry

Temporary Gemini API failures such as:

- `503 UNAVAILABLE`
- `429 RESOURCE EXHAUSTED`
- `500 INTERNAL ERROR`

are handled using automatic retry logic with exponential backoff.

This makes the application more resilient to temporary API overload.

---

## 🖥️ Application Flow

```text
                    ┌──────────────────────┐
                    │   Select Job Role    │
                    └──────────┬───────────┘
                               │
                               ▼
                    ┌──────────────────────┐
                    │  Paste / Upload      │
                    │      Resume          │
                    └──────────┬───────────┘
                               │
                               ▼
                    ┌──────────────────────┐
                    │    Gemini AI         │
                    │      Analysis        │
                    └──────────┬───────────┘
                               │
                               ▼
             ┌──────────────────────────────────┐
             │        Structured Report          │
             ├──────────────────────────────────┤
             │ Overall Score                     │
             │ ATS Score                         │
             │ Technical Skills                  │
             │ Projects                          │
             │ Experience                        │
             │ Education                         │
             │ Formatting                        │
             │ Role Fit                          │
             │ Missing Keywords                  │
             │ Recommended Skills                │
             │ Suggested Improvements            │
             │ Job Role Analysis                 │
             └──────────────────────────────────┘
```

---

## 🧠 AI Evaluation Architecture

Resilyzer uses Gemini's structured output capabilities to ensure that the AI response follows a predictable JSON schema.

The response contains fields such as:

```json
{
  "score": 78,
  "atsScore": 82,
  "technicalSkillsScore": 76,
  "projectsScore": 85,
  "experienceScore": 61,
  "educationScore": 88,
  "formattingScore": 91,
  "roleFitScore": 79,
  "positives": [],
  "negatives": [],
  "missingKeywords": [],
  "recommendedSkills": [],
  "suggestedImprovements": [],
  "jobRoleAnalysis": "",
  "analysis": ""
}
```

This structured approach allows the frontend to dynamically render the complete resume report.

---

## 🛠️ Tech Stack

### Frontend

- **React.js**
- **Vite**
- **React Router**
- **Tailwind CSS**
- **JavaScript (ES6+)**

### AI

- **Google Gemini API**
- **`@google/genai`**
- Gemini structured JSON output
- Gemini Files API for PDF processing

### Document Processing

- **Mammoth.js**
- PDF document processing through Gemini
- DOCX text extraction
- TXT file processing

### Development

- **Bun**
- **Git**
- **GitHub**
- **VS Code**

---

## 📁 Project Structure

```text
resilyzer/
│
├── public/
│
├── src/
│   │
│   ├── assets/
│   │
│   ├── components/
│   │   ├── Hero.jsx
│   │   ├── Input.jsx
│   │   └── Navbar.jsx
│   │
│   ├── gemini/
│   │   └── gemini.js
│   │
│   ├── pages/
│   │   ├── Home.jsx
│   │   └── Report.jsx
│   │
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
│
├── .gitignore
├── bun.lock
├── package.json
├── README.md
└── vite.config.js
```

---

## ⚙️ Getting Started

### Prerequisites

Make sure you have installed:

- Node.js
- Bun
- Git
- A Google Gemini API key

---

### 1. Clone the Repository

```bash
git clone https://github.com/shivjaiswal1692/resilyzer.git
```

Navigate into the project:

```bash
cd resilyzer
```

---

### 2. Install Dependencies

Using Bun:

```bash
bun install
```

Or using npm:

```bash
npm install
```

---

### 3. Configure Environment Variables

Create a `.env` file in the project root:

```env
GEMINI_API_KEY=your_gemini_api_key
```

Replace:

```text
your_gemini_api_key
```

with your own Gemini API key.

> ⚠️ **Never commit your `.env` file or expose your API key publicly.**

---

### 4. Start the Development Server

Using Bun:

```bash
bun run dev
```

Or:

```bash
npm run dev
```

The application will be available at:

```text
http://localhost:5173
```

---

## 📖 How to Use

### Step 1 — Select Target Role

Enter the position you are applying for.

Example:

```text
AI/ML Engineer
```

### Step 2 — Provide Resume

Either:

- Paste the resume into the text area

or upload:

- PDF
- DOCX
- TXT

### Step 3 — Analyze

Click:

```text
Analyze
```

Resilyzer sends the resume and target role to Gemini for evaluation.

### Step 4 — Review Your Report

The generated report contains:

- Overall score
- ATS score
- Technical skills score
- Projects score
- Experience score
- Education score
- Formatting score
- Role fit score
- Positives
- Negatives
- Missing keywords
- Recommended skills
- Suggested improvements
- Job role analysis
- Detailed analysis

---


### Detailed AI Analysis

```text
![Detailed Analysis](screenshots/analysis.png)
```

> You can create a `screenshots/` folder in the repository and add your actual screenshots there.

---

## 🔐 Security

### Current Architecture

The current development version uses:

```text
GEMINI_API_KEY
```

for Gemini API access.

Because Vite exposes `VITE_*` variables to client-side code, this architecture should **not be considered secure for a production application**.

For production deployment, the recommended architecture is:

```text
Browser
   │
   ▼
React Frontend
   │
   ▼
Vercel Serverless API
   │
   ▼
Gemini API
```

The Gemini API key should remain in a server-side environment variable:

```text
GEMINI_API_KEY
```

and should never be sent to the browser.

---

## 🚀 Deployment

Resilyzer can be deployed using platforms such as:

- Vercel
- Netlify
- Cloudflare Pages

For Vercel deployment:

```text
GitHub Repository
       ↓
     Vercel
       ↓
   Build Vite App
       ↓
   Deploy
       ↓
   Live Website
```

Configure the required environment variables in the deployment platform before deploying.

---

## 🧪 Supported File Types

| File Type | Supported | Processing |
|---|---:|---|
| PDF | ✅ | Gemini document processing |
| DOCX | ✅ | Mammoth text extraction |
| TXT | ✅ | Direct text extraction |
| DOC | ❌ | Not currently supported |

> Legacy `.doc` files should be converted to `.docx` or PDF before uploading.

---

## 📈 Future Improvements

Planned improvements include:

- [ ] Job Description matching
- [ ] Resume vs. Job Description ATS comparison
- [ ] Keyword match percentage
- [ ] Job-specific resume recommendations
- [ ] Resume bullet-point rewriting
- [ ] AI-generated professional summary
- [ ] AI-generated experience bullet improvements
- [ ] Resume version management
- [ ] Downloadable PDF reports
- [ ] User authentication
- [ ] Resume history
- [ ] Backend API for secure Gemini integration
- [ ] Rate limiting
- [ ] Analytics dashboard

---

## 🎯 Future Job Description Matching

A planned feature will allow users to paste a complete job description:

```text
Target Role
AI/ML Engineer

Resume
[ Upload Resume ]

Job Description
[ Paste Job Description ]

             ↓

        Analyze Match
```

The system will then identify:

```text
ATS Match: 82%

Matched Skills
✓ Python
✓ Machine Learning
✓ REST APIs
✓ Git

Missing Skills
⚠ PyTorch
⚠ Docker
⚠ Kubernetes

Missing Keywords
⚠ Model Deployment
⚠ MLOps
```

This will allow Resilyzer to evaluate a resume against a **specific job posting**, rather than only against a general role.

---

## 🧩 Why Resilyzer?

Traditional resume review often provides vague feedback such as:

> "Add more technical skills."

Resilyzer attempts to make the process more actionable by answering:

- What is already strong?
- What is weak?
- What ATS keywords are missing?
- Which skills should be added?
- How relevant are the projects?
- How strong is the technical profile?
- How well does the resume match the target role?
- What should be improved first?

The goal is to turn resume feedback into a **clear improvement roadmap**.

---

## 👨‍💻 Author

**Shivam Jaiswal**

B.Tech — Computer Science & Engineering

Interested in:

- Artificial Intelligence
- Machine Learning
- Software Engineering
- Full-Stack Development
- Generative AI

---


## 📄 License

This project is currently available for educational and portfolio purposes.

---

<p align="center">

### 🚀 Resilyzer

**AI-powered resume analysis for smarter job applications.**

⭐ If you find this project useful, consider giving it a star!

</p>