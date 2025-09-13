import { useParams } from "react-router-dom";

export default function Header() {
  const { id } = useParams();

  return (
    <header className="flex items-center justify-between p-4 shadow bg-white">
      <div className="text-2xl font-bold text-purple-600">
        AirStudio
      </div>
      <div className="text-gray-600 text-sm">
        Room ID: <span className="font-mono bg-gray-100 px-2 py-1 rounded">{id}</span>
      </div>
    </header>
  );
}
