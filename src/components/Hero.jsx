import { useState } from "react";
import heroImage from "../assets/heroSectionUp.png";
import { ArrowUpRight } from "lucide-react";
import YoutubeModal from "./YoutubeModal";

export default function Hero() {
  const [isOpen, setIsOpen] = useState(false); // <-- add this

  return (
    <section className="relative w-full h-screen flex items-center justify-center">
      {/* Background Image */}
      <img
        src={heroImage}
        alt="Hero Background"
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Overlay (dark layer for readability) */}
      <div className="absolute inset-0 bg-black/25"></div>

      {/* Example extra element bottom-left */}
      <div className="absolute bottom-20 left-20 z-20 text-white font-extrabold text-9xl">
        <h1>_</h1>
      </div>

      {/* Centered Text */}
      <div className="relative z-10 text-center text-white px-4">
        <h1 className="font-gasoek text-[8rem] md:text-[15rem]">SORE</h1>
        <p className="text-lg md:text-2xl text-white max-w-2xl mx-auto">
          A tribute from the future, created to accompany Sore and Jo on their
          journey.
        </p>

        {/* Button that opens modal */}
        <button
          onClick={() => setIsOpen(true)}
          className="inline-flex items-center gap-2 rounded-full bg-white px-8 py-3 text-black font-bold mt-24 cursor-pointer
          hover:bg-black hover:text-white transition-colors duration-300"
        >
          Watch Trailer <ArrowUpRight className="h-6" />
        </button>
      </div>

      {/* Modal */}
      <YoutubeModal
        videoId="CZJWXm5KKyM" // Replace with actual SORE trailer YouTube ID
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
      />
    </section>
  );
}
