export default function FunFacts() {
  return (
    <section className="bg-black text-white py-16 px-6 md:px-20">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        {/* Left - Fun Fact */}
        <div>
          <h2 className="text-3xl md:text-4xl font-bold mb-2">Fun Fact</h2>
          <div className="w-24 h-1 bg-red-500 md:mx-0 mb-6"></div>
          <p className="text-lg text-gray-300 leading-relaxed">
            Did you know? <span className="font-semibold">Sore</span> first
            started as a web series produced by Inhype Pictures in collaboration with Tropicana Slim which premiered on February 1, 2017, on Tropicana Slim's YouTube channel. The web series was directed by Yandy Laurens and stars Dion Wiyoko and Tika Bravani. The filming process for this web series took place in Italy, specifically the cities of Petritoli and Ponza. This web series was remade into a feature film with the same title which was released on July 10, 2025.
          </p>
        </div>

        {/* Right - YouTube Video */}
        <div className="relative w-full h-64 md:h-80">
            <iframe
            className="absolute inset-0 w-full h-full rounded-xl shadow-lg"
            src="https://www.youtube.com/embed/PY3_jveYQSI"
            title="Sore Original YouTube Series"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            ></iframe>
        </div>
      </div>
    </section>
  );
}
