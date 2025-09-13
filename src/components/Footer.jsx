export default function Footer() {
  return (
    <footer className="bg-black text-gray-400 py-10 mt-20 border-t border-gray-700">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
        {/* Left - Tribute text */}
        <div className="text-center md:text-left">
          <h3 className="text-white text-xl font-bold mb-2">Sore Tribute Website</h3>
          <p className="text-sm">
            A tribute website dedicated to the story of Sore and Jo.
          </p>
        </div>

        {/* Center - Navigation */}


        {/* Right - Credits */}
        <div className="text-center md:text-right text-sm">
          <p>© {new Date().getFullYear()} Tribute Project</p>
          <p className="italic">Fanmade Website by Richard</p>
        </div>
      </div>
    </footer>
  );
}
