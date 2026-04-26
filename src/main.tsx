import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.scss'
import App from './App.tsx'

const storedTheme = localStorage.getItem("app.theme");
const prefersDarkTheme = window.matchMedia("(prefers-color-scheme: dark)").matches;
const initialTheme = storedTheme === "light" || storedTheme === "dark"
  ? storedTheme
  : prefersDarkTheme
    ? "dark"
    : "light";

document.documentElement.dataset.theme = initialTheme;

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
