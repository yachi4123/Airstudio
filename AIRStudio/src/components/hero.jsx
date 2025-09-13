import { useNavigate } from 'react-router-dom'
export default function Hero() {
    const navigate = useNavigate()
  return (
    <section className="min-h-[80vh] flex flex-col justify-center items-center text-center px-4">
      <h2 className="text-4xl md:text-6xl font-extrabold leading-tight mb-4">
        Studio-Quality Remote Recording
      </h2>
      <p className="text-lg text-gray-600 max-w-xl mb-6">
        Record audio & video from anywhere in the world with crystal-clear quality and no compromises.
      </p>
      <button onClick={()=>{
        navigate('/studio')
      }} className="px-6 py-3 bg-blue-600 text-white rounded-full text-lg shadow-lg hover:bg-purple-700 transition">
        Start Recording
      </button>
    </section>
  )
}