import { Play } from "lucide-react";

export default function SongItem({ song, index, onClick }) {
  return (
    <div
      className="group grid grid-cols-6 py-3 px-2 text-sm items-center hover:bg-white/10 rounded-md cursor-pointer"
      onClick={onClick}
    >
      {/* Title & Artist */}
      <span className="col-span-2 flex items-center gap-3">
        <span className="w-6 text-gray-400 group-hover:hidden">{index + 1}</span>
        <Play className="w-5 h-5 text-white hidden group-hover:block" />
        <div className="flex flex-col">
          <span className="font-medium">{song.title}</span>
          <span className="text-gray-400 text-xs">{song.artist}</span>
        </div>
      </span>

      {/* Album */}
      <span className="text-gray-300">{song.album || "-"}</span>

      {/* Date Added */}
      <span className="text-gray-300">{song.date || "-"}</span>

      {/* Duration */}
      <span className="flex justify-end text-gray-300">{song.duration || "–:––"}</span>
    </div>
  );
}
