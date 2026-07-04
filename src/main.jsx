import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter,Route,Routes, } from 'react-router-dom';
// import './index.css'
import Form from "./assets/Form";
import App from './App.jsx'
import Home from './assets/Home.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
   <BrowserRouter>
   <Routes>
    <Route path='/' element={<App/>} />
    <Route path="/Form" element={<Form/>} />

   </Routes>
   </BrowserRouter>
   
  </StrictMode>,
  // <Home/>

)
