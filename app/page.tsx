'use client';
import Homepage from "@/componets/ui/home/homepage";
import ReactLenis from "lenis/react";
function Home() {
  return (

    <div>
      <ReactLenis root>
      <Homepage/></ReactLenis>
      </div>
   );
}

export default Home;