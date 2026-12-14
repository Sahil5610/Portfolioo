# Sahil Tamboli — Personal Portfolio

A modern, responsive personal portfolio showcasing my journey in Artificial Intelligence, Data Science, Machine Learning, and Backend Development.

Built with React and Vite, the portfolio features interactive animations, smooth scrolling, a dark aesthetic, and a component-based architecture.

## Overview

This portfolio presents my technical skills, academic background, projects, achievements, and professional interests through an interactive web experience.

It is designed to provide recruiters, developers, and potential collaborators with an overview of my work and capabilities.

## Features

- Responsive design for desktop, tablet, and mobile devices
- Dark theme with crimson gradient effects
- Interactive moon animation with cursor tracking
- Smooth scrolling using Lenis
- Floating navigation bar
- Animated project cards with hover effects
- Interactive project detail dialogs
- Desktop and mobile application mockups
- Education and project experience timelines
- Downloadable résumé
- Google Drive résumé integration
- Email hover animation and copy-to-clipboard functionality
- GitHub, LinkedIn, and LeetCode integration

## Tech Stack

| Technology | Purpose |
|------------|---------|
| React.js | Component-based user interface |
| JavaScript (ES6+) | Application logic and interactivity |
| Vite | Development server and production build |
| Tailwind CSS | Utility-based styling |
| CSS3 | Custom animations and responsive layouts |
| Lenis | Smooth scrolling |
| Lucide React | Interface icons |
| React Icons | Social media and brand icons |
| Git & GitHub | Version control and repository hosting |
| Vercel | Deployment option |

## Featured Projects

### 1. Resumate — AI Résumé Reviewer

An AI-powered application that evaluates résumés against job descriptions using Retrieval-Augmented Generation (RAG).

**Key Features**

- Résumé analysis
- Skill gap identification
- ATS improvement suggestions
- Personalized interview questions
- Semantic similarity search

**Technologies**

React, JavaScript, Python, FastAPI, LangChain, Gemini API, ChromaDB and RAG.

[View Repository](https://github.com/Sahil5610/Resu_Mate)

### 2. Customer Churn Prediction

An end-to-end machine learning application that predicts customer churn and helps identify customers at risk of leaving a service.

**Key Features**

- Data preprocessing
- Exploratory data analysis
- Feature engineering
- Machine learning model comparison
- Customer churn prediction
- Interactive Streamlit dashboard
- REST API integration

**Technologies**

Python, Streamlit, FastAPI, MySQL, Scikit-learn, Pandas, NumPy and XGBoost.

[View Repository](https://github.com/Sahil5610/Customer_churn_prediction)

### 3. BayMax — AI Medical Assistant

A cross-platform healthcare application designed to support health monitoring and medical record management.

**Key Features**

- Symptom tracking
- Health monitoring
- AI-powered recommendations
- Emergency support
- Cloud-based health records
- Real-time data synchronization

**Technologies**

Flutter, Dart, Firebase and Artificial Intelligence.

[View Repository](https://gitlab.com/flutter20258662040/bay_max)

### 4. FoodieAI — Intelligent Recommendation System

An AI-powered hotel and food recommendation application that uses semantic search and Retrieval-Augmented Generation.

**Key Features**

- Personalized food recommendations
- Natural language search
- Vector similarity search
- AI-generated recommendation explanations
- Interactive Streamlit dashboard

**Technologies**

Python, FastAPI, Streamlit, FAISS, Scikit-learn, OpenAI API, NLP and RAG.

> The portfolio displays illustrative previews of these projects. Their backend services and machine learning models are maintained separately.

## Project Structure

```text
Sahil-React/
│
├── public/
│   └── Sahil-Tamboli.pdf
│
├── src/
│   │
│   ├── assets/
│   │   ├── fonts/
│   │   │   ├── display.ttf
│   │   │   └── OFL.txt
│   │   │
│   │   └── images/
│   │       ├── sahil.png
│   │       └── food.jpg
│   │
│   ├── components/
│   │   ├── Navigation.jsx
│   │   ├── Moon.jsx
│   │   ├── Timeline.jsx
│   │   │
│   │   └── projects/
│   │       ├── ProjectCard.jsx
│   │       ├── ProjectDialog.jsx
│   │       └── DesktopPreview.jsx
│   │
│   ├── sections/
│   │   ├── Hero.jsx
│   │   ├── Work.jsx
│   │   ├── About.jsx
│   │   └── Contact.jsx
│   │
│   ├── hooks/
│   │   └── usePortfolioMotion.js
│   │
│   ├── data/
│   │   ├── profile.js
│   │   └── projects.js
│   │
│   ├── styles/
│   │   ├── index.css
│   │   └── moon.css
│   │
│   ├── App.jsx
│   └── main.jsx
│
├── .gitignore
├── index.html
├── package.json
├── package-lock.json
├── vite.config.mjs
└── README.md
```

## Getting Started

### Prerequisites

Make sure the following software is installed on your system.

- [Node.js 24 LTS](https://nodejs.org/)
- [Git](https://git-scm.com/)
- [Visual Studio Code](https://code.visualstudio.com/) (optional)

Verify your installation.

```bash
node --version
npm --version
git --version
```

### Installation

#### 1. Clone the repository

Replace the repository URL with the actual GitHub repository URL.

```bash
git clone https://github.com/Sahil5610/YOUR-REPOSITORY-NAME.git
```

#### 2. Navigate to the project directory

```bash
cd YOUR-REPOSITORY-NAME
```

#### 3. Install dependencies

```bash
npm ci
```

#### 4. Start the development server

```bash
npm run dev
```

#### 5. Open the application

Visit the local development URL displayed in your terminal.

```text
http://localhost:5173
```

## Available Scripts

| Command | Description |
|---------|-------------|
| `npm install` | Install or update dependencies |
| `npm ci` | Install dependencies from the lockfile |
| `npm run dev` | Start the development server |
| `npm run build` | Generate the production build |
| `npm run preview` | Preview the production build locally |

## Application Architecture

The portfolio follows a modular, component-based React architecture.

### Components

| Component | Responsibility |
|-----------|----------------|
| `Navigation.jsx` | Floating navigation and active section tracking |
| `Moon.jsx` | Interactive moon animation and cursor tracking |
| `Timeline.jsx` | Reusable timeline layout |
| `ProjectCard.jsx` | Individual project cards and hover interactions |
| `ProjectDialog.jsx` | Detailed project information |
| `DesktopPreview.jsx` | Desktop application mockups |

### Sections

| Section | Description |
|---------|-------------|
| `Hero.jsx` | Introduction, interactive moon and call-to-action buttons |
| `Work.jsx` | Featured projects |
| `About.jsx` | Education, technical skills and achievements |
| `Contact.jsx` | Email and social profile links |

### Custom Hooks

#### `usePortfolioMotion.js`

Manages animation-related functionality across the application.

- Smooth scrolling
- Scroll-based reveal animations
- Custom cursor movement
- Intersection Observer integration
- Reduced-motion support
- Event listener cleanup

## Customization

### Update Personal Information

Edit the following file to update your name, email address, social profiles and résumé links.

```text
src/data/profile.js
```

### Update Projects

Modify the project data stored in:

```text
src/data/projects.js
```

Each project contains information such as:

- Project ID
- Project title
- Description
- Technologies
- Project details
- Theme color
- Repository URL

Preserve existing project IDs to maintain their associated previews.

### Update Profile Image

Replace the image located at:

```text
src/assets/images/sahil.png
```

### Update Résumé

Replace the existing PDF file.

```text
public/Sahil-Tamboli.pdf
```

Update the Google Drive résumé URL in `src/data/profile.js` when required.

### Modify Styling

```text
src/styles/index.css
```

Contains global styling, responsive layouts, typography, transitions and project card effects.

```text
src/styles/moon.css
```

Contains the interactive crimson moon styling and animations.

## Production Build

Generate an optimized production build.

```bash
npm run build
```

The compiled application will be generated inside the `dist` directory.

```text
dist/
├── assets/
├── index.html
└── Sahil-Tamboli.pdf
```

Preview the production build locally.

```bash
npm run preview
```

Default preview URL:

```text
http://localhost:4173
```

## Deployment

### Deploy on Vercel

1. Push the project to GitHub.
2. Visit [Vercel](https://vercel.com/).
3. Sign in using your GitHub account.
4. Select **Add New → Project**.
5. Import your portfolio repository.
6. Configure the following build settings.

| Configuration | Value |
|---------------|-------|
| Framework Preset | Vite |
| Root Directory | `./` |
| Build Command | `npm run build` |
| Output Directory | `dist` |
| Install Command | `npm ci` |

7. Click **Deploy**.
8. Open the generated deployment URL.

Vercel can automatically redeploy the application whenever changes are pushed to the connected production branch.

## Environment Variables

This portfolio is a frontend-only application.

No environment variables, API keys, database connections or backend services are required to run it.

## Performance and Accessibility

- Production asset optimization through Vite
- Responsive layouts for different screen sizes
- Reusable React components
- CSS-based transitions and animations
- Accessible labels for icon buttons
- Keyboard-accessible project dialogs
- Reduced-motion preference support
- Intersection Observer for scroll animations

## Future Enhancements

- Dark and light theme switching
- GitHub activity integration
- LeetCode statistics dashboard
- AI-powered portfolio assistant
- Technical blog section
- Project filtering by technology
- Contact form with backend integration
- Additional project case studies

## About Me

I am Sahil Tamboli, an Artificial Intelligence and Data Science undergraduate with a strong interest in backend development, machine learning, generative AI and intelligent application development.

I enjoy building practical applications that combine reliable backend systems with modern AI technologies.

### Areas of Interest

- Artificial Intelligence
- Machine Learning
- Generative AI
- Large Language Models
- Retrieval-Augmented Generation
- AI Agents
- Backend Development
- Cloud Computing
- Data Structures and Algorithms

## Connect With Me

| Platform | Link |
|----------|------|
| GitHub | [Sahil5610](https://github.com/Sahil5610) |
| LinkedIn | [Sahil Tamboli](https://www.linkedin.com/in/sahiltamboli561) |
| LeetCode | [Sahil_561](https://leetcode.com/u/Sahil_561/) |
| Email | [sahiltamboli561@gmail.com](mailto:sahiltamboli561@gmail.com) |

## Author

**Sahil Tamboli**

B.E. Artificial Intelligence and Data Science  
Dr. DY Patil Institute of Technology, Pimpri  
Expected Graduation: 2027

---

<p align="center">
  Designed and developed by Sahil Tamboli
</p>

<p align="center">
  Built with React, Tailwind CSS and JavaScript
</p>