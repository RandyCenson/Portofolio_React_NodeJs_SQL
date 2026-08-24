import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import ErrorBoundary from './components/ErrorBoundary.jsx'

window.addEventListener("error",(event)=>{
  console.error("global error: ", event.error);
});
window.addEventListener("unhandledrejection", (event)=>{
  console.error("unhandled promise rejection: ", event.reason);
  });

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ErrorBoundary>
      <App />
    </ErrorBoundary>
    
  </StrictMode>,
)
