import React from "react";
import SongItem from "./SongItem";
import { Clock } from "lucide-react";

export default function Playlist({ songs, playSong }) {
  return (
    <div className="w-full flex-1 pb-32">
      {/* Table header */}
      <div className="grid grid-cols-4 py-3 border-b border-gray-800 text-sm items-center hover:bg-gray-800/30 rounded-md px-2 cursor-pointer">
        <span className="col-span-4 ml-2"># Title</span>
        <span className="col-span-3 ml-8"></span>
        <span></span>
        <span className="ml-[14.7rem]">
          
        </span>
      </div>

      {/* Song rows */}
      {songs.map((song, index) => (
        <SongItem
          key={song.id}
          song={song}
          index={index}
          onClick={() => playSong(index)}
        />
      ))}
    </div>
  );
}
