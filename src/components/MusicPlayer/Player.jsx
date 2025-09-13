import { createPortal } from "react-dom";
import { motion } from "framer-motion";
import { Play, Pause, SkipBack, SkipForward, X } from "lucide-react";
import { useEffect, useState } from "react";

export default function Player({
  song,
  isPlaying,
  onPlayPause,
  onNext,
  onPrev,
  onClose,
  audioRef,
}) {
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);

  useEffect(() => {
    if (!audioRef?.current) return;

    const update = () => {
      setProgress(audioRef.current.currentTime);
      setDuration(audioRef.current.duration || 0);
    };

    audioRef.current.addEventListener("timeupdate", update);
    audioRef.current.addEventListener("loadedmetadata", update);

    return () => {
      audioRef.current.removeEventListener("timeupdate", update);
      audioRef.current.removeEventListener("loadedmetadata", update);
    };
  }, [audioRef]);

  const handleSeek = (e) => {
    const newTime = e.target.value;
    audioRef.current.currentTime = newTime;
    setProgress(newTime);
  };

  if (!song) return null;

  return createPortal(
    <motion.div
      drag
      dragMomentum={false}
      className="fixed bottom-10 right-10 bg-[#141414] p-5 rounded-2xl shadow-xl w-80 z-[9999] text-white"
    >
      {/* Header: Song Info + Close */}
      <div className="flex justify-between items-center mb-4">
        <div>
          <p className="font-bold">{song.title}</p>
          <p className="text-gray-400 text-sm">{song.artist}</p>
        </div>
        <button onClick={onClose} className="text-gray-400 hover:text-red-500">
          <X size={20} />
        </button>
      </div>

      {/* Controls */}
      <div className="flex justify-center items-center gap-6 mb-4">
        <button
          onClick={onPrev}
          className="text-gray-300 hover:text-white transition"
        >
          <SkipBack size={28} />
        </button>

        <button
          onClick={onPlayPause}
          className="bg-white text-black p-3 rounded-full hover:scale-105 transition"
        >
          {isPlaying ? <Pause size={28} /> : <Play size={28} />}
        </button>

        <button
          onClick={onNext}
          className="text-gray-300 hover:text-white transition"
        >
          <SkipForward size={28} />
        </button>
      </div>

    </motion.div>,
    document.body
  );
}

// Helper to format seconds into mm:ss
