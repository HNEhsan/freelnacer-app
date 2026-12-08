// Import necessary modules from React and ReactDOM
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

// Import Tailwind CSS and global styles
import "./style/globals.css"

// Import the main App component
import App from './App.tsx'

// Render the App component inside a StrictMode wrapper
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
