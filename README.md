# GPay Split Clone

A modern expense management and split dashboard inspired by Google Pay, built with React, Redux Toolkit, and Material UI.

## Features

- **Authentication**: Simple login simulation.
- **Dashboard**: View total balance, expenses, and transaction history.
- **Expense Management**: Add new expenses with categories and date.
- **Split Logic**: Easily split expenses among friends.
- **Persistence**: Data is saved to local storage using Redux Persist.
- **Dark Mode**: Sleek dark interface using MUI Theming.

## Getting Started

1.  **Install Dependencies**:

    ```bash
    npm install
    ```

2.  **Run the Application**:

    ```bash
    npm run dev
    ```

3.  **Open in Browser**:
    Navigate to the URL shown in the terminal (usually `http://localhost:5173`).

## Tech Stack

- React + Vite
- Redux Toolkit + Redux Persist
- Material UI (MUI) + Icons
- React Router DOM
- Dayjs

## Project Structure

- `src/store`: Redux slices and store configuration.
- `src/pages`: Main application pages (Login, Dashboard).
- `src/components`: Reusable UI components (Modals, Lists, Protected Routes).
