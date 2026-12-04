# 🎨 My Workshop — UI Layout Guide

## Application Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                                                             │
│  My Workshop Application (Responsive)                      │
│                                                             │
├──────────────┬────────────────────────────────────────────┤
│              │                                            │
│  SIDEBAR     │        MAIN CONTENT AREA                  │
│              │                                            │
│ My Workshop  │  ┌──────────────────────────────────────┐ │
│              │  │  PAGES (via React Router)             │ │
│ 📊 Dashboard │  │                                       │ │
│ 📁 Projects  │  │  • Dashboard (/)                      │ │
│ ✓ Tasks      │  │  • Projects (/projects)              │ │
│ 💡 Ideas     │  │  • Tasks (/tasks)                    │ │
│ 🏆 Achv      │  │  • Idea Vault (/ideas)               │ │
│              │  │  • Achievements (/achievements)      │ │
│              │  │                                       │ │
│ ─────────    │  └──────────────────────────────────────┘ │
│ ⭐ Level 5   │                                            │
│ 2,450 XP     │  Responsive on all devices               │
│ [===82%===]  │                                            │
│              │                                            │
└──────────────┴────────────────────────────────────────────┘
```

---

## Dashboard Layout

```
╔════════════════════════════════════════════════════════════╗
║                     DASHBOARD                              ║
║                                                            ║
║  Welcome, Jordan!                                          ║
║  Let's make progress on your projects today.               ║
║                                                            ║
║  ┌──────────────┐ ┌──────────────┐ ┌──────────────┐       ║
║  │ 📁 Projects  │ │ ✓ Tasks      │ │ ⭐ Total XP  │       ║
║  │       4      │ │      23      │ │    2,450     │       ║
║  │ in progress  │ │ this month   │ │  Level 5     │       ║
║  └──────────────┘ └──────────────┘ └──────────────┘       ║
║                                                            ║
║  ┌────────────────────────────┐  ┌──────────────────┐    ║
║  │  📌 Today's Focus          │  │ 📈 Your Progress │    ║
║  │                            │  │                  │    ║
║  │  Cut wood pieces for       │  │ Level 5          │    ║
║  │  shelves                   │  │ 2,450 XP         │    ║
║  │                            │  │ [===82%===]      │    ║
║  │  Workshop Shelving System  │  │                  │    ║
║  │                            │  │ Active Tasks: 2  │    ║
║  │ [Start Task] [View Details]│  │ Completed: 23    │    ║
║  └────────────────────────────┘  │ Rate: 92%        │    ║
║                                  └──────────────────┘    ║
║                                                            ║
║  Active Projects                                           ║
║                                                            ║
║  ┌────────────────────────┐  ┌────────────────────────┐  ║
║  │ Smart Home Automation  │  │ Workshop Shelving      │  ║
║  │ Homelab & Technology   │  │ Carpentry & DIY        │  ║
║  │ [Build MQTT system]    │  │ [Custom shelving]      │  ║
║  │ 65% Progress           │  │ 40% Progress           │  ║
║  │ 8/12 tasks             │  │ 3/8 tasks              │  ║
║  │ [View] [Add Task]      │  │ [View] [Add Task]      │  ║
║  └────────────────────────┘  └────────────────────────┘  ║
║                                                            ║
║  ┌────────────────────────┐  ┌────────────────────────┐  ║
║  │ 3D Printer Enclosure   │  │ Personal Portfolio     │  ║
║  │ 3D Printing & Modeling │  │ Technology & Dev       │  ║
║  │ [Sound dampening]      │  │ [Modern portfolio]     │  ║
║  │ 85% Progress           │  │ 20% Progress           │  ║
║  │ 9/10 tasks             │  │ 3/15 tasks             │  ║
║  │ [View] [Add Task]      │  │ [View] [Add Task]      │  ║
║  └────────────────────────┘  └────────────────────────┘  ║
║                                                            ║
║  Quick Actions                                             ║
║                                                            ║
║  [+ Create New Project]    [+ Add Task]                   ║
║                                                            ║
╚════════════════════════════════════════════════════════════╝
```

---

## Projects Page

```
╔════════════════════════════════════════════════════════════╗
║  Projects                                                  ║
║  Manage and organize your projects                         ║
║                                                            ║
║  [+ Create New Project]                                    ║
║                                                            ║
║  ┌────────────────────────┐  ┌────────────────────────┐  ║
║  │ Smart Home Automation  │  │ Workshop Shelving      │  ║
║  │ Homelab & Technology   │  │ Carpentry & DIY        │  ║
║  │ Build an integrated    │  │ Design and build       │  ║
║  │ home automation...     │  │ custom shelving...     │  ║
║  │                        │  │                        │  ║
║  │ Completion: 65%        │  │ Completion: 40%        │  ║
║  │ [========__]           │  │ [====____]             │  ║
║  │ 8 of 12 tasks          │  │ 3 of 8 tasks           │  ║
║  │                        │  │                        │  ║
║  │ [View] [Edit] [Delete] │  │ [View] [Edit] [Delete] │  ║
║  └────────────────────────┘  └────────────────────────┘  ║
║                                                            ║
║  ┌────────────────────────┐  ┌────────────────────────┐  ║
║  │ 3D Printer Enclosure   │  │ Personal Portfolio     │  ║
║  │ 3D Printing & Modeling │  │ Technology & Dev       │  ║
║  │ Build a sound...       │  │ Create a modern...     │  ║
║  │                        │  │                        │  ║
║  │ Completion: 85%        │  │ Completion: 20%        │  ║
║  │ [===========_]         │  │ [===_____]             │  ║
║  │ 9 of 10 tasks          │  │ 3 of 15 tasks          │  ║
║  │                        │  │                        │  ║
║  │ [View] [Edit] [Delete] │  │ [View] [Edit] [Delete] │  ║
║  └────────────────────────┘  └────────────────────────┘  ║
║                                                            ║
╚════════════════════════════════════════════════════════════╝
```

---

## Tasks Page

```
╔════════════════════════════════════════════════════════════╗
║  Tasks                                                     ║
║  Manage your tasks and track progress                      ║
║                                                            ║
║  [+ Create New Task]                                       ║
║                                                            ║
║  Active Tasks (2)                                          ║
║                                                            ║
║  ┌────────────────────────────────────────────────────┐   ║
║  │ ☑ Cut wood pieces for shelves                      │   ║
║  │   Part of Workshop Shelving System                 │   ║
║  │   Get the wood cut and prepared according to...    │   ║
║  │   [Workshop Shelving] [HIGH] [+200 XP]             │   ║
║  │   Due: 12/5/2024                            [→]    │   ║
║  └────────────────────────────────────────────────────┘   ║
║                                                            ║
║  ┌────────────────────────────────────────────────────┐   ║
║  │ ☑ Create API endpoints                             │   ║
║  │   Part of Smart Home Automation                    │   ║
║  │   Build REST API for device control.               │   ║
║  │   [Smart Home] [MEDIUM] [+150 XP]                  │   ║
║  │   Due: 12/6/2024                            [→]    │   ║
║  └────────────────────────────────────────────────────┘   ║
║                                                            ║
║  Completed Tasks (23)                                      ║
║                                                            ║
║  ┌────────────────────────────────────────────────────┐   ║
║  │ ☑ Configure MQTT broker           [✓ Completed]   │   ║
║  │   Part of Smart Home Automation                    │   ║
║  └────────────────────────────────────────────────────┘   ║
║                                                            ║
║  ┌────────────────────────────────────────────────────┐   ║
║  │ ☑ Design shelving layout           [✓ Completed]  │   ║
║  │   Part of Workshop Shelving                        │   ║
║  └────────────────────────────────────────────────────┘   ║
║                                                            ║
╚════════════════════════════════════════════════════════════╝
```

---

## Idea Vault Page

```
╔════════════════════════════════════════════════════════════╗
║  Idea Vault                                                ║
║  Capture and organize ideas for future projects            ║
║                                                            ║
║  [+ Add New Idea]                                          ║
║                                                            ║
║  ┌────────────────────────┐  ┌────────────────────────┐  ║
║  │ Smart lighting control │  │ Garden watering        │  ║
║  │ Homelab & Technology   │  │ IoT & Garden Tech      │  ║
║  │                        │  │                        │  ║
║  │ Voice-controlled       │  │ Automated plant        │  ║
║  │ lighting with Alexa    │  │ watering system with   │  ║
║  │ integration.           │  │ moisture sensors.      │  ║
║  │                        │  │                        │  ║
║  │ Captured 11/20/2024    │  │ Captured 11/18/2024    │  ║
║  │                        │  │                        │  ║
║  │ [View]                 │  │ [View]                 │  ║
║  │ [Convert to Project]   │  │ [Convert to Project]   │  ║
║  │ [Delete]               │  │ [Delete]               │  ║
║  └────────────────────────┘  └────────────────────────┘  ║
║                                                            ║
║  ┌────────────────────────┐                               ║
║  │ CNC router project     │                               ║
║  │ Carpentry & DIY        │                               ║
║  │                        │                               ║
║  │ Build a DIY CNC        │                               ║
║  │ router for woodworking.│                               ║
║  │                        │                               ║
║  │ Captured 11/15/2024    │                               ║
║  │                        │                               ║
║  │ [View]                 │                               ║
║  │ [Convert to Project]   │                               ║
║  │ [Delete]               │                               ║
║  └────────────────────────┘                               ║
║                                                            ║
╚════════════════════════════════════════════════════════════╝
```

---

## Achievements Page

```
╔════════════════════════════════════════════════════════════╗
║  Achievements                                              ║
║  Your progress and unlocked achievements                   ║
║                                                            ║
║  ┌──────────────────────────────────────────────────┐    ║
║  │                      ⭐                           │    ║
║  │               Level 5                            │    ║
║  │            Master Crafter                        │    ║
║  │                                                  │    ║
║  │  Experience Progress                             │    ║
║  │  2,450 / 3,000 XP                                │    ║
║  │  [===================_]                          │    ║
║  │  550 XP until next level                         │    ║
║  └──────────────────────────────────────────────────┘    ║
║                                                            ║
║  Unlocked Achievements (4)                                 ║
║                                                            ║
║  ┌────────────────────────┐  ┌────────────────────────┐  ║
║  │ 🎯 First Steps        │  │ 🚀 Project Pioneer    │  ║
║  │                        │  │                        │  ║
║  │ Complete your first    │  │ Create your first      │  ║
║  │ task.                  │  │ project.               │  ║
║  │                        │  │                        │  ║
║  │ +50 XP                 │  │ +100 XP                │  ║
║  │ Unlocked 10/15/2024    │  │ Unlocked 10/15/2024    │  ║
║  └────────────────────────┘  └────────────────────────┘  ║
║                                                            ║
║  ┌────────────────────────┐  ┌────────────────────────┐  ║
║  │ ✅ Task Master         │  │ ⭐ Level 5 Crafter    │  ║
║  │                        │  │                        │  ║
║  │ Complete 10 tasks.     │  │ Reach level 5.         │  ║
║  │                        │  │                        │  ║
║  │ +200 XP                │  │ +300 XP                │  ║
║  │ Unlocked 11/5/2024     │  │ Unlocked 12/1/2024     │  ║
║  └────────────────────────┘  └────────────────────────┘  ║
║                                                            ║
║  Coming Soon                                               ║
║                                                            ║
║  ┌──────────────────────────────────────────────────┐    ║
║  │                      🔒                           │    ║
║  │                                                  │    ║
║  │  Complete more tasks and projects to unlock     │    ║
║  │  additional achievements!                        │    ║
║  └──────────────────────────────────────────────────┘    ║
║                                                            ║
╚════════════════════════════════════════════════════════════╝
```

---

## Mobile Layout (< 768px)

```
┌─────────────────────────┐
│ [☰]                    │  ← Hamburger menu
├─────────────────────────┤
│                         │
│  DASHBOARD CONTENT      │
│  (Full width)           │
│                         │
│  ┌─────────────────┐   │
│  │ 📁 Projects  4  │   │
│  └─────────────────┘   │
│                         │
│  ┌─────────────────┐   │
│  │ ✓ Tasks     23  │   │
│  └─────────────────┘   │
│                         │
│  ┌─────────────────┐   │
│  │ ⭐ Total XP    │   │
│  │   2,450        │   │
│  └─────────────────┘   │
│                         │
└─────────────────────────┘
```

**Click ☰ to open sidebar**

---

## Color Palette Reference

```
Background:     #0C0C0C  (Deep black)
Surface:        #161616  (Dark gray)
Text Primary:   #E8E8E8  (Light gray)
Text Secondary: #A8A8A8  (Medium gray)
Accent Default: #4A90E2  (Blue)
Accent Hover:   #6FB1F5  (Light blue)
Borders:        #2A2A2A  (Subtle dark)
```

---

## Component Hierarchy

```
App
├── Sidebar
│   ├── Navigation Links
│   └── Level/XP Display
└── Routes
    ├── Dashboard
    │   ├── Stats Cards (StatsSummary)
    │   ├── Today's Focus (Card + Button)
    │   ├── Progress Card
    │   └── Projects Grid (Card)
    ├── Projects
    │   └── Project Cards (Card + Button)
    ├── Tasks
    │   ├── Active Tasks (Card + Button)
    │   └── Completed Tasks (Card)
    ├── IdeaVault
    │   └── Idea Cards (Card + Button)
    └── Achievements
        ├── Level Display (Card)
        └── Achievement Cards (Card)
```

---

## Responsive Breakpoints

| Screen Size | Layout | Sidebar |
|------------|--------|---------|
| < 640px | 1 column | Hamburger menu |
| 640-1024px | 2 column | Hamburger menu |
| > 1024px | Multi-column | Fixed sidebar |

---

**All layouts built with Tailwind CSS — No manual CSS needed!** 🎨
