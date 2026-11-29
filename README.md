# TripCraft

**An all-in-one travel planner for organizing trips, flights, lodging, and itineraries in one place.**

[**Live Demo**](https://trip-planner-b5zi.onrender.com) · [Repository](https://github.com/natale565/Trip-Planner)

![Node.js](https://img.shields.io/badge/Node.js-339933?logo=node.js&logoColor=white)
![Express](https://img.shields.io/badge/Express-000000?logo=express&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1?logo=postgresql&logoColor=white)
![Sequelize](https://img.shields.io/badge/Sequelize-52B0E7?logo=sequelize&logoColor=white)
![EJS](https://img.shields.io/badge/EJS-B4CA65?logo=ejs&logoColor=black)
![Bootstrap](https://img.shields.io/badge/Bootstrap-7952B3?logo=bootstrap&logoColor=white)

---

## Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Getting Started](#getting-started)
- [Deployment](#deployment)
- [Usage](#usage)
- [Screenshots](#screenshots)
- [Team](#team)

---

## Overview

TripCraft is a full-stack trip planning application that helps travelers keep every detail of a trip organized and shared with the people going with them. Users create an account, set up upcoming trips, and manage flights, lodging, itineraries, and fellow travelers from a single dashboard.

## Features

- **Secure accounts:** sign-up and login with bcrypt password hashing and session-based authentication
- **Trip management:** create, view, and delete trips, with upcoming and past trips kept separate
- **Flight details:** store flight information for each trip
- **Lodging details:** keep track of where you're staying
- **Itineraries:** plan activities and events for each day of the trip
- **Guests:** add the other travelers taking part in the plans
- **Editable plans:** update upcoming events when plans change

## Tech Stack

| Layer      | Technologies                                           |
| ---------- | ------------------------------------------------------ |
| Front end  | EJS, JavaScript, Bootstrap, jQuery                     |
| Back end   | Node.js, Express, express-session                      |
| Database   | PostgreSQL, Sequelize ORM, connect-session-sequelize   |
| Security   | bcrypt                                                 |
| Deployment | Vercel                                                 |

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or later)
- [PostgreSQL](https://www.postgresql.org/)

### Installation

1. **Clone the repository**

   ```bash
   git clone https://github.com/natale565/Trip-Planner.git
   cd Trip-Planner
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Configure environment variables.** Create a `.env` file in the project root:

   ```env
   DB_NAME=tripPlanner_db
   DB_USER=your_postgres_username
   DB_PASSWORD=your_postgres_password
   SESSION_SECRET=your_session_secret
   ```

4. **Create the database**

   ```bash
   psql -U your_postgres_username -f db/schema.sql
   ```

5. **Seed sample data (optional)**

   ```bash
   npm run seed
   ```

6. **Start the server**

   ```bash
   npm start
   ```

   The app runs at `http://localhost:3001`. Use `npm run watch` to restart automatically during development.

## Deployment

TripCraft deploys to [Vercel](https://vercel.com) with zero configuration. Vercel detects the Express app in `server.js`, runs it as a serverless function, and serves `public/` from its CDN.

1. Create a hosted PostgreSQL database (for example, [Neon](https://neon.tech) from the Vercel Marketplace).
2. Import the repository at [vercel.com/new](https://vercel.com/new).
3. Add these environment variables in **Project Settings → Environment Variables**:

   | Variable         | Description                              |
   | ---------------- | ---------------------------------------- |
   | `DATABASE_URL`   | PostgreSQL connection string             |
   | `SESSION_SECRET` | Long random string used to sign sessions |

4. Deploy. Tables are created automatically on the first request.
5. To load sample data, run `DATABASE_URL="<your connection string>" npm run seed` from your machine.

## Usage

1. Create an account or log in.
2. From the dashboard, click **Start a New Trip** and enter the destination, dates, and times.
3. Open the trip to add flights, lodging, itinerary items, and guests.
4. Edit or delete details as your plans change.

## Screenshots

<p align="center">
  <img src="public/images/Screenshot%202024-09-10%20at%208.24.49%20PM.png" alt="TripCraft screenshot 1" width="800">
  <img src="public/images/Screenshot%202024-09-10%20at%208.25.09%20PM.png" alt="TripCraft screenshot 2" width="800">
  <img src="public/images/Screenshot%202024-09-10%20at%208.25.18%20PM.png" alt="TripCraft screenshot 3" width="800">
  <img src="public/images/Screenshot%202024-09-10%20at%208.25.41%20PM.png" alt="TripCraft screenshot 4" width="800">
  <img src="public/images/Screenshot%202024-09-10%20at%208.26.28%20PM.png" alt="TripCraft screenshot 5" width="800">
  <img src="public/images/Screenshot%202024-09-10%20at%208.27.41%20PM.png" alt="TripCraft screenshot 6" width="800">
  <img src="public/images/Screenshot%202024-09-10%20at%208.27.52%20PM.png" alt="TripCraft screenshot 7" width="800">
</p>

## Team

| Name  | GitHub                                                   |
| ----- | -------------------------------------------------------- |
| Chris | [@natale565](https://github.com/natale565)               |
| Scott | [@scottreynolds6294](https://github.com/scottreynolds6294) |
| Josh  | [@JMRobertson89](https://github.com/JMRobertson89)       |
| Seth  | [@Sethav123](https://github.com/Sethav123)               |

Questions or feedback? Reach out to any team member on GitHub.
