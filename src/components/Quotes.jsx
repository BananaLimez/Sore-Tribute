import QuotesCarousel from "./QuotesCarousel";
import final1 from "../assets/final11.png";
import final2 from "../assets/final22.png";
import final3 from "../assets/final33.png";

export default function Quotes() {
  const slides1 = [
    {
      img: final1,
      quote: "Tahu enggak, kenapa senja selalu menyenangkan?",
    },
    {
      img: final2,
      quote: "Kadang ia merah merekah bahagia, kadang ia hitam gelap berduka",
    },
    {
      img: final3,
      quote: "tapi langit selalu menerima senja apa adanya.",
    },
  ];

  return (
    <section className="relative w-full h-full flex flex-col justify-center items-center bg-black mb-16">
      <div className="flex flex-col gap-12 w-full">
        <QuotesCarousel slides={slides1} />
      </div>
    </section>
  );
}
