# My Workshop — Frontend Foundation

This is the initial frontend foundation for My Workshop, a personal productivity web application.

## 📁 Project Structure

```
/client/
├── src/
│   ├── components/
│   │   ├── Sidebar.jsx           # Main navigation sidebar
│   │   ├── Dashboard.jsx         # Dashboard with stats and overview
│   │   ├── Projects.jsx          # Projects listing and management
│   │   ├── Tasks.jsx             # Tasks listing and management
│   │   ├── IdeaVault.jsx         # Idea collection and storage
│   │   ├── Achievements.jsx      # Achievements and progress tracking
│   │   └── common/
│   │       ├── Card.jsx          # Reusable card component
│   │       ├── Button.jsx        # Reusable button component
│   │       └── StatsSummary.jsx  # Stats summary component
│   ├── data/
│   │   └── placeholder.js        # Realistic placeholder data
│   ├── App.jsx                   # Main app with routing
│   ├── App.css                   # Tailwind and global styles
│   └── main.jsx                  # Application entry point
├── index.html                    # HTML template
├── package.json                  # Dependencies and scripts
├── vite.config.js                # Vite configuration
├── tailwind.config.js            # Tailwind CSS theme configuration
└── postcss.config.js             # PostCSS configuration
```

## 🛠 Technology Stack

- **React** — UI library
- **React Router** — Navigation and routing
- **Vite** — Fast frontend build tool and dev server
- **Tailwind CSS** — Utility-first CSS framework
- **JavaScript (ES6+)** — No TypeScript, pure JavaScript

## 🎨 Design

The application follows a **dark minimalist design** with:

- **Background**: `#0C0C0C` (deep black)
- **Surface**: `#161616` (dark gray)
- **Primary Text**: `#E8E8E8` (light gray)
- **Secondary Text**: `#A8A8A8` (medium gray)
- **Accent**: `#4A90E2` (blue) with hover state `#6FB1F5`
- **Borders**: `#2A2A2A` (subtle dark gray)

The interface is **responsive** and works seamlessly on mobile, tablet, and desktop devices.

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ installed on your machine
- npm (comes with Node.js)

### Installation

1. Navigate to the client directory:

```bash
cd my-workshop/client
```

2. Install dependencies:

```bash
npm install
```

### Development

Start the development server:

```bash
npm run dev
```

This will:
- Start Vite dev server (default: `http://localhost:3000`)
- Automatically open the application in your browser
- Enable hot module replacement (HMR) for instant updates

### Production Build

Build for production:

```bash
npm run build
```

This creates an optimized build in the `dist/` directory.

Preview the production build:

```bash
npm run preview
```

## 📱 Features

### Dashboard

- Welcome message with user name
- Real-time stats: active projects, completed tasks, total XP
- Today's Focus section to highlight the primary task
- Active Projects grid with progress indicators
- Quick actions to create new projects and tasks
- Level and XP progress display

### Navigation (5 Main Sections)

1. **Dashboard** — Overview and quick stats
2. **Projects** — View and manage all projects
3. **Tasks** — Track and manage tasks
4. **Idea Vault** — Store and organize ideas
5. **Achievements** — View unlocked achievements and progress

### Sidebar

- Mobile-responsive with slide-out menu
- "My Workshop" branding
- Quick navigation to all main sections
- Current level and XP progress display
- Smooth active state indicators

### Responsive Design

- **Mobile**: Collapsible sidebar with hamburger menu
- **Tablet**: Optimized spacing and layout
- **Desktop**: Full sidebar navigation with proper offset

## 📊 Placeholder Data

The application comes with realistic placeholder data including:

- **User Profile**: Level 5, 2,450 XP
- **Projects**: 4 active projects across different categories
- **Tasks**: Mix of completed and active tasks with priorities
- **Ideas**: 3 ideas ready to explore
- **Achievements**: 4 unlocked achievements with XP rewards

This data is defined in `src/data/placeholder.js` and can be easily replaced with real data from a backend API.

## 🎯 Next Steps (Phase 2+)

- **Phase 2**: Build Projects and Tasks functionality with state management
- **Phase 3**: Connect to Express.js backend and MongoDB
- **Phase 4**: Add animations, notifications, and advanced features
- **Phase 5**: Deploy to self-hosted environment

## 📝 Code Style

- Pure JavaScript (ES6+) with JSX
- Reusable, composable components
- Tailwind CSS for all styling (no CSS files needed except App.css for imports)
- Clean, readable code with minimal comments
- Responsive design principles built-in

## 🔧 Customization

### Theme Colors

Modify `client/tailwind.config.js` to change colors:

```javascript
colors: {
  bg: {
    primary: '#0C0C0C',    // Change here
    surface: '#161616',
  },
  // ... etc
}
```

### Adding New Pages

1. Create a new component in `src/components/YourPage.jsx`
2. Add a route in `src/App.jsx`
3. Add navigation link in `src/components/Sidebar.jsx`

## 📄 License

Personal project by Jordan Bradley

---

**Happy building! 🛠️**
# my-workshop
