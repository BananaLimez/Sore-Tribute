import headerImage from "../../assets/sore2.png";

export default function Header() {
  return (
    <div className="w-[100%] lg:w-1/2 relative h-80 flex items-end p-8 bg-gradient-to-b from-gray-700 via-gray-900 to-black mt-16">
      <img
        src={headerImage}
        alt="playlist cover"
        className="absolute inset-0 w-full h-full object-cover opacity-100"
      />
      <div className="relative z-10">
        <p className="text-sm font-medium">Public Playlist</p>
        <h1 className="text-5xl font-bold">Sore: On Aux</h1>
        <p className="mt-2 text-sm max-w-2xl">
          My favorite tunes from Sore: On Aux
        </p>
      </div>
    </div>
  );
}
