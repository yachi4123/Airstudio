import Navbar from "../components/navbar"
import Hero from "../components/hero"
import { useNavigate } from 'react-router-dom'

export default function Home() {
  const navigate = useNavigate();
  const handlelogin=()=>{
    navigate('/login');
  }
  return (
    <div>
      <Navbar />
      <Hero />
      <button onClick={handlelogin} className="border border-black bg-purple-600">
        Login
      </button>
    </div>
  )
}