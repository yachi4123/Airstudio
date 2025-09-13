import { use, useState } from 'react';
import { v4 as uuidv4 } from "uuid";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {faCopy } from "@fortawesome/free-solid-svg-icons";
import { useNavigate } from 'react-router-dom'
export default function Roomid() {
  const [roomId, setRoomId] = useState("");
  const [room,setRoom] = useState("");
  const [userName,setuserName] = useState("");
  const navigate = useNavigate()
  const generateRoomId = () => {
  const newId = uuidv4();
    setRoomId(newId);
  };

  const CreateRoom = ()=>{
      navigate(`/recording/${room}`);
    //navigate('/recording');
  }
  const copyToClipboard = async() => {
    navigator.clipboard.writeText(roomId).then(() => {
      alert("Room ID copied!");
    });
  };
  
  return (
    <div className="flex flex-col items-center gap-4 p-6">
      <button
        onClick={generateRoomId}
        className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
      >
        GenerateRoomId
      </button>

      {roomId && (
        <div className="flex items-center gap-2 bg-gray-100 p-3 rounded">
          <span className="font-mono text-sm break-all">{roomId}</span>
          <button
            onClick={copyToClipboard}
            className="bg-green-500 text-white px-3 py-1 rounded hover:bg-green-600"
          >
            Copy
          </button>
        </div>
      )}
      <div>
        <input
        type="text"
        placeholder="Enter roomID"
        value={room}
        onChange={(e) => setRoom(e.target.value)}
        className="w-full max-w-md p-3 border rounded-lg mb-4"
        />
        <input
        type="text"
        placeholder="Enter name"
        value={userName}
        onChange={(e) => setuserName(e.target.value)}
        className="w-full max-w-md p-3 border rounded-lg mb-4"
        />
        <button onClick={CreateRoom}
        className="bg-purple-600 text-white px-6 py-3 rounded-full hover:bg-purple-700">Create room</button>
        
      </div>
    </div>
  );
}
