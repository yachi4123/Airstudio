// export default function VideoGrid() {
//   // Placeholder participants array
//   const participants = [
//     { id: 1, name: "You" },
//     { id: 2, name: "Guest 1" },
//     { id: 3, name: "Guest 2" },
//     { id: 4, name: "Guest 3" },
//   ];

//   return (
//     <div className="flex-1 p-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 bg-gray-50">
//       {participants.map((p) => (
//         <div
//           key={p.id}
//           className="bg-black rounded-xl aspect-video flex items-center justify-center text-white text-lg font-semibold"
//         >
//           {p.name}
//         </div>
//       ))}
//     </div>
//   );
// }

export default function VideoGrid({ participants = [] }) {
  const getLayoutClass = () => {
    const count = participants.length;
    if (count === 1) return 'grid-cols-1 h-full';
    if (count === 2) return 'grid-cols-2 h-full';
    if (count === 3) return 'grid-rows-2 grid-cols-2';
    if (count >= 4) return 'grid-rows-2 grid-cols-2';
    return 'grid-cols-1';
  };

  return (
    <div className={`grid gap-2 p-4 flex-1 bg-gray-50 ${getLayoutClass()}`}>
      {participants.map((p) => (
        <div
          key={p.id}
          className="bg-black text-white flex items-center justify-center rounded-lg overflow-hidden"
        >
          {/* Replace this with actual <video> element */}
          <span className="font-semibold">{p.name}</span>
        </div>
      ))}
    </div>
  );
}
