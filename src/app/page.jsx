import Banner from "@/components/home/Banner";
import Featured from "@/components/home/Featured";
import Highlights from "@/components/home/Highlights";
import Reviews from "@/components/home/Reviews";
import SearchBar from "@/components/SearchBar";
import { getJSON } from "@/lib/properties";
import HowItWorks from "@/components/home/HowItWorks";

export default async function HomePage() {
  const [items, reviews] = await Promise.all([
    getJSON("/api/properties/featured", []),
    getJSON("/api/reviews/featured", []),
  ]);
  return (
    <>
      <Banner />
      <div className="relative mx-auto -mt-12 max-w-6xl px-4"><SearchBar /></div>
      <Featured items={items} />
      <Highlights />
      <HowItWorks />
      <Reviews items={reviews} />
    </>
  );
}
