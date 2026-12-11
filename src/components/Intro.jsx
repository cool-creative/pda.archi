import { useGSAP } from "@gsap/react";
import { useEffect, useRef, useState } from 'react';
import gsap from "gsap";


export default function Intro({onComplete}){

    const containerRef = useRef(null);
    const [showIntro, setShowIntro] = useState(true);

    useGSAP(() => {
        const q = gsap.utils.selector(containerRef);

        const slidePage = q(".slide-page");
        const introText = q(".intro-text");

        const tl = gsap.timeline({
            onComplete: () => {
                setShowIntro(false);
                onComplete();
            }
        });

        tl.from(slidePage, {
            yPercent: -100,
            duration: 1,
            ease: "power2.inOut",
        })
        .to(introText, {
            y: 100,
            duration: 0.7,
            ease: "power1.in",
        }, 0);

    }, { scope: containerRef });

    // Lock page scroll and allow Escape to close while the panel is open.
    useEffect(() => {
        if (!showIntro) return;
        document.body.style.overflow = "hidden";
        return () => document.body.style.overflow = "";
    }, [showIntro]);

    // every return stmt - at end - so every hook/function can perform their action
    if (!showIntro) return null;

  return (
    <section ref={containerRef} className="z-99 fixed inset-0 w-full h-screen overflow-hidden">
    {/* <section ref={containerRef} className="relative z-99 w-full h-screen overflow-hidden"> */}
      <div className="initial-page relative z-10 w-full h-full bg-white flex items-center justify-center">
        <p className="intro-text text-5xl font-bold tracking-tighter text-stone-400">
          P&DA
        </p>
      </div>

      <div className="slide-page absolute inset-0 z-20 bg-red-400" />
    </section>
  );

};

/**
 * 
useGSAP(() => {
    const slidePage = document.getElementsByClassName('slide-page');
    const para = document.getElementsByTagName('p');
    gsap.from(slidePage, {
        yPercent: -100,
        ease: 'power1.in'
    });
    gsap.to(para, {
        y: 100,
        ease: 'power1.in'
    });
}, {scope: containerRef});

return(
    <section ref={containerRef} className=" w-full h-screen z-99">
        <div className="initial-page w-full h-full bg-white/80 flex items-center justify-center">
            <p className="text-5xl font-bold tracking-tighter text-stone-400">P&DA</p>
        </div>
        <div className="slide-page absolute inset-0 bg-gray-300"></div>
    </section>
)
 */