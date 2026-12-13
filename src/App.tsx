import { useCallback, useState } from "react";
import Loader from "./components/Loader";
import Navbar from "./components/Navbar";
import MenuOverlay from "./components/MenuOverlay";
import HeroStage from "./components/HeroStage";
import Detail from "./components/Detail";
import OtherExtraits from "./components/OtherExtraits";
import NotesJourney from "./components/NotesJourney";
import Movements from "./components/Movements";
import Worn from "./components/Worn";
import Atelier from "./components/Atelier";
import Footer from "./components/Footer";
import CartDrawer from "./components/CartDrawer";
import CheckoutModal from "./components/CheckoutModal";
import FloatingBar from "./components/FloatingBar";

const SKIP = typeof window !== "undefined" && new URLSearchParams(window.location.search).has("noloader");

export default function App() {
  const [ready, setReady] = useState(SKIP);
  const [loading, setLoading] = useState(!SKIP);
  const reveal = useCallback(() => setReady(true), []);
  const done = useCallback(() => setLoading(false), []);
  return (
    <>
      {loading && <Loader onReveal={reveal} onDone={done} />}
      <Navbar ready={ready} />
      <MenuOverlay />
      <main>
        <HeroStage ready={ready} />
        <Detail />
        <OtherExtraits />
        <NotesJourney />
        <Movements />
        <Worn />
        <Atelier />
      </main>
      <Footer />
      <CartDrawer />
      <CheckoutModal />
      <FloatingBar />
    </>
  );
}
