import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import { GoogleOAuthProvider } from '@react-oauth/google';
import ContextShare from './context/ContextShare.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
   <BrowserRouter> 
  <GoogleOAuthProvider clientId='86391452641-ud4s5hdij90jgmakocppp007teo0sp35.apps.googleusercontent.com' > 


  <ContextShare> 
     <App />
     </ContextShare>

  </GoogleOAuthProvider>
   </BrowserRouter>
  </StrictMode>,
)
