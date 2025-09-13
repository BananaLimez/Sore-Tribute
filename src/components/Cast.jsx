import actor1 from "../assets/actor1.webp";
import actor2 from "../assets/actor2.jpg";
import actor3 from "../assets/actor3.jpg";

const cast = [
  { name: "Sheila Dara Aisha", role: "Sore", img: actor1 },
  { name: "Dion Wiyoko", role: "Jo", img: actor2 },
  { name: "Yandy Laurens", role: "Director", img: actor3 },
];

export default function Cast() {
  return (
    <section className="bg-black text-white py-16 px-6 md:px-20">
      <h2 className="text-3xl md:text-4xl font-bold text-center mb-10">
        Cast & Characters
      </h2>
      <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
        {cast.map((actor, i) => (
          <div key={i} className="text-center">
            <img
              src={actor.img}
              alt={actor.name}
              className="w-full h-72 object-cover rounded-lg shadow-md"
            />
            <h3 className="mt-4 text-xl font-semibold">{actor.name}</h3>
            <p className="text-gray-400">{actor.role}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
