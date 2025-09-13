export default function Navbar() {
  return (
    <nav className="flex justify-between items-center px-6 py-4 shadow-md">
      <h1 className="text-2xl font-bold text-purple-600">AirStudio</h1>
      <div className="space-x-4">
        <button className="px-4 py-2 text-sm rounded-full border">Log In</button>
        <button className="px-4 py-2 text-sm rounded-full bg-purple-600 text-white">Sign Up</button>
      </div>
    </nav>
  )
}