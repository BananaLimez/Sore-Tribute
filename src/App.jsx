import Header from "./components/MusicPlayer/Header";
import Controls from "./components/MusicPlayer/Controls";
import SongList from "./components/SongList";
import Hero from "./components/Hero";
import Synopsis from "./components/Synopsis";
import Gallery from "./components/Gallery";
import Cast from "./components/Cast";
import Quotes from "./components/Quotes";
import Footer from "./components/Footer";
import Funfact from "./components/Funfact";
import MusicPlayer from "./components/MusicPlayer/MusicPlayer";
import { useState, useRef } from "react";


export default function App() {
  const musicPlayerRef = useRef();

  return (
    <div className="bg-black text-white min-h-screen flex flex-col">
      <Hero />
      <Synopsis />
      <Cast />
      {/* <hr className="w-[70%] border-t-2 border-white mx-auto"></hr> */}
      <Gallery />
        
      <div className="flex flex-col justify-center items-center rounded-2xl w-full">
        <Header />
        <MusicPlayer ref={musicPlayerRef} />
      </div>
  
      <Quotes />
      <Funfact />
      <Footer />
    </div>
  );
}
