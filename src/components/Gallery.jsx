import { useState, useEffect } from "react";
import scene1 from "../assets/scene1.jpg"
import scene2 from "../assets/scene2.png"
import scene3 from "../assets/scene3.jpg"

const slides = [
  {
    src: scene1,
    quote: "Hai, aku Sore. Istri kamu dari masa depan.",
  },
  {
    src: scene3,
    quote: "Mau bikin hidup kamu lebih baik",
  },
  {
    src: scene2,
    quote: "Mulai sekarang, kamu ikutin kata aku ya?",
  },
];

export default function Gallery() {
  const [current, setCurrent] = useState(0);

  // Auto-slide every 3s
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="bg-black text-white py-16 px-6 md:px-20 relative">
      <h2 className="text-3xl md:text-4xl font-bold text-center mb-10">
        Scenes
      </h2>

      {/* Carousel */}
      <div className="relative w-full max-w-5xl mx-auto overflow-hidden rounded-xl shadow-lg">
        <div
          className="flex transition-transform duration-700 ease-in-out"
          style={{ transform: `translateX(-${current * 100}%)` }}
        >
          {slides.map((slide, i) => (
            <div key={i} className="w-full flex-shrink-0 relative">
              <img
                src={slide.src}
                alt={`Still ${i}`}
                className="w-full h-full object-cover"
              />
              {/* Quote overlay */}
              <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 bg-black/50 px-4 py-2 rounded-md">
                <p className="text-lg italic text-white text-center">
                  “{slide.quote}”
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Dots Indicator */}
      <div className="flex justify-center mt-6 space-x-2">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`w-3 h-3 rounded-full ${
              current === i ? "bg-white" : "bg-gray-500"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
