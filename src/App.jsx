import { useState } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'

import Land from './pages/Landing'
import Explore from "./pages/Explore"
import ResourceDetails from './pages/ResourceDetails';
import Signup from "./pages/SignUp";
import Login from "./pages/LogIn";
import Account from './pages/Account'
import SavedResources from "./pages/SavedResources";
import ProtectedRoute from './components/ProtectedRoutes'
import Submit from './pages/SubmitResources'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Land />} />
        <Route path="/explore" element={<Explore />} />
        <Route path="/resource/:id" element={<ResourceDetails />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />
        <Route path="/account" element={<Account />} />
        <Route path='/submit' element={<Submit />} />
        <Route path="/saved-resources" element={ <ProtectedRoute> <SavedResources /></ProtectedRoute>}/>
      </Routes>
    </BrowserRouter>
  )
}

export default App
