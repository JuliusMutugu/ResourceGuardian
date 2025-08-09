# Resource Guardian - Copilot Instructions

<!-- Use this file to provide workspace-specific custom instructions to Copilot. For more details, visit https://code.visualstudio.com/docs/copilot/copilot-customization#_use-a-githubcopilotinstructionsmd-file -->

## Project Overview
Resource Guardian is a comprehensive personal resource management mobile application built with React Native and TypeScript. The app is designed to help users in Kenya manage their financial resources, control digital behavior, and achieve personal development goals.

## Core Modules & Features

### 1. Behavior Control System
- **Content Blocking**: Complete porn content blocking across all browsers, social media, and incognito tabs using image recognition
- **Social Media Time Limits**: Default 30min, max 1 hour, user adjustable with warnings
- **Smart Overlay System**: Monitors and controls app usage in real-time
- **Cross-platform Detection**: Works with Chrome, Firefox, Instagram, TikTok, Twitter, etc.

### 2. Financial Management
- **M-Pesa Integration**: Automatic SMS reading and transaction tracking
- **Spending Categorization**: Intelligent categorization (food, transport, entertainment, etc.)
- **Virtual Savings Wallet**: Time-locked savings with 12-hour delay unlock for safety
- **Spending Limits**: Per-category spending controls and alerts

### 3. Motivational & Learning System
- **Daily Inspiration**: Biblical quotes and philosophical wisdom
- **Performance Tracking**: Hour-by-hour dedication tracking
- **Financial Education**: Online learning content for Kenyan financial opportunities
- **Goal Achievement**: Consistency tracking and alerts

### 4. Technical Architecture
- **Offline-First Design**: Most features work without internet
- **React Native**: Cross-platform mobile development
- **TypeScript**: Type-safe development
- **Kenya-Focused**: M-Pesa integration, local financial context

## Development Guidelines

### Code Style
- Use TypeScript for all components and services
- Follow React Native best practices
- Implement modern, intuitive UI/UX design
- Ensure responsive design for various screen sizes
- Use meaningful component and variable names

### Security & Privacy
- Implement secure storage for sensitive data
- Ensure M-Pesa transaction data is encrypted
- Follow privacy best practices for behavior tracking
- Implement secure authentication systems

### Performance
- Optimize for offline-first operation
- Minimize battery usage for background monitoring
- Efficient data synchronization when online
- Fast app startup and smooth navigation

### Kenyan Context
- Integrate with M-Pesa SMS format and patterns
- Consider local financial instruments (NSE, SACCOs, etc.)
- Respect local cultural values in motivational content
- Support Swahili language where appropriate

## File Structure Guidelines
- `/src/components/` - Reusable UI components
- `/src/screens/` - Screen components
- `/src/services/` - Business logic and API services
- `/src/utils/` - Utility functions
- `/src/types/` - TypeScript type definitions
- `/src/hooks/` - Custom React hooks
- `/src/storage/` - Local storage and database logic
- `/src/constants/` - App constants and configuration

## Key Principles
1. **User Empowerment**: Help users build better habits, not feel controlled
2. **Privacy First**: User data stays on device unless explicitly shared
3. **Gentle Guidance**: Encourage rather than restrict harshly
4. **Cultural Sensitivity**: Respect Kenyan values and financial practices
5. **Sustainable Growth**: Focus on long-term behavior change

When generating code, prioritize:
- Clean, maintainable code structure
- Comprehensive error handling
- User-friendly interfaces
- Performance optimization
- Security best practices
- Accessibility features
