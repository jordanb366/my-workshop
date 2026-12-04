# My Workshop — Project Brief

## 1. Project Overview

My Workshop is a personal productivity web application designed to help users organize projects, manage tasks, turn ideas into actionable plans, and maintain motivation.

The primary goal is to make it easier to start working, maintain momentum, and see tangible progress.

This is initially a single-user application that will eventually be self-hosted.

## 2. Core Philosophy

The application should:

- Make starting a task easier.
- Break large projects into manageable actions.
- Encourage progress without creating unnecessary pressure.
- Reward completed work and meaningful milestones.
- Keep ideas separate from active commitments.
- Support flexible work sessions based on available time and energy.

The app should feel like a personal digital workshop, not a rigid corporate project management tool.

## 3. Technology Stack

Use the MERN stack:

- MongoDB — Database
- Express.js — Backend framework
- React — Frontend
- Node.js — Runtime

Additional technologies:

- JavaScript (ES6+), NOT TypeScript.
- JSX for React components.
- Vite for frontend development.
- Tailwind CSS for styling.
- React Router for navigation.
- Mongoose for MongoDB object modeling.

### Important Development Rules

- Do not use TypeScript.
- Do not create `.ts` or `.tsx` files.
- Use `.js` and `.jsx` files.
- Keep frontend code inside `/client`.
- Keep backend code inside `/server`.
- Build reusable components.
- Keep frontend and backend responsibilities separate.
- Avoid unnecessary dependencies.

## 4. Visual Design

The application should have a minimalist, modern productivity dashboard.

### Theme

Dark mode by default.

### Color Palette

- Background: #0C0C0C
- Surface: #161616
- Primary text: #E8E8E8
- Secondary text: #A8A8A8
- Accent: #4A90E2
- Accent hover: #6FB1F5
- Borders: #2A2A2A

### Design Direction

- Clean, modern interface.
- Minimal visual clutter.
- Subtle borders and surfaces.
- Clear typography and spacing.
- Responsive layout.
- Subtle gamification rather than an overly game-like appearance.

## 5. Main Navigation

The initial application should have five main sections:

1. Dashboard
2. Projects
3. Tasks
4. Idea Vault
5. Achievements

## 6. MVP Features

### Dashboard

- Welcome message.
- Active project summary.
- Completed task summary.
- Current XP and level.
- Today's Focus section.
- Active Projects section.
- Quick access to create tasks and projects.

### Projects

- Create projects.
- Edit projects.
- Delete projects.
- Set project descriptions and categories.
- Track project progress.
- View associated tasks.

### Tasks

- Create and edit tasks.
- Mark tasks as completed.
- Assign tasks to projects.
- Set task priorities.
- Track completion.

### Today's Focus

- Select a primary task for the day.
- Display the task prominently.
- Encourage starting with one manageable action.

### Idea Vault

- Save ideas without turning them into active commitments.
- Organize and revisit ideas.
- Eventually convert ideas into projects or tasks.

### Achievements

- Earn XP for completing tasks.
- Track total XP.
- Display user level.
- Unlock simple achievements for milestones.

## 7. Gamification

Keep gamification simple initially.

Potential features:

- XP for completed tasks.
- User levels.
- Achievement milestones.
- Project completion rewards.

Avoid complex skill trees, streaks, and advanced progression systems until later.

## 8. Project Categories

Potential categories include:

- Technology & Web Development
- House Design & Architecture
- Carpentry & DIY
- Homelab & Technology
- 3D Printing & Modeling
- Fitness & Personal Development
- Business & New Ideas

Categories should be editable or expandable later.

## 9. Development Roadmap

### Phase 1 — Frontend Foundation

- Establish React and Vite.
- Configure Tailwind CSS.
- Create the application layout.
- Build sidebar navigation.
- Create the dashboard.
- Use placeholder data initially.

### Phase 2 — Core Application

- Build Projects functionality.
- Build Tasks functionality.
- Implement Today's Focus.
- Build the Idea Vault.
- Add basic achievements and XP.

### Phase 3 — Backend

- Set up Express and Node.js.
- Connect MongoDB.
- Create Mongoose models.
- Build REST API routes.
- Connect React frontend to the backend.
- Persist application data.

### Phase 4 — Improvements

- Improve responsive design.
- Add additional productivity features.
- Add analytics and progress tracking.
- Refine gamification.

### Phase 5 — Self-Hosting

- Prepare Docker configuration.
- Deploy to personal homelab.
- Configure secure remote access if desired.
- Implement authentication before exposing the application externally.

## 10. Development Priorities

Build incrementally.

Prioritize:

1. Working functionality.
2. Simple and understandable code.
3. Consistent design.
4. Reusable components.
5. Maintainable architecture.

Do not build everything at once.

Start with a polished, functional frontend using placeholder data. Add the backend and database after the core interface is established.
