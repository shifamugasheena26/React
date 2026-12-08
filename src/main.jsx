// import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { FeedbackProvider } from './context/FeedbackContext.jsx'

createRoot(document.getElementById('root')).render(
  // <StrictMode>
  //   <App />
  // </StrictMode>,

  //<App/>
   
  //provider kulla irukurathu tha childre atha app
  <FeedbackProvider>
      <App />
  </FeedbackProvider>
  
)
