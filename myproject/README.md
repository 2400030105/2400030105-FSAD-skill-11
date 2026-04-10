# React API Integration - College Assignment

Beginner-friendly React project demonstrating three types of data fetching with navigation.

## Project Goal
This app demonstrates:
1. Fetching data from a local JSON file.
2. Fetching data from a public API using Axios.
3. Fetching data from a fake REST API using Fetch API.
4. Navigating pages with React Router.

## Tech Stack
- React (Functional Components)
- React Hooks (`useState`, `useEffect`, `useMemo`)
- Fetch API
- Axios
- React Router DOM
- Basic CSS (responsive)

## Folder Structure
```text
myproject/
  public/
    users.json
  src/
    components/
      Dashboard.jsx
      LocalUserList.jsx
      UsersAPI.jsx
      FakePostList.jsx
    App.jsx
    App.css
    index.css
    main.jsx
```

## Features Implemented

### Part A - Local JSON Fetch
- File: `public/users.json`
- Component: `LocalUserList.jsx`
- Uses `fetch('/users.json')`
- Shows Name, Email, Phone, Address
- Includes loading and error states

### Part B - Axios Public API
- API: `https://jsonplaceholder.typicode.com/users`
- Component: `UsersAPI.jsx`
- Uses Axios for fetching
- Shows Name, Email, Phone
- Includes loading and error states

### Part C - Fake API with Fetch
- API: `https://dummyjson.com/posts`
- Component: `FakePostList.jsx`
- Uses Fetch API
- Shows Title, Body, User ID
- Includes Refresh button
- Includes User ID filter dropdown
- Includes loading and error states

### Part D - Dashboard Navigation
- Component: `Dashboard.jsx`
- Navigation routes:
  - `/` Dashboard
  - `/local-users`
  - `/users-api`
  - `/fake-posts`
- Routing handled in `App.jsx` with React Router

### Part E - Styling
- Responsive layout
- Header/Navbar + Footer
- Cards and table UI
- Reusable CSS utility classes

## Installation and Run

### 1. Install dependencies
```bash
npm install
npm install axios react-router-dom
```

### 2. Start development server
```bash
npm run dev
```

### 3. Build for production
```bash
npm run build
```

## Assignment Notes
- Code is intentionally simple and readable for beginners.
- Each API call has loading and error handling.
- Project is ready to push to GitHub.
