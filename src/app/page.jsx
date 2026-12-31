import Banner from "@/components/home/Banner";
import Featured from "@/components/home/Featured";
import Highlights from "@/components/home/Highlights";
import SearchBar from "@/components/SearchBar";
import { getJSON } from "@/lib/properties";

export default async function HomePage() {
  const items = await getJSON("/api/properties/featured", []);
  return (
    <>
      <Banner />
      <div className="relative mx-auto -mt-12 max-w-6xl px-4"><SearchBar /></div>
      <Featured items={items} />
      <Highlights />
    </>
  );
}
