// import React, { useEffect, useState } from "react";
// import { useRef } from "react";
// import { useParams } from "react-router-dom";
// import io from "socket.io-client";

// export default function RecordingRoom() {
//   const { roomId } = useParams();
//   const [userId, setUserId] = useState("");
//   const localVideoRef = useRef();
//   const remoteVideoRef = useRef();
//   const pcRef = useRef();
//   const socketRef = useRef();
//   const [joined, setJoined] = useState(false);
  
//   useEffect(() => {
//     const socket = io("http://localhost:3000"); // your signaling server
//     socketRef.current = socket;
//     async function init() {
//       // Get media stream
//       const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
//       localVideoRef.current.srcObject = stream;

//       // Create peer connection
//       const pc = new RTCPeerConnection({
//         iceServers: [{ urls: "stun:stun.l.google.com:19302" }]
//       });
//       pcRef.current = pc;

//       // Add local tracks
//       stream.getTracks().forEach(track => pc.addTrack(track, stream));

//       // Remote stream handler
//       pc.ontrack = (event) => {
//         remoteVideoRef.current.srcObject = event.streams[0];
//       };

//       // ICE candidate event
//       pc.onicecandidate = (event) => {
//         if (event.candidate) {
//           socket.emit("ice-candidate", { roomId, candidate: event.candidate });
//         }
//       };

//       // Join the room
//       socket.emit("join-room", roomId);

//       // First user gets "initiate-offer" signal from server
//       socket.on("initiate-offer", async () => {
//         const offer = await pc.createOffer();
//         await pc.setLocalDescription(offer);
//         socket.emit("offer", { roomId, offer });
//       });

//       // When receiving an offer (second user)
//       socket.on("offer", async ({ offer }) => {
//         await pc.setRemoteDescription(offer);
//         const answer = await pc.createAnswer();
//         await pc.setLocalDescription(answer);
//         socket.emit("answer", { roomId, answer });
//       });

//       // When receiving an answer (first user)
//       socket.on("answer", async ({ answer }) => {
//         await pc.setRemoteDescription(answer);
//       });

//       // When receiving remote ICE candidate
//       socket.on("ice-candidate", async ({ candidate }) => {
//         if (candidate) {
//           try {
//             await pc.addIceCandidate(candidate);
//           } catch (err) {
//             console.error("Error adding ICE candidate:", err);
//           }
//         }
//       });
//       // socket.on("peer-disconnected", () => {
//       //   alert("Peer has left the call");
//       //   if (remoteVideoRef.current?.srcObject) {
//       //     remoteVideoRef.current.srcObject.getTracks().forEach(track => track.stop());
//       //     remoteVideoRef.current.srcObject = null;
//       //   }
//       //   if (pcRef.current) {
//       //    pcRef.current.close();
//       //     pcRef.current = null;
//       //   }
//       // });
//   socket.on("peer-disconnected", () => {
//   if (remoteVideoRef.current?.srcObject) {
//     remoteVideoRef.current.srcObject.getTracks().forEach(track => track.stop());
//     remoteVideoRef.current.srcObject = null;
//   }
//   if (pcRef.current) {
//     pcRef.current.close();
//     pcRef.current = null;
//   }
//   socket.disconnect();
//   alert("Peer has left the call");
// });
//     }

//     init();

//     return () => {
//       // Cleanup
//       socket.disconnect();
//       if (pcRef.current) {
//         pcRef.current.close();
//         pcRef.current = null;
//       }
//       if (localVideoRef.current?.srcObject) {
//         localVideoRef.current.srcObject.getTracks().forEach(track => track.stop());
//         localVideoRef.current.srcObject = null;
//       }
//       if (remoteVideoRef.current) {
//         remoteVideoRef.current.srcObject = null;
//       }
//     };
//   }, [roomId]);

//   return (
//     <div className="flex justify-center items-center h-screen bg-gray-100 space-x-4">
//       <video ref={localVideoRef} autoPlay muted playsInline className="w-1/2 rounded shadow-lg border" />
//       <video ref={remoteVideoRef} autoPlay playsInline className="w-1/2 rounded shadow-lg border" />
//     </div>
//   );
// }

import React, { useEffect, useState, useRef } from "react";
import { useParams } from "react-router-dom";
import io from "socket.io-client";
import { useNavigate } from "react-router-dom";
import { useLocation } from "react-router-dom";
//import {Blob} from "node:buffer";
import { faHandsAmericanSignLanguageInterpreting } from "@fortawesome/free-solid-svg-icons";


export default function RecordingRoom() {
  const location = useLocation();
  const navigate = useNavigate();
  const {username,roomId} = location.state || {};
  const localVideoRef = useRef();
  const remoteVideoRef = useRef();
  const pcRef = useRef();
  const socketRef = useRef();
  const localStreamRef = useRef();
  const [peerConnected, setPeerConnected] = useState(true);
  const email = localStorage.getItem("email");
  const [num , setnum] = useState(8);
  const mediaRecorderRef = useRef(null);
  const recordedChunks = useRef([]);
  const [isRecording, setIsRecording] = useState(false); 
  const userId = localStorage.getItem("userId");

  useEffect(()=>{
    if(!username||!roomId){
      navigate('/joinRoom');
    }
  },[]);

  //// recording part

  const handleStartRecording = async () => {
    const stream = localVideoRef.current.srcObject;
    if (!stream) return;

    const recorder = new MediaRecorder(stream, { mimeType: "video/webm" });
    mediaRecorderRef.current = recorder;

    recorder.ondataavailable = (e) => {
      if (e.data.size > 0) {
        recordedChunks.current.push(e.data);
      }
    };

    recorder.onstop = async () => {
      const blob = new Blob(recordedChunks.current, { type: "video/webm" });
      recordedChunks.current = [];

      const formData = new FormData();
      formData.append("file", blob, `${userId}_${Date.now()}.webm`);
      formData.append("roomId", roomId);
      formData.append("userId", userId);

     const response =  await fetch("http://localhost:3000/uploadRecording", {
        method: "POST",
        body: formData,
      });
      const data =await response.json();
      console.log("data");
    };
    recorder.start();
    setIsRecording(true); // 👈 show stop button now
  };
  const handleStopRecording = () => {
    if (mediaRecorderRef.current) {
      mediaRecorderRef.current.stop();
      setIsRecording(false); // 👈 hide stop button again
    }
  };
  //// webrtc part
  useEffect(() => {
    const socket = io("http://localhost:3000");
    socketRef.current = socket;

    async function createPeerConnection() {
      // Close existing connection if any
      if (pcRef.current) {
        pcRef.current.close();
        pcRef.current = null;
      }

      const pc = new RTCPeerConnection({
        iceServers: [{ urls: "stun:stun.l.google.com:19302" }],
      });
      pcRef.current = pc;

      // Add local tracks
      localStreamRef.current.getTracks().forEach(track =>
        pc.addTrack(track, localStreamRef.current)
      );

      // Remote stream handler
      pc.ontrack = (event) => {
        remoteVideoRef.current.srcObject = event.streams[0];
      };

      // ICE candidates
      pc.onicecandidate = (event) => {
        if (event.candidate) {
          socket.emit("ice-candidate", { roomId, candidate: event.candidate });
        }
      };
      return pc;
    }

    async function init() {
      // Get user media once
      const stream = await navigator.mediaDevices.getUserMedia({
        video: true,
        audio: true,
      });
      localStreamRef.current = stream;
      localVideoRef.current.srcObject = stream;

      socket.emit("join-room", roomId);

      socket.on("initiate-offer", async () => {
        const pc = await createPeerConnection();
        const offer = await pc.createOffer();
        await pc.setLocalDescription(offer);
        socket.emit("offer", { roomId, offer });
      });
      socket.on("offer", async ({ offer }) => {
        const pc = await createPeerConnection();
        await pc.setRemoteDescription(offer);
        const answer = await pc.createAnswer();
        await pc.setLocalDescription(answer);
        socket.emit("answer", { roomId, answer });
      });
      socket.on("answer", async ({ answer }) => {
        if (pcRef.current) {
          await pcRef.current.setRemoteDescription(answer);
        }
      });

      socket.on("ice-candidate", async ({ candidate }) => {
        if (candidate && pcRef.current) {
          try {
            await pcRef.current.addIceCandidate(candidate);
          } catch (err) {
            console.error("Error adding ICE candidate:", err);
          }
        }
      });

      socket.on("peer-disconnected", () => {
        if (remoteVideoRef.current?.srcObject) {
          remoteVideoRef.current.srcObject.getTracks().forEach(track => track.stop());
          remoteVideoRef.current.srcObject = null;
        }
        if (pcRef.current) {
          pcRef.current.close();
          pcRef.current = null;
        }
        alert("Peer has left the call");
      });
    }

    init();

    return () => {
     // socket.disconnect();

     socket.off("initiate-offer");
      socket.off("offer");
      socket.off("answer");
      socket.off("ice-candidate");
      socket.off("peer-disconnected");
      socket.disconnect();
      if (pcRef.current) {
        pcRef.current.close();
        pcRef.current = null;
      }
      if (localStreamRef.current) {
        localStreamRef.current.getTracks().forEach(track => track.stop());
      }
      if (remoteVideoRef.current) {
        remoteVideoRef.current.srcObject = null;
      }
      if (socketRef.current) {
        socketRef.current.disconnect();
      }
      alert("Peer has left the call");
      //setPeerConnected(false);
    };
  }, []);

  /// handling leave room buttom
  const handleLeaveRoom = async () => {
  window.onbeforeunload = null;
  window.onpopstate = null;

  try {
    const response = await fetch("http://localhost:3000/leave-room", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ roomId, email }),
    });

    const data = await response.json();

    if (response.ok) {
      console.log(data.msg);
      navigate('/');
    } else {
      console.error("Leave room failed:", data.error || data.msg);
      alert("Failed to leave the room. Please try again.");
    }
  } catch (err) {
    console.error("Network error:", err);
    alert("Could not connect to server");
  }
};

  // return (
  //   <div className="flex justify-center items-center h-screen bg-gray-100 space-x-4">
  //     <div>
  //       <video ref={localVideoRef} autoPlay muted playsInline className="w-1/2 rounded shadow-lg border" />
  //       <video ref={remoteVideoRef} autoPlay playsInline className="w-1/2 rounded shadow-lg border" />
  //       <button onClick={handleLeaveRoom} className="border border-black bg-purple-600 text-white rounded-lg">Leave meeting</button>
  //     </div>
      
  //   </div>
  // );
  return (
  <div className="flex flex-col h-screen bg-gray-100">
    {/* Header */}
    <div className="flex justify-between items-center p-4 bg-white shadow">
      <h1 className="text-lg font-semibold">Room</h1>
      <button 
        onClick={handleLeaveRoom} 
        className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
      >
        Leave Meeting
      </button>
    </div>

    {/* Video area */}
    <div className="flex flex-1 justify-center items-center space-x-4 p-4">
      <video 
        ref={localVideoRef} 
        autoPlay 
        muted 
        playsInline 
        className="w-1/2 h-full object-cover rounded-lg shadow border"
      />
      <video 
        ref={remoteVideoRef} 
        autoPlay 
        playsInline 
        className="w-1/2 h-full object-cover rounded-lg shadow border"
      />
    </div>

    {/* Controls */}
    <div className="flex justify-center space-x-4 p-4 bg-white shadow">
      <button className="px-4 py-2 bg-gray-200 rounded-lg hover:bg-gray-300">
        🎥 Camera
      </button>
      <button className="px-4 py-2 bg-gray-200 rounded-lg hover:bg-gray-300">
        🎙️ Mic
      </button>

      {!isRecording ? (
        <button
          onClick={handleStartRecording}
          className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
        >
          ⏺️ Start Recording
        </button>
      ) : (
        <button
          onClick={handleStopRecording}
          className="px-4 py-2 bg-yellow-600 text-white rounded-lg hover:bg-yellow-700"
        >
          ⏹️ Stop Recording
        </button>
      )}
    </div>
  </div>
);


}




