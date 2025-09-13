import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Home from './pages/home'
import StudioSetup from './pages/studio'
import RecordingRoom from './pages/recording'
import Roomid from './pages/idRoom'
import CreateRoom from './pages/createRoom'
import LoginPage from './pages/login'
import JoinRoom from './pages/joinRoom'

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/studio" element={<StudioSetup />} />
        <Route path="/recording" element={<RecordingRoom />} />
        <Route path="/idRoom" element={<Roomid/>}/>
        <Route path="/createRoom" element={<CreateRoom/>}/>
        <Route path="/login" element={<LoginPage/>}/>
        <Route path="/joinRoom" element={<JoinRoom/>}/>
        {/* future routes like /studio and /recording/:id */}
      </Routes>
    </Router>
  )
}

export default App