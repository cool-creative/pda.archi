import { useRef } from "react";
import { motion, useScroll,  useTransform } from "motion/react"; 
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";



gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function Parallax() {
  const ref = useRef(null);

  // 0 when the section is at the bottom of the screen, 1 when it reaches the top
  // Moves up an extra 50vh, so about 1.5x scroll speed.
  // If you change 50vh, change -mb-[50vh] below to match. 
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "start start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0vh", "-50vh"]);

  useGSAP(() => {
    gsap.set(".picture", { scale: 1.5 });
    gsap.set(".imgBox", { scale: 0.97 });

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: ".image-box",
        start: "top bottom",
        end: "top top",
        scrub: true,
      },
    });

    tl.to(".picture", { scale: 1, ease: "none" }, 0);
    tl.to(".imgBox", { scale: 1, ease: "none" }, 0);
  }, { scope: ref });

  return (
    // -mb closes the gap the upward movement would leave before the next section
    <section ref={ref} className="relative z-10 h-fit w-full mb-[-50vh]">
      <motion.div style={{ y }} className="h-screen w-full bg-black mb-[-50vh]">

      <div className="image-box h-screen w-full bg-gray-800 pt-100">

        <div className="imgBox h-screen w-full border-2 border-white rounded-lg overflow-hidden">

          <img
            src="/demo.png"
            className="picture w-full h-full object-cover"
          />

        </div>

      </div>

    </motion.div>

    <div className="h-screen w-full bg-stone-600"></div>

    </section>
  );
}