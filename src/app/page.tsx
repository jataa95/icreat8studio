import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { Ticker } from "@/components/Ticker";
import { Services } from "@/components/Services";
import { MockupFirst } from "@/components/MockupFirst";
import { Vault } from "@/components/Vault";
import { Process } from "@/components/Process";
import { Proof } from "@/components/Proof";
import { Studio } from "@/components/Studio";
import { Start } from "@/components/Start";
import { Footer } from "@/components/Footer";
import { FloatChat } from "@/components/FloatChat";

export default function Home() {
  return (
    <>
      <Nav />
      <main id="main">
        <Hero />
        <Ticker />
        <Services />
        <MockupFirst />
        <Vault />
        <Process />
        <Proof />
        <Studio />
        <Start />
      </main>
      <Footer />
      <FloatChat />
    </>
  );
}
