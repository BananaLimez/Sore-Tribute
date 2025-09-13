import React, { useState, useRef, useEffect } from "react";
import Playlist from "./Playlist";
import Player from "./Player";
import song1 from "../../assets/song1.mp3";
import song2 from "../../assets/song2.mp3";
import song3 from "../../assets/song3.mp3";
import song4 from "../../assets/song4.mp3";
import song5 from "../../assets/song5.mp3";



const songs = [
  { id: 1, title: "Terbuang Dalam Waktu", artist: "Barasuara", src: song1 },
  { id: 2, title: "Hingga Ujung Waktu", artist: "Sheila On 7", src: song2 },
  { id: 3, title: "Forget Jakarta", artist: "Adhitia Sofyan", src: song3 },
  { id: 4, title: "Pancarona", artist: "Barasuara", src: song4 },
  { id: 5, title: "Gaze", artist: "Adhitia Sofyan", src: song5 },
];

export default function MusicPlayer() {
  const [currentSongIndex, setCurrentSongIndex] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(new Audio());
    
    const playSong = (index) => {
    if (!songs[index]) return; // safeguard

    if (index < 0) index = songs.length - 1;
    if (index >= songs.length) index = 0;

    // stop any audio that might already be playing
    const audio = audioRef.current;
    audio.pause();
    audio.currentTime = 0; // reset position

    setCurrentSongIndex(index);

    audio.src = songs[index].src;
    audio.play().catch(err => {
        console.error("Playback failed:", err);
    });

    setIsPlaying(true);
    };



    const togglePlayPause = () => {
        if (!audioRef.current.src) return;
        if (isPlaying) {
        audioRef.current.pause();
        } else {
        audioRef.current.play();
        }
        setIsPlaying(!isPlaying);
    };

    const playNext = () => {
        if (currentSongIndex === null) return;
        playSong((currentSongIndex + 1) % songs.length);
    };
    const playPrev = () => {
        if (currentSongIndex === null) return;
        playSong((currentSongIndex - 1 + songs.length) % songs.length);
    };


  useEffect(() => {
    const handleEnded = () => playNext();
    audioRef.current.addEventListener("ended", handleEnded);
    return () => audioRef.current.removeEventListener("ended", handleEnded);
  }, [currentSongIndex]);

  return (
    <div className="bg-#212121 text-white p-6 rounded-xl">
      <Playlist songs={songs} playSong={playSong} />
      {currentSongIndex !== null && (
        <Player
          song={songs[currentSongIndex]}
          isPlaying={isPlaying}
          onPlayPause={togglePlayPause}
          onNext={playNext}
          onPrev={playPrev}
                onClose={() => {
                audioRef.current.pause();
                audioRef.current.currentTime = 0;
                setCurrentSongIndex(null);
                setIsPlaying(false);
        }}


        />
      )}
    </div>
  );
}
