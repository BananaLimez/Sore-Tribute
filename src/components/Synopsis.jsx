import poster from "../assets/Synopsis.jpg"; // replace with your actual image

export default function Synopsis() {
  return (
    <section className="bg-black text-white w-full py-16 px-6 md:px-20">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-12">
        {/* Left - Poster / Image */}
        <div className="flex-1 flex justify-center">
          <img
            src={poster}
            alt="Sore Poster"
            className="rounded-2xl shadow-2xl w-80 md:w-full object-cover"
          />
        </div>

        {/* Right - Text */}
        <div className="flex-1 text-center md:text-left">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 tracking-wide">
            Synopsis
          </h2>
          <div className="w-24 h-1 bg-red-500 mx-auto md:mx-0 mb-6"></div>
          <p className="text-lg md:text-xl text-gray-300 leading-relaxed">
            Jonathan, a young man, who lives his life as usual until one day his world changes completely. 
            A mysterious woman named Sore suddenly appears and claims to be his wife from the future. She has one important mission: to change Jonathan's lifestyle and habits before it's too late. On his journey, Sore begins to reveal secrets of the future that shake Jonathan's beliefs. However, not everything goes smoothly. When the past, present, and future collide, an unexpected surprise occurs.
          </p>
        </div>
      </div>
    </section>
  );
}
