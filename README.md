# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

* [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
* [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev \& build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and Oxlint's TypeScript related rules in your project.

The project folder structure in the workspace is as follows:







portfolio/

├── public/

│   ├── resume/

│   │   └── Abinesh\_S\_Resume.pdf  # Minimal valid placeholder resume

│   └── favicon.svg

├── src/

│   ├── components/           # Modular JSX sections

│   │   ├── About.jsx         # Academic bio \& education card

│   │   ├── Achievements.jsx  # SYPOS Hackathon trophiess

│   │   ├── Certifications.jsx # IBM \& Claude cards

│   │   ├── CodingProfiles.jsx # Platform cards (GitHub, LeetCode, etc.)

│   │   ├── Contact.jsx       # Client contact form \& details

│   │   ├── CustomCursor.jsx  # Smooth follow cursor trailer

│   │   ├── Footer.jsx        # Tagline, copyright, and socials

│   │   ├── Hero.jsx          # Greetings, typing text, and code visualizer

│   │   ├── Loader.jsx        # 1-second load visualizer

│   │   └── Navbar.jsx        # Glassmorphic header \& hamburger drawer

│   ├── data/

│   │   └── portfolioData.js  # Decoupled student data structure

│   ├── App.css               # Empty CSS wrapper override

│   ├── App.jsx               # Page entry coordinator

│   ├── index.css             # Unified CSS Design System

│   └── main.jsx              # React mounting root

├── index.html                # Document container with SEO \& OG tags

├── package.json

└── vite.config.js

2\. Required React \& CSS Files

All necessary code files have been written directly to your workspace:



Student Data: 

portfolioData.js

Unified Styling: 

index.css

App Shell: 

App.jsx

Navbar (Sticky/Glassmorphic/Active Section): 

Navbar.jsx

Hero (Typewriter/Mock Editor): 

Hero.jsx

About (Intro \& Education): 

About.jsx

Skills (Level Badges/Category Grid): 

Skills.jsx

Experience (Alternating Slide Timeline): 

Experience.jsx

Projects (Illustrated Headers/GitHub integration): 

Projects.jsx

Certifications (Award badges): 

Certifications.jsx

Achievements (SYPOS Hackathon card): 

Achievements.jsx

Profiles (Leetcode/Kattis/LinkedIn/GitHub): 

CodingProfiles.jsx

Contact \& Form: 

Contact.jsx

3\. Execution Commands

Installation

Installs default React packages, framer-motion (animations), and react-icons (icons):



bash





npm install

npm install framer-motion react-icons

Running Development Server

Starts the hot-reloading development preview at http://localhost:5173:



bash





npm run dev

Production Compilation

Compiles, optimizes, and minifies resources into the dist/ production folder:



bash





npm run build

4\. Vercel Deployment Instructions

Method A: Vercel CLI (Fast Terminal Setup)

Install Vercel globally:

bash





npm install -g vercel

Log in to your Vercel account:

bash





vercel login

Run the setup deployment from the project root:

bash





vercel

Accept the default configuration. Vite will be auto-detected.

Deploy to production:

bash





vercel --prod

Method B: Vercel Dashboard (GitHub Linked)

Commit the workspace and push it to a new GitHub repository.

Visit the Vercel Dashboard and select Add New > Project.

Import your GitHub repository.

Click Deploy (Vercel automatically detects Vite and builds the project using npm run build and output directory dist).

