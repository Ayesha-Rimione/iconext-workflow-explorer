# ICONEXT Workflow Explorer

An interactive visual showcase of ICONEXT's enterprise software ecosystem, featuring animated workflows, product capabilities, and intuitive process visualization.

## Overview

ICONEXT Workflow Explorer is an interactive platform designed to demonstrate how eight enterprise software systems operate through visual workflows and animated feature illustrations.

Instead of presenting product information through static descriptions, the platform transforms business processes into interactive visual experiences, allowing visitors to explore each system, understand its workflow, and discover its key capabilities.
##Live Link: 
#https://iconext-workflow-explorer.vercel.app/
## Products & Systems

The platform showcases eight ICONEXT software solutions:

| Product | Description |
|---|---|
| EZDocument | Document Management System |
| EZBooking | Car Booking System |
| EZApprove | Workflow Management System |
| EZHR | Employee Information & Leave Management System |
| EZStock | Stock Management System |
| EZ e-Tax | E-Tax Invoice & E-Receipt System |
| EZLearning | E-Learning System |
| EZAttendance | Smart Attendance System |

## Key Features

- **Interactive Workflow Visualization:** Explore 8 enterprise workflows with 38 documented process steps.
- **Animated Process Demonstrations:** Visual representations of individual workflow stages and transitions.
- **Key Features Showcase:** Explore 47 product capabilities through concise descriptions and animated illustrations.
- **Workflow Controls:** Play, pause, replay, and navigate between individual process steps.
- **Step-by-Step Exploration:** View detailed descriptions, responsible actors, and visual process explanations.
- **Dark & Light Themes:** Switch between two carefully designed visual themes.
- **Interactive Background:** Cursor-responsive Ripple Grid animation on the homepage.
- **Responsive Interface:** Designed for desktop, tablet, and mobile screens.
- **Official Branding:** Incorporates ICONEXT's company identity and visual language.

## Technology & Tools

The project uses a modern frontend development approach, including:

- React
- TypeScript
- Tailwind CSS
- Motion-based animations
- React Bits (Ripple Grid)
- shadcn/ui
- Git & GitHub

*The final technology list should reflect the actual dependencies and components installed in the repository.*

## Project Structure

The application is organized around reusable UI components and structured product data.

Conceptual structure:

```text
iconext-workflow-explorer/
├── public/
│   └── assets/
│       └── iconext-logo.webp
├── src/
│   ├── components/
│   │   ├── workflow/
│   │   ├── features/
│   │   ├── navigation/
│   │   └── theme/
│   ├── data/
│   │   ├── products/
│   │   └── workflows/
│   ├── pages/
│   ├── hooks/
│   ├── styles/
│   └── App.tsx
├── package.json
└── README.md
```

*Illustrative structure; actual directories may differ.*

## Getting Started

### Prerequisites

- Node.js
- npm
- Git

### Installation

Clone the repository:

```bash
git clone https://github.com/YOUR_USERNAME/iconext-workflow-explorer.git
```

Navigate to the project:

```bash
cd iconext-workflow-explorer
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the local URL provided by the development server.

## Project Scope

This project is a visual workflow demonstration and product exploration platform.

It does not currently connect to ICONEXT's internal databases, production applications, or business APIs. Workflow interactions and feature demonstrations are intended for visualization purposes rather than live business transactions.

## Design Principles

- Visual clarity over information overload.
- Interactive storytelling instead of static documentation.
- Consistent product identity and visual hierarchy.
- Reusable and maintainable frontend architecture.
- Accessible and responsive user experiences.

## Acknowledgment

Developed as part of an internship project at **ICONEXT CO., LTD.**

Official Website: https://www.iconext.co.th

---

**ICONEXT Workflow Explorer**  
*Making enterprise workflows easier to understand, explore, and visualize.*
