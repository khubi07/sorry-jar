# Apology Jar 🫙

A cross-platform React Native application that transforms apology tracking into an interactive and gamified experience.

Apology Jar allows users to create customizable apology jars, add apology chits with timestamps, track jar progression visually, and share jar progress through native device sharing.

---

# Features

* Interactive onboarding experience
* Multi-screen navigation using Expo Router
* Customizable apology milestone conditions
* Animated chit submission flow
* Dynamic jar fill progression system
* Chit history tracking with timestamps
* Persistent local storage using AsyncStorage
* Native device sharing support
* Responsive mobile-first UI
* Cross-platform support (iOS, Android, Web)

---

# Tech Stack

## Frontend
- React Native
- Expo
- TypeScript

## Navigation
- Expo Router

## Animations
- React Native Reanimated

## State & Persistence
- React Hooks (useState, useEffect)
- AsyncStorage

## Platform Support
- iOS
- Android
- Web
---

# Application Flow

```text
Intro Screen
   ↓
Create Jar
   ↓
Jar Dashboard
   ↓
Create Chit
   ↓
Animated Jar Update
   ↓
Chit History + Progress Tracking
```

---

# Core Functionalities

## Jar System

Users can create and customize apology jars with milestone-based rewards.

Example:

* 10 apologies → Movie
* 20 apologies → Dinner
* 30 apologies → Shopping

## Chit Management

Each apology chit stores:

* apology reason
* timestamp
* jar progression state

## Persistent Storage

Application state is stored locally using AsyncStorage to preserve jar data across sessions.

## Sharing Support

Users can share current jar progress using the native device share sheet.

---

# Installation

## Clone Repository

```bash
git clone <your-repository-link>
cd sorry-jar
```

## Install Dependencies

```bash
npm install
```

## Start Development Server

```bash
npx expo start
```

## Run Web Version

```bash
npx expo start --web
```

---

# Future Improvements

* Real-time shared jars
* Push notification system
* AI-powered apology pattern analysis
* User authentication
* Cloud synchronization
* Advanced animations and micro-interactions

---

# Project Goal

This project was built as a creative frontend-focused mobile application to explore:

* mobile UI/UX design
* React Native architecture
* state management
* animations
* interactive product design
* local persistence systems

---

# License

This project is intended for educational and portfolio purposes.

# Screenshots

## Intro Screen

![Intro](assets/screenshots/intro.png)

## create Jar Screen

![create-Jar](assets/screenshots/createJar.png)

## Apology jar Screen

![Apology](assets/screenshots/jar.png)

## chit Screen

![chit](assets/screenshots/chit.png)