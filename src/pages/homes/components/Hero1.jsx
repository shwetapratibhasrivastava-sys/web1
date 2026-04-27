import React from "react";
import bgvideo from "../../../assets/bgvideo.mp4";


const Hero1 = () => {
  return (
    <>
      <div>
        <section className="relative w-full h-screen overflow-hidden">
          <video className="w-full h-full object-cover opacity-70" autoPlay muted loop>
            <source src={bgvideo} type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-blend-overlay"></div>
          <div className="absolute top-1/2 left-[6%] -translate-y-1/2 z-20 max-w-[650pxl]">
            <span className="inline-block px-4 py-1.5 bg-red-700 text-black rounded-full font-semibold mb-4">New Launch</span>
            <h1 className="text-clamp(2.5rem,5vw,5rem)] mb-4">I made it!!</h1>
            <p className="text-clamp(1rem,2vw,1.25rem)] mb-8">
              Lorem ipsum dolor sit amet consectetur, adipisicing elit. Nostrum
              sint eveniet animi a? Odio illo aliquam vitae exercitationem
              repellat veniam!
            </p>
            <button className="px-8 py-4 rounded-full bg-white text-black font-semibold">Get Started</button>
          </div>
        </section>
      </div>
    </>
  );
};

export default Hero1;