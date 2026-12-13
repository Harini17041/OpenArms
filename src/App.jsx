import { useState } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'

//   SubmitResources, AdminDashboard
import Land from './pages/Landing'
import Explore from "./pages/Explore"
import FindSupport from './pages/FindSupport'
import About from './pages/About'
import ResourceDetails from './pages/ResourceDetails';
import Signup from "./pages/SignUp";
import Login from "./pages/LogIn";
import Account from './pages/Account'
import SavedResources from "./pages/SavedResources";
import ProtectedRoute from './components/ProtectedRoutes'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Land />} />
        <Route path="/explore" element={<Explore />} />
        <Route path='/find-support' element={<FindSupport />} />
        <Route path='/about' element={<About />} />
        <Route path="/resource/:id" element={<ResourceDetails />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />
        <Route path="/account" element={<Account />} />
        <Route path="/saved-resources" element={ <ProtectedRoute> <SavedResources /></ProtectedRoute>}/>
      </Routes>
    </BrowserRouter>
  )
}

export default App
