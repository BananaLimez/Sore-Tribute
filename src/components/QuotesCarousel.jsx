import { useState, useEffect } from "react";

export default function QuotesCarousel({ slides, delay = 4000, className = "" }) {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, delay);
    return () => clearInterval(interval);
  }, [slides.length, delay]);

  return (
    <div className={`relative w-full overflow-hidden ${className}`}>
      <div
        className="flex transition-transform duration-700 ease-in-out"
        style={{ transform: `translateX(-${current * 100}%)` }}
      >
        {slides.map((slide, i) => (
          <div key={i} className="relative w-full flex-shrink-0">
            {/* Background image */}
            <img
              src={slide.img}
              alt={`Slide ${i}`}
              className="w-full h-full object-cover shadow-lg"
            />

            {/* Subtitle overlay */}
            <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 bg-black/50 px-6 py-3 rounded-md max-w-4xl">
              <p className="text-lg md:text-2xl italic text-white text-center">
                “{slide.quote}”
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
