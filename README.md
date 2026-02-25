# Flight Booking Frontend

A modern, responsive flight booking application built with Next.js and Tailwind CSS.

## Features

- **Flight Search**: Search for flights between cities with date and passenger selection.
- **Advanced Filtering**: Filter results by price, stops, departure time (Morning, Afternoon, Evening), and airlines.
- **Flight Details**: View flight duration, timing, and aircraft information.
- **Booking Flow**: Seamless booking process with passenger details (Name, Email, Phone, DOB, Gender, Passport).
- **Booking Confirmation**: persistent confirmation screen with booking ID and summary.
- **Responsive Design**: Fully optimized for desktop and mobile devices.
- **Dark Mode**: Built-in dark mode support.

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Styling**: Tailwind CSS
- **Language**: TypeScript
- **Icons**: Lucide React
- **State Management**: React Hooks

## Getting Started :-

1.  **Install Dependencies**
    ```bash
    npm install
    ```

2.  **Environment Setup**
    Create a `.env.local` file in the root directory:
    ```env
    NEXT_PUBLIC_API_URL=http://localhost:5000
    ```

3.  **Run Development Server**
    ```bash
    npm run dev
    ```

    Open [http://localhost:3000](http://localhost:3000) with your browser.

## Project Structure

- `app/`: Next.js App Router pages and layouts.
- `components/`: Reusable UI components.
- `lib/`: API utilities and helper functions.
- `types/`: TypeScript type definitions.
