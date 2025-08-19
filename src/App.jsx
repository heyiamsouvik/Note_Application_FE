import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import Signup from './pages/Signup'
import Home from './pages/Home';
import Login from './pages/Login';

import "react-toastify/dist/ReactToastify.css";




function App() {
  return (
    <div className='text-4xl'>
      
      <BrowserRouter>
        <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/register" element={<Signup />} />
        <Route path="/login" element={<Login />} />
      </Routes>
       <ToastContainer
        position="top-center"
        autoClose={1000}
        hideProgressBar
        newestOnTop
        closeOnClick
        
      />
      </BrowserRouter>
      

    </div>
  )
}

export default App
