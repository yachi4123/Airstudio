import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useLocation } from "react-router-dom";


export default function JoinRoom() {
  const [username, setUsername] = useState("");
  const [roomId, setRoomId] = useState("");
  const location = useLocation();
  const navigate = useNavigate();
  const email = localStorage.getItem("email");
  const handleJoin = async() => {
    if (!username || !roomId) {
      alert("Please enter both Username and Room ID");
      return;
    }
    const response = await fetch("http://localhost:3000/join-room", {
    method: "POST",
    headers: {
    "Content-Type": "application/json",
    },
     body: JSON.stringify({
        roomId,
        email,
        username,
    }),
    })
    const data = await response.json();
    console.log(data);
    if(data.msg==="user joined"){
        navigate('/recording',{
            state:{
                username,
                roomId,
            }
        });
        localStorage.setItem("userId",data.userId);
    }
    else{
        alert("room is full");
        return;
    }
  };
    
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="bg-white p-8 rounded-2xl shadow-md w-full max-w-md">
        <h1 className="text-2xl font-bold mb-6 text-center">Join Room</h1>

        <input
          type="text"
          placeholder="Enter your username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className="w-full px-4 py-2 mb-4 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        <input
          type="text"
          placeholder="Enter Room ID"
          value={roomId}
          onChange={(e) => setRoomId(e.target.value)}
          className="w-full px-4 py-2 mb-4 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        <button
          onClick={handleJoin}
          className="w-full bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600 transition"
        >
          Join Room
        </button>
      </div>
    </div>
  );
}
