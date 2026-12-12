import { useState } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'
// resourceDetails, SavedResources, SubmitResources, AdminDashboard
import Land from "./pages/Landing"
import Explore from "./pages/Explore"
import FindSupport from './pages/FindSupport'
import Results from './pages/Results'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Land />} />
        <Route path='/explore' element={<Explore />} />
        <Route path='/find-support' element={<FindSupport />} />
        <Route path='/results' element={<Results />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
