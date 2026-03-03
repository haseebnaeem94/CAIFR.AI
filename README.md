# BizNex AI - Restaurant Voice Automation

BizNex AI is an all-in-one platform for restaurants, featuring AI voice agents that handle your phone lines so you never miss a customer. Our AI can naturally converse with callers to take orders, handle table reservations, and answer general questions about the menu or opening hours.

## Features

- **Automated Phone Handling**: No more missed calls during dinner rushes. 
- **Real-time Voice AI**: Powered by Vapi, our voice agents converse naturally with extremely low latency.
- **Reservations & Orders**: The AI is programmed to collect party size, date, time for reservations, and accurately jot down menu items for orders.
- **Premium Dashboard**: A beautiful, modern interface for restaurant owners to manage their automation.

## Project Technologies

This project is built with a modern web stack:

- **Frontend Framework**: React with Vite
- **Styling**: Tailwind CSS & Vanilla CSS (for custom glassmorphism and glow effects)
- **UI Components**: shadcn-ui & Radix UI
- **Animations**: framer-motion
- **Voice Agent SDK**: `@vapi-ai/web`

## Getting Started Locally

If you want to run this application locally on your machine, follow these steps:

### Prerequisites
- Node.js & npm installed

### Installation & Setup
1. Clone the repository:
   ```sh
   git clone https://github.com/danyalmudassar/bizvapi-connect.git
   ```
2. Navigate to the project directory:
   ```sh
   cd bizvapi-connect
   ```
3. Install dependencies:
   ```sh
   npm install
   ```
4. Start the development server:
   ```sh
   npm run dev
   ```

## Deployment

This application is configured for deployment on Vercel.

**Live Site URL:** [https://biznex-ai.vercel.app](https://biznex-ai.vercel.app)

To push updates:
- Simply commit and push your changes to the `main` branch.
- Vercel's CI/CD pipeline will automatically build and deploy the application.

## Testing the Voice Agent

To test the Voice Agent:
1. Navigate to `/talk-to-ai` on the live site or your local environment.
2. Click "Start Call". 
3. *Note: You must allow microphone permissions in your browser when prompted.*
4. Speak naturally to the AI assistant to test its restaurant persona.
