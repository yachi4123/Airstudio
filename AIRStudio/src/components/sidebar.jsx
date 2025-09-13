// import { useState } from "react";

// export default function Sidebar() {
//   const [tab, setTab] = useState("participants");

//   const participants = ["You", "Guest 1", "Guest 2"];
//   const messages = [
//     { sender: "You", text: "Hey!" },
//     { sender: "Guest 1", text: "Hello!" },
//   ];

//   return (
//     <div className="w-full md:w-64 border-l bg-white flex flex-col">
//       {/* Tab Buttons */}
//       <div className="flex border-b">
//         <button
//           onClick={() => setTab("participants")}
//           className={`flex-1 py-2 font-medium ${
//             tab === "participants" ? "bg-gray-100" : ""
//           }`}
//         >
//           Participants
//         </button>
//         <button
//           onClick={() => setTab("chat")}
//           className={`flex-1 py-2 font-medium ${
//             tab === "chat" ? "bg-gray-100" : ""
//           }`}
//         >
//           Chat
//         </button>
//       </div>

//       {/* Content */}
//       <div className="flex-1 overflow-y-auto p-4 text-sm">
//         {tab === "participants" && (
//           <ul className="space-y-2">
//             {participants.map((name, i) => (
//               <li key={i} className="border p-2 rounded">{name}</li>
//             ))}
//           </ul>
//         )}
//         {tab === "chat" && (
//           <ul className="space-y-2">
//             {messages.map((msg, i) => (
//               <li key={i} className="p-2 rounded bg-gray-100">
//                 <strong>{msg.sender}:</strong> {msg.text}
//               </li>
//             ))}
//           </ul>
//         )}
//       </div>
//     </div>
//   );
// }


export default function Sidebar({ participants = [] }) {
  return (
    <div className="w-64 border-l bg-white flex flex-col">
      {/* Tabs */}
      <div className="flex border-b">
        <button className="flex-1 py-2 text-sm font-medium border-r">
          Participants
        </button>
        <button className="flex-1 py-2 text-sm font-medium">
          Chat
        </button>
      </div>

      {/* Participants List */}
      <div className="flex-1 overflow-y-auto p-2 space-y-2">
        {participants.map((p) => (
          <div
            key={p.id}
            className="border rounded p-2 text-sm flex items-center justify-between"
          >
            {p.name}
          </div>
        ))}
      </div>
    </div>
  );
}
