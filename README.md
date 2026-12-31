# VirtualEnvi — Interactive Experience Platform

A mobile-first, responsive web application engineered with React.js, modern CSS3, and fluid declarative animations powered by Framer Motion.

[![CI](https://github.com/dimrishashank/virtualenvi/actions/workflows/ci.yml/badge.svg)](https://github.com/dimrishashank/virtualenvi/actions/workflows/ci.yml)
[![Live Demo](https://img.shields.io/badge/Demo-virtualenvi.netlify.app-blue?style=flat&logo=netlify)](https://virtualenvi.netlify.app)
[![React](https://img.shields.io/badge/React-18.x-61DAFB?style=flat&logo=react&logoColor=black)](https://reactjs.org/)
[![Framer Motion](https://img.shields.io/badge/Motion-Framer_Motion-black?style=flat&logo=framer)](https://www.framer.com/motion/)
[![Deployment](https://img.shields.io/badge/Hosting-Netlify-00C7B7?style=flat&logo=netlify&logoColor=white)](https://www.netlify.com/)

---

<!-- measurement-notes-v2 -->
> **[Measure layout work across two builds](docs/layout-comparison.md)**
> Component tests and bundle sizes describe build quality. The layout comparison measures browser work during a chosen interaction.
<!-- /measurement-notes-v2 -->

## 🌐 Live Application

Explore the deployed platform: **[virtualenvi.netlify.app](https://virtualenvi.netlify.app)**

---

## ✨ Features & Architecture

<p align="center">
  <img src="assets/graphics/virtualenvi-architecture.svg" alt="VirtualEnvi Frontend Component and Motion Architecture" width="100%"/>
</p>

- **Mobile-First Responsive Layout:** Custom media queries and flexible grid layouts tailored for optimal viewports across phones, tablets, and desktop displays.
- **Declarative Animation Pipelines:** Utilizes Framer Motion components (`motion.div`, variants, and gesture controls) for high-performance physics-based micro-interactions.
- **Component-Driven Composition:** Structured UI components separating layout containers, dynamic modal dialogs, and reusable presentation blocks.
- **Automated Deployment:** Configured with `netlify.toml` for continuous deployment and single-page application (SPA) client-side routing redirects.

---

## 🛠️ Tech Stack

- **Core Framework:** React.js (Create React App baseline)
- **Animation Engine:** Framer Motion
- **Styling:** CSS3, Modular CSS transitions, Flexbox & Grid
- **Build & Package Management:** npm
- **Hosting & CI/CD:** Netlify

---

## 🚀 Getting Started

### Prerequisites

- Node.js (v16.x or higher recommended)
- npm or yarn

### Installation & Local Setup

1. **Clone the repository:**
   ```bash
   git clone https://github.com/dimrishashank/virtualenvi.git
   cd virtualenvi
   ```

2. **Configure environment variables:**
   ```bash
   cp .env.example .env
   ```

3. **Install dependencies:**
   ```bash
   npm install
   ```

4. **Run the development server:**
   ```bash
   npm start
   ```

The application will be accessible at `http://localhost:3000`.

### Building for Production

To create an optimized production build:

```bash
npm run build
```

The output bundle is generated inside the `build/` directory, pre-configured for static host distribution.

---

### Production Bundle (Measured via GitHub Actions CI, Run [`52976645367`](https://github.com/dimrishashank/virtualenvi/actions/runs/52976645367))

- **Tests:** `5/5` passing React Testing Library checks (`Header`, `HeroSection`, `Footer`, `ContactForm`, and `App` theme persistence)
- **`main.7518b629.js`:** `124.01 kB` gzipped (`372K` raw)
- **`main.061e11d7.css`:** `10.69 kB` gzipped (`55K` raw)
- **`453.1cfa87f4.chunk.js`:** `1.76 kB` gzipped (`4.4K` raw)

---

## 👥 Team Collaboration & Git Attribution

This repository hosts a **collaborative internship web platform** built for Mayatopia Technologies (`virtualenvi.netlify.app`). In full transparency regarding Git commit history:
- Primary Git commit history in this mirrored repository was pushed via collaborator **Sahil Narang (`Sahil390`)** (`37` commits) and **`missn-dot`** (`1` commit).
- Repository cleanup, architecture documentation, environment hygiene (`.env.example`, `.idea/` removal), React Testing Library suite (`src/App.test.js`), GitHub Actions CI (`.github/workflows/ci.yml`), and deployment verification were completed by **Shashank Dimri (`dimrishashank`)**.
- Original commit authorship is intentionally preserved unchanged.

---

## 📄 License

This project is licensed under the MIT License.
