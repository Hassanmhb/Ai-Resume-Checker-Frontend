import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import { ProvideContext } from './context/UserContext.jsx'
import { InterviewContext } from './interview/hook/InterviewContext.jsx'

createRoot(document.getElementById('root')).render(
    <BrowserRouter>
    <ProvideContext>
      <InterviewContext>
      <App />
      </InterviewContext>
      </ProvideContext>
    </BrowserRouter>
)
