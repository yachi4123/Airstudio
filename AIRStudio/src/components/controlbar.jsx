export default function ControlsBar() {
  return (
    <div className="flex justify-center gap-4 p-4 border-t bg-white">
      <button className="px-4 py-2 rounded bg-gray-200 hover:bg-gray-300">
        🎙️ Mic
      </button>
      <button className="px-4 py-2 rounded bg-gray-200 hover:bg-gray-300">
        🎥 Cam
      </button>
      <button className="px-4 py-2 rounded bg-gray-200 hover:bg-gray-300">
        🖥️ Share
      </button>
      <button className="px-4 py-2 rounded bg-red-500 text-white hover:bg-red-600">
        ⏺ Start Recording
      </button>
    </div>
  );
}
