import Providers from "@/components/Providers";
import Navbar from "@/components/Navbar";
import MobileTabBar from "@/components/MobileTabBar";
import SilkIntro from "@/components/SilkIntro";
import ScrollFilm from "@/components/ScrollFilm";
import Ticker from "@/components/Ticker";
import SixMoods from "@/components/SixMoods";
import Signatures from "@/components/Signatures";
import ProductRails from "@/components/ProductRails";
import Bridal from "@/components/Bridal";
import TrendRows from "@/components/TrendRows";
import AutumnWinter from "@/components/AutumnWinter";
import TryTheLook from "@/components/TryTheLook";
import Edits from "@/components/Edits";
import PickASilk from "@/components/PickASilk";
import TheRack from "@/components/TheRack";
import MuseFilm from "@/components/MuseFilm";
import MuseReels from "@/components/MuseReels";
import LatestTrends from "@/components/LatestTrends";
import Footer from "@/components/Footer";
import { SvgDefs } from "@/components/ui";

/** Order follows the reference video (0:00 → 0:42); the zip-only sections sit together before "In motion". */
export default function Home() {
  return (
    <Providers>
      <SvgDefs />
      <SilkIntro />
      <Navbar />
      <main>
        <ScrollFilm />
        <Ticker />
        <SixMoods />
        <Signatures />
        <ProductRails />
        <Bridal />
        <TrendRows />
        <AutumnWinter />
        <TryTheLook />
        <Edits />
        <PickASilk />
        <TheRack />
        <MuseFilm />
        <MuseReels />
        <LatestTrends />
      </main>
      <Footer />
      <MobileTabBar />
    </Providers>
  );
}
