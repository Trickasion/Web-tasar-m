import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

export default function HeroSection() {
  const textRef = useRef<HTMLHeadingElement>(null);

  useGSAP(() => {
    if (!textRef.current) return;
    gsap.from(textRef.current, {
      y: 50,
      opacity: 0,
      duration: 1.5,
      ease: "power3.out",
      delay: 0.2,
    });
  });

  return (
    <section className="relative h-screen flex items-center justify-center bg-[#0B1E40] text-white overflow-hidden">
      <div className="z-10 text-center px-4">
        <h1
          ref={textRef}
          className="text-5xl md:text-7xl font-bold font-serif mb-6 text-red-600 tracking-tight"
        >
          İzmir'de 25 Yıllık Güven.
        </h1>
        <p className="text-xl md:text-2xl font-light text-gray-300 max-w-2xl mx-auto mb-8">
          FKB Dekorasyon olarak, hayallerinizdeki mekanları estetik ve sağlamlıkla inşa ediyoruz.
        </p>
        <a
          href="#projeler"
          className="inline-block px-8 py-4 bg-red-600 text-white font-semibold rounded-lg hover:bg-white hover:text-[#0B1E40] transition-colors duration-300"
        >
          Projelerimizi Keşfedin
        </a>
      </div>
    </section>
  );
}
