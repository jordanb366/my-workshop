# My Workshop Development Roadmap

## Current Status
✅ **Phase 1: Frontend Foundation** — COMPLETE
- React application with Vite
- 5 main pages (Dashboard, Projects, Tasks, Ideas, Achievements)
- Responsive dark theme
- Reusable components
- Placeholder data

**What's Next:** Backend development and data persistence

---

## Phase 2: State Management & Frontend Enhancement

### 2.1 Implement State Management

**Goal:** Move from placeholder data to real, manageable state

**Options:**
1. **React Context API** (recommended for this project - simpler, no extra dependencies)
2. Redux (overkill for single-user app)
3. Zustand (lightweight alternative)

**Tasks:**
- [ ] Create context for user data
- [ ] Create context for projects
- [ ] Create context for tasks
- [ ] Create context for ideas
- [ ] Create context for achievements
- [ ] Add localStorage for client-side persistence (temporary until backend ready)
- [ ] Replace placeholder.js with real state management

**Files to Create:**
```
/client/src/context/
├── UserContext.jsx
├── ProjectsContext.jsx
├── TasksContext.jsx
├── IdeasContext.jsx
├── AchievementsContext.jsx
└── useLocalStorage.js (custom hook)
```

**Time Estimate:** 3-5 hours

---

### 2.2 Implement CRUD Operations (Frontend Only)

**Goal:** Let users create, read, update, delete data (stored locally first)

**Features to Add:**

#### Dashboard
- [ ] Update stats cards with real data from context
- [ ] Make "Today's Focus" editable
- [ ] Add "Create Project" quick action
- [ ] Add "Create Task" quick action

#### Projects Page
- [ ] "Create New Project" modal
- [ ] Edit project modal
- [ ] Delete project button
- [ ] Update project status
- [ ] Update project progress

#### Tasks Page
- [ ] "Create New Task" modal
- [ ] Mark task as complete
- [ ] Edit task details
- [ ] Delete task
- [ ] Filter by status/project
- [ ] Sort by priority/due date

#### Idea Vault
- [ ] "Add New Idea" button
- [ ] Edit idea
- [ ] Delete idea
- [ ] Convert idea to project/task
- [ ] Filter by status

#### Achievements
- [ ] Display unlock conditions
- [ ] Manual unlock (temporary)
- [ ] Display XP earned
- [ ] Show level progression

**Components to Enhance:**
- Create reusable modal component
- Create form components (inputs, selects, text areas)
- Create confirmation dialogs

**Files to Create:**
```
/client/src/components/
├── modals/
│   ├── CreateProjectModal.jsx
│   ├── CreateTaskModal.jsx
│   ├── CreateIdeaModal.jsx
│   ├── EditProjectModal.jsx
│   ├── EditTaskModal.jsx
│   └── ConfirmDeleteModal.jsx
└── forms/
    ├── ProjectForm.jsx
    ├── TaskForm.jsx
    └── IdeaForm.jsx
```

**Time Estimate:** 6-8 hours

---

## Phase 3: Backend Setup

### 3.1 Initialize Express.js Server

**Goal:** Create a basic API server structure

**Tasks:**
- [ ] Create `/server` directory structure
- [ ] Initialize Node.js project (`npm init`)
- [ ] Install dependencies (Express, Mongoose, dotenv, cors, etc.)
- [ ] Create basic Express server
- [ ] Configure CORS for frontend communication
- [ ] Set up environment variables (.env)
- [ ] Create basic error handling middleware

**Directory Structure:**
```
/server
├── /routes
│   ├── projects.js
│   ├── tasks.js
│   ├── ideas.js
│   ├── achievements.js
│   └── users.js
├── /models
│   ├── User.js
│   ├── Project.js
│   ├── Task.js
│   ├── Idea.js
│   └── Achievement.js
├── /middleware
│   ├── errorHandler.js
│   └── logger.js
├── server.js (main entry point)
├── package.json
├── .env (not committed)
├── .env.example (template)
└── .gitignore
```

**Dependencies to Install:**
```
express@4.18.2
mongoose@7.5.0
dotenv@16.3.1
cors@2.8.5
morgan@1.10.0
nodemon@3.0.1 (dev dependency)
```

**Time Estimate:** 2-3 hours

---

### 3.2 Connect MongoDB

**Goal:** Set up MongoDB database connection

**Tasks:**
- [ ] Create MongoDB account (mongodb.com or local MongoDB)
- [ ] Create MongoDB cluster or local database
- [ ] Install MongoDB driver (Mongoose handles this)
- [ ] Create database connection file
- [ ] Test connection
- [ ] Add connection string to .env

**Setup Options:**
1. **MongoDB Atlas** (cloud, recommended for now)
   - Create free tier cluster
   - Get connection string
   - Whitelist IP addresses
   
2. **Local MongoDB**
   - Install MongoDB Community Edition
   - Run mongod service
   - Create local connection string

**Files to Create:**
```
/server
├── config/
│   └── db.js (database connection)
├── .env (connection string)
└── .env.example
```

**Time Estimate:** 1-2 hours

---

### 3.3 Create Database Models

**Goal:** Define MongoDB schemas using Mongoose

**Models to Create:**

#### User Model
```javascript
{
  _id: ObjectId,
  username: String,
  email: String (optional for self-hosted)
  level: Number (default: 1),
  totalXP: Number (default: 0),
  createdAt: Date,
  updatedAt: Date
}
```

#### Project Model
```javascript
{
  _id: ObjectId,
  userId: ObjectId (reference),
  title: String,
  description: String,
  status: String (enum: active, completed, archived),
  priority: String (enum: low, medium, high),
  dueDate: Date,
  progress: Number (0-100),
  color: String (for visual coding),
  createdAt: Date,
  updatedAt: Date
}
```

#### Task Model
```javascript
{
  _id: ObjectId,
  userId: ObjectId (reference),
  projectId: ObjectId (reference),
  title: String,
  description: String,
  status: String (enum: todo, in-progress, completed),
  priority: String (enum: low, medium, high),
  dueDate: Date,
  estimatedHours: Number,
  xpReward: Number (points for completion),
  createdAt: Date,
  updatedAt: Date,
  completedAt: Date (when marked done)
}
```

#### Idea Model
```javascript
{
  _id: ObjectId,
  userId: ObjectId (reference),
  title: String,
  description: String,
  status: String (enum: captured, brainstorming, planning, converted),
  tags: [String],
  convertedToProjectId: ObjectId (optional),
  createdAt: Date,
  updatedAt: Date
}
```

#### Achievement Model
```javascript
{
  _id: ObjectId,
  userId: ObjectId (reference),
  achievementType: String (enum: unlock-types),
  title: String,
  description: String,
  xpReward: Number,
  unlockedAt: Date,
  createdAt: Date
}
```

**Files to Create:**
```
/server/models
├── User.js
├── Project.js
├── Task.js
├── Idea.js
└── Achievement.js
```

**Time Estimate:** 2-3 hours

---

## Phase 4: Backend API Development

### 4.1 Create API Endpoints

**Goal:** Build RESTful API endpoints for all CRUD operations

#### User Endpoints
```
GET    /api/users/:id          → Get user profile
POST   /api/users              → Create user
PUT    /api/users/:id          → Update user
DELETE /api/users/:id          → Delete user (cascade delete)
```

#### Project Endpoints
```
GET    /api/projects           → Get all user projects
GET    /api/projects/:id       → Get single project
POST   /api/projects           → Create project
PUT    /api/projects/:id       → Update project
DELETE /api/projects/:id       → Delete project
```

#### Task Endpoints
```
GET    /api/tasks              → Get all user tasks
GET    /api/tasks/:id          → Get single task
POST   /api/tasks              → Create task
PUT    /api/tasks/:id          → Update task
DELETE /api/tasks/:id          → Delete task
PATCH  /api/tasks/:id/complete → Mark task as complete (award XP)
```

#### Idea Endpoints
```
GET    /api/ideas              → Get all user ideas
GET    /api/ideas/:id          → Get single idea
POST   /api/ideas              → Create idea
PUT    /api/ideas/:id          → Update idea
DELETE /api/ideas/:id          → Delete idea
PATCH  /api/ideas/:id/convert  → Convert idea to project
```

#### Achievement Endpoints
```
GET    /api/achievements       → Get all user achievements
GET    /api/achievements/:id   → Get single achievement
POST   /api/achievements       → Create achievement (admin)
```

**Files to Create:**
```
/server/routes
├── projects.js
├── tasks.js
├── ideas.js
├── achievements.js
└── users.js
```

**Time Estimate:** 8-10 hours

---

### 4.2 Implement Business Logic

**Goal:** Add game mechanics and smart features

**Features:**
- [ ] XP calculation for completed tasks
- [ ] Level progression (XP thresholds)
- [ ] Achievement unlock logic
  - First project created
  - First task completed
  - Milestone completions (5, 10, 25 tasks)
  - Level milestones (5, 10, 25 levels)
- [ ] Task filtering and sorting
- [ ] Project progress calculation
- [ ] Data validation and error handling
- [ ] User authentication (basic - optional for MVP)

**Time Estimate:** 4-6 hours

---

## Phase 5: Frontend-Backend Integration

### 5.1 Create API Client Service

**Goal:** Centralized API communication layer

**Files to Create:**
```
/client/src/services/
├── api.js (base axios instance)
├── projectService.js
├── taskService.js
├── ideaService.js
├── achievementService.js
└── userService.js
```

**Example Structure:**
```javascript
// api.js
import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
});

export default api;

// projectService.js
import api from './api';

export const projectService = {
  getAll: () => api.get('/projects'),
  getById: (id) => api.get(`/projects/${id}`),
  create: (data) => api.post('/projects', data),
  update: (id, data) => api.put(`/projects/${id}`, data),
  delete: (id) => api.delete(`/projects/${id}`),
};
```

**Time Estimate:** 2-3 hours

---

### 5.2 Replace Context with API Calls

**Goal:** Use real backend data instead of localStorage

**Tasks:**
- [ ] Update ProjectsContext to fetch from API
- [ ] Update TasksContext to fetch from API
- [ ] Update IdeasContext to fetch from API
- [ ] Update AchievementsContext to fetch from API
- [ ] Add loading states to components
- [ ] Add error handling and display
- [ ] Add success notifications
- [ ] Remove localStorage dependency

**Time Estimate:** 4-5 hours

---

### 5.3 Real-time UI Updates

**Goal:** Optimize user experience with immediate feedback

**Features:**
- [ ] Optimistic updates (update UI before API confirms)
- [ ] Loading spinners for async operations
- [ ] Toast notifications for success/error
- [ ] Automatic list refresh after mutations
- [ ] Proper error messages for failed operations

**Components to Create:**
```
/client/src/components/
├── ui/
│   ├── Toast.jsx
│   ├── Spinner.jsx
│   ├── ErrorMessage.jsx
│   └── SuccessMessage.jsx
```

**Time Estimate:** 3-4 hours

---

## Phase 6: Testing & Deployment

### 6.1 Frontend Testing

**Goal:** Ensure UI works correctly

**Setup:**
- [ ] Install testing libraries (Jest, React Testing Library)
- [ ] Write component tests
- [ ] Write integration tests
- [ ] Test API service calls
- [ ] Test context providers

**Time Estimate:** 5-7 hours

---

### 6.2 Backend Testing

**Goal:** Ensure API endpoints work correctly

**Setup:**
- [ ] Install testing libraries (Jest, Supertest)
- [ ] Write endpoint tests
- [ ] Write model validation tests
- [ ] Test error handling
- [ ] Test business logic

**Time Estimate:** 5-7 hours

---

### 6.3 Deploy

**Frontend Deployment:**
- [ ] Build production bundle
- [ ] Deploy to Vercel, Netlify, or GitHub Pages
- [ ] Set up environment variables
- [ ] Test in production

**Backend Deployment:**
- [ ] Deploy to Heroku, Railway, or similar
- [ ] Set up MongoDB production cluster
- [ ] Configure environment variables
- [ ] Set up logging and monitoring

**Time Estimate:** 3-5 hours

---

## Suggested Development Order

### Week 1-2: State Management & CRUD
1. Implement React Context API for state
2. Add localStorage persistence
3. Build CRUD modals and forms
4. Test all create/update/delete operations

### Week 3: Backend Foundation
5. Set up Express server
6. Connect MongoDB
7. Create all database models
8. Implement basic error handling

### Week 4-5: API Development
9. Create all API endpoints
10. Implement XP and achievement logic
11. Add data validation
12. Test all endpoints

### Week 6: Integration
13. Create API service layer
14. Replace Context with API calls
15. Add loading and error states
16. Test frontend-backend communication

### Week 7-8: Polish & Testing
17. Write tests (frontend and backend)
18. Performance optimization
19. Bug fixes and refinement
20. Deploy to production

---

## Quick Start: What to Do First

### Today: Phase 2.1 - React Context API

1. **Create UserContext** - Manage current user and XP
   - `const [user, setUser] = useState({...})`
   - Add methods to update user level and XP

2. **Create ProjectsContext** - Manage all projects
   - `const [projects, setProjects] = useState([...])`
   - Add createProject, updateProject, deleteProject methods

3. **Create TasksContext** - Manage all tasks
   - Add all CRUD operations
   - Calculate XP on completion

4. **Replace placeholder.js** - Use contexts instead

5. **Test** - Make sure all data displays correctly

**Expected Output:** All pages work with real state, data persists in localStorage

---

## Important Notes

### Authentication
For MVP, can skip authentication. Single-user local app is fine.
Later: Add simple authentication or IP whitelist for self-hosted version.

### Database Indexing
Add indexes for common queries:
- `userId` on all models
- `projectId` on tasks
- `createdAt` for sorting

### Error Handling
Implement comprehensive error handling:
- Validation errors (400)
- Authorization errors (403)
- Not found errors (404)
- Server errors (500)

### Scaling Considerations
- Pagination for large lists (later)
- Caching for frequently accessed data (later)
- Background jobs for cleanup tasks (later)
- WebSockets for real-time updates (later)

---

## Useful Commands

### Frontend Development
```bash
cd client
npm run dev        # Start dev server
npm run build      # Production build
npm run preview    # Preview production build
```

### Backend Development
```bash
cd server
npm install        # Install dependencies
npm start          # Start server
npm run dev        # Start with nodemon (auto-restart)
```

### Both Running
```bash
# Terminal 1: Frontend
cd client && npm run dev

# Terminal 2: Backend
cd server && npm run dev

# Frontend will be at http://localhost:3000
# Backend will be at http://localhost:5000
```

---

## Next Meeting Checklist

- [ ] Review this roadmap
- [ ] Decide on React Context API vs other state management
- [ ] Choose MongoDB setup (Atlas vs local)
- [ ] Plan deployment strategy
- [ ] Set up project tracking (GitHub Issues, etc.)

---

**Last Updated:** Today
**Current Phase:** 1 (Complete) → Ready for Phase 2
**Estimated Total Time:** 8-12 weeks for full MVP
