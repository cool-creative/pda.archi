import { useRef, useState } from "react";
import Intro from "./Intro";
import Navbar from "./Navbar";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";


const SLIDES = [
  { color: "#b91c1c", text: "Active 1" },
  { color: "#1d4ed8", text: "Active 2" },
  { color: "#15803d", text: "Active 3" },
];
const HOLD = 5; // seconds the progress line takes to fill
const SLIDE = 0.8; // image rise, text in, line shrink
const TEXT_OUT = 0.3; // old text leaves before the new image rises


export default function Hero() {
  const [introComplete, setIntroComplete] = useState(false);
  const root = useRef(null);

  useGSAP(
    (_, contextSafe) => {
      const slides = gsap.utils.toArray(".slide");
      const shades = gsap.utils.toArray(".shade");
      const titles = gsap.utils.toArray(".title");
      const rings = gsap.utils.toArray(".ring");
      const bar = root.current.querySelector(".bar");

      // Starting state: first image and text already visible
      gsap.set(slides[0], { zIndex: 9 });
      gsap.set(titles.slice(1), { yPercent: 100 });
      gsap.set(rings.slice(1), { autoAlpha: 0 });
      gsap.set(bar, { scaleX: 0 });

      if (!introComplete) return;

      const run = contextSafe((current) => {
        const next = (current + 1) % SLIDES.length;

        gsap
          .timeline({ onComplete: () => run(next) })
          // 1. line grows from the left
          .set(bar, { transformOrigin: "left center" })
          .to(bar, { scaleX: 1, duration: HOLD, ease: "none" })
          // 2. line shrinks away to the right, old text leaves upwards
          .set(bar, { transformOrigin: "right center" })
          .addLabel("change")
          .to(bar, { scaleX: 0, duration: SLIDE, ease: "power2.inOut" }, "change")
          .to(titles[current], { yPercent: -100, duration: TEXT_OUT, ease: "power2.in" }, "change")
          // 3. put the next image below the screen, on top of the stack
          .addLabel("rise", `change+=${TEXT_OUT}`)
          .set(slides, { zIndex: 0 }, "rise")
          .set(slides[current], { zIndex: 1 }, "rise")
          .set(slides[next], { zIndex: 2, yPercent: 100 }, "rise")
          .set(shades[next], { opacity: 0 }, "rise")
          .set(titles[next], { yPercent: 100 }, "rise")
          .set(rings, { autoAlpha: 0 }, "rise")
          .set(rings[next], { autoAlpha: 1 }, "rise")
          // 4. image and text rise while the old image darkens
          .to(slides[next], { yPercent: 0, duration: SLIDE, ease: "power3.inOut" }, "rise")
          .to(shades[current], { opacity: 0.7, duration: SLIDE, ease: "power3.inOut" }, "rise")
          .to(titles[next], { yPercent: 0, duration: SLIDE, ease: "power3.out" }, "rise");
      });

      run(0);
    },
    { scope: root, dependencies: [introComplete] }
  );

  return (
    <section ref={root} className="relative w-full h-screen overflow-hidden">
      <Intro onComplete={() => setIntroComplete(true)} />
      {introComplete && <Navbar />}

      {/* Stacked images. "isolate" keeps their z-index inside this box */}
      <div className="absolute inset-0 isolate">
        {SLIDES.map((slide) => (
          <div key={slide.text} className="slide absolute inset-0">
            <div style={{backgroundColor: slide.color}} className="w-full h-full object-cover" />
            <div className="shade absolute inset-0 bg-black opacity-0" />
          </div>
        ))}
      </div>

      {/* Text: overflow-hidden creates the masked reveal */}
      <div className="absolute left-8 bottom-40 w-[60%] h-20 overflow-hidden">
        {SLIDES.map((slide) => (
          <h2 key={slide.text} className="title absolute inset-0 text-6xl leading-20 text-white">
            {slide.text}
          </h2>
        ))}
      </div>

      {/* Thumbnails and full-width progress line */}
      <div className="absolute inset-x-0 bottom-0">
        <div className="ml-8 mb-4 flex gap-2 w-50 h-25 p-2 rounded-xl bg-white/10">
          {SLIDES.map((slide) => (
            <div key={slide.text} className="relative flex-1">
              <div style={{backgroundColor: slide.color}} className="w-full h-full object-cover rounded-lg"  />
              <span className="ring absolute inset-0 rounded-lg border-2 border-white" />
            </div>
          ))}
        </div>
        <div className="w-full h-0.5">
          <div className="bar w-full h-full bg-white" />
        </div>
      </div>
    </section>
  );
}


// export default function Hero() {
//   const [introComplete, setIntroComplete] = useState(false);


//   return (
//     <section className="relative w-full h-screen bg-red-400"> 

//       <Intro onComplete={() => setIntroComplete(true)} />
//       {introComplete && <Navbar />}

//       <div className="container">
//         <div className="images"> 
//             <img className="object-cover absolute inset-0" src="" alt="" />
//         </div>
//       </div>


//     </section>
//   );
// };

//  I need a top parent container that contains all of it.
// I need a container that contains navbar and elements that are static.
// Another container which is absolute, full size, and contains three different images of full size in it with their respective text.
