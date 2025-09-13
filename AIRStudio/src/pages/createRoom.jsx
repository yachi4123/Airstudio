import { use, useState } from "react";
import { useLocation } from "react-router-dom";


export default function CreateRoom() {
  const [hostName, setHostName] = useState("");
  const [roomId, setRoomId] = useState("");
  const location = useLocation();

  const email = localStorage.getItem("email");
  const {roomid} = location.state || {};
  const handleCreateRoom = async() => {
    if (!hostName || !roomId) {
      alert("Please enter both name and room ID");
      return;
    }
   const response = await fetch("http://localhost:3000/create-room", {
    method: "POST",
    headers: {
    "Content-Type": "application/json",
        },
     body: JSON.stringify({
    roomId,
    email,
    }),
    })
    const data = await response.json();
    console.log(data.msg);
    return;
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <div>
            <div>
                roomid:{roomid}
            </div>
      <div className="bg-white shadow-lg rounded-2xl p-8 w-full max-w-md">
        <h2 className="text-2xl font-bold text-center mb-6">Create Room</h2>

        <div className="space-y-4">
          {/* Host Name */}
          <input
            type="text"
            placeholder="Enter your name"
            value={hostName}
            onChange={(e) => setHostName(e.target.value)}
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          {/* Room ID */}
          <input
            type="text"
            placeholder="Enter room ID"
            value={roomId}
            onChange={(e) => setRoomId(e.target.value)}
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          {/* Create Room Button */}
          <button
            onClick={handleCreateRoom}
            className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition duration-300"
          >
            Create Room
          </button>
        </div>
      </div>
      </div>
    </div>
  );
}
