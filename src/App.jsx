import { useState } from "react";
import Intro from "./components/Intro";
import Navbar from "./components/Navbar/Navbar";

function App() {
  const [introComplete, setIntroComplete] = useState(false);

  return (
    <>
      <section className="relative w-full h-[200vh]  bg-purple-200">
        <Intro onComplete={() => setIntroComplete(true)} />

        {introComplete && <Navbar />}
      </section>
    </>
  );
}

export default App;
