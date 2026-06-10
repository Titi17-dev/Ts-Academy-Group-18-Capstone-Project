# Capstone Project — TS Academy Group 18

A React web application built as a capstone project for the TS Academy Frontend Development course.

## Table of Contents

- [Live Demo](#live-demo)
- [Project Summary](#project-summary)
- [Team Members](#team-members)
- [Components & Contributors](#components--contributors)
- [Getting Started](#getting-started)
- [Contributing](#contributing)
- [Deployment](#deployment)
- [Project Workflow](#-project-workflow)
- [What We Learned](#-what-we-learned)
---

## Live Demo

> Deployment Link: https://ts-academy-group-18-capstone-projec.vercel.app

---

## Project Summary

This application recreates a provided mockup as a fully working React web app. The project demonstrates HTML, CSS and JavaScript fundamentals, React component architecture, responsive design, and collaborative Git workflows — all skills covered throughout the TS Academy Frontend Development course.

---

## Team Members

| # | Name | GitHub |
|---|------|--------|
| 1 | Emmanuel Odiong _(Team Lead)_ | https://github.com/EmmanuelOdiong |
| 2 | Adigun Titilayo  _(Assistant Team Lead)_ | https://github.com/Titi17-dev |
| 3 | Uwakmfonabasi Enang | https://github.com/Uwakmfonabasi |
| 4 | Ariahu Chioma | https://github.com/Chioma |
| 5 | Nyege Vincent | https://github.com/Saint-Vin |
| 6 | Ozioma Chukwunanyorem | https://github.com/Ozioma |
| 7 | Adeh Emmanuel | https://github.com/officialemmyoche |
| 8 | Odion Wisdom | https://github.com/Wisdom |
| 9 | Promisekings Edafe | https://github.com/Promisekings |
| 10 | Chukwutem | https://github.com/Questor7|
| 11 | Dennis | https://github.com/Dennis |
| 2 | Isawhe Elomena | https://github.com/Diana02-de|
---

## Components & Contributors

| Component | Description | Worked on by |
|-----------|-------------|--------------|
| `Header and Hero` | Header, Hero section and navigation | Emmanuel Odiong, Uwakmfonabasi Enang |
| `VideoSection` | Video display section | Adigen Titilayo, Ariahu Chioma |
| `PictureSection` | Image and gallery section | Nyege Vincent |
| `Table` | Data table section | Ozioma Chukwunanyorem |
| `Form` | Contact form with validation | Adeh Emmanuel, Odion Wisdom |
| `Footer` | About section and links | Promisekings Edafe |

---

## Prerequisites

You must have the following installed:

1. **Node.js** (v18+) and **npm**
2. **Git**
3. A **GitHub account** linked to your editor

---

## 💡 Getting Started

```bash
# 1. Clone the repository
git clone https://github.com/Titi17-dev/TS-Academy-Group-18-Capstone-Project.git

# 2. Navigate into the project folder
cd TS-Academy-Group-18-Capstone-Project

# 3. Install dependencies
npm install

# 4. Start the development server
npm run dev

---

## 🤝 Contributing

### Git Commands (VS Code Terminal)

**Check out your branch from main:**

```bash
git checkout main
git pull origin main
git checkout -b feat/your-branch-name
```
**Fetch latest from main and merge into your branch:**

```bash
git checkout main
git pull origin main
git checkout -b feat/your-branch-name
```
**Stage, commit, and push:**

```bash
git add .
git commit -m "feat: describe what you did"
git push origin feat/your-branch-name
```
### Pull Request Rules
- Every push must have a PR created on GitHub
- **Never accept a pull request by yourself
- **Never push directly to main from your local machine**
- After your PR is merged, checkout to main before starting new work - even for a fix

## 🤝 Contributing

### Git Commands (VS Code Terminal)

**Check out your branch from main:**

```bash
git checkout main
git pull origin main
git checkout -b feat/your-branch-name
```

**Fetch latest from main and merge into your branch:**

```bash
git fetch origin
git merge origin/main
```

**Stage, commit, and push:**

```bash
git add .
git commit -m "feat: describe what you did"
git push origin feat/your-branch-name
```

### Branch & Commit Naming

| Type | Branch | Commit |
|------|--------|--------|
| New work | `feat/header` | `feat: add hero section` |
| Bug fix | `fix/form-validation` | `fix: correct email validation` |

### Pull Request Rules

- Every push must have a PR created on GitHub
- Tag the Team Lead as reviewer
- Notify tagged reviewers in the group chat
- **Only the Team Lead merges to main**
- **Never push directly to main from your local machine**
- After your PR is merged, checkout to main before starting new work

---
## 📖 Project Workflow

The GitHub repository was created by the Assistant Team Lead, Adigun Titilayo, and was then cloned by all group members to work on their respective sections before pushing back to the repository. Each pull request was reviewed and accepted by team members after careful inspection. Some sections required fixes after their pull requests were accepted — these included the Video Section, Header/Hero Section, Table Data, and the Contact Form. React was also set up in the repository before it was cloned and worked on by the team.

### Team Lead & Assistant Team Lead Responsibilities

**Emmanuel Odiong (Team Lead)**
- Assigned tasks to all group members
- Helped resolve code errors during daily progress check meetings

**Adigun Titilayo (Assistant Team Lead)**
- Created and set up the GitHub repository
- Handled all project documentation
- Assisted team members with errors
- Deployed the project on Vercel

---

## 🎓 What We Learned

- **Leadership** — The Team Lead and Assistant Team Lead developed leadership and coordination skills
- **React & JSX** — All members learned how to build components using React and JSX
- **Collaboration** — We learned how to work effectively as a team on a shared codebase
- **Git & GitHub** — We learned how to use Git workflows, pull requests, and how to host a project

---

## Deployment
The completed project must be deployed and publicly accessible before the extended deadline, June 13th,2026

Live link: https://ts-academy-group-18-capstone-projec.vercel.app

---

# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is enabled on this template. See [this documentation](https://react.dev/learn/react-compiler) for more information.

Note: This will impact Vite dev & build performances.

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
