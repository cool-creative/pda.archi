import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react"; 

export default function Parallax() {
  const ref = useRef(null);

  // 0 when the section is at the bottom of the screen, 1 when it reaches the top
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "start start"],
  });

  // Moves up an extra 50vh, so about 1.5x scroll speed.
  // If you change 50vh, change -mb-[50vh] below to match. 
  const y = useTransform(scrollYProgress, [0, 1], ["0vh", "-50vh"]);

  return (
    // -mb closes the gap the upward movement would leave before the next section
    <section ref={ref} className="relative z-10 h-[150vh] w-full mb-[-50vh]">
      <motion.div style={{ y }} className="h-full w-full bg-black" />

      <div className="h-screen w-full bg-yellow-400"></div>
    </section>
  );
}