import { Clock } from "lucide-react";

export default function SongList({ songs }) {
  return (
    <div className="w-[100%] lg:w-1/2 px-8 flex-1 pb-32">
      {/* Table header */}
      <div className="px-2 py-2 text-sm text-gray-400 grid grid-cols-6 border-b border-gray-700">
        <span className="col-span-2"># Title</span>
        <span>Album</span>
        <span>Date added</span>
        <span className="flex justify-end">
          <Clock className="w-4 h-4" />
        </span>
      </div>

      {/* Song rows */}
      {songs.map((song) => (
        <div
          key={song.id}
          className="grid grid-cols-6 py-3 border-b border-gray-800 text-sm items-center hover:bg-gray-800/30 rounded-md px-2 cursor-pointer"
        >
          <span className="col-span-2 flex flex-col">
            <span className="font-medium">{song.title}</span>
            <span className="text-gray-400">{song.artist}</span>
          </span>
          <span>{song.album}</span>
          <span>{song.date}</span>
          <span className="flex justify-end">{song.duration}</span>
        </div>
      ))}
    </div>
  );
}
