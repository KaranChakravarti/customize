import React from "react";
import { SplineScene } from "@/components/ui/splite";

// No props for now, but using FC makes it easy to add later.
const ServiceHero: React.FC = () => {
  return (
    <section className="relative w-[98%] mx-auto  rounded-sm min-h-[60vh] md:min-h-[90vh] bg-transparent overflow-hidden flex flex-col font-sans">
      {/* Navigation Bar */}

      {/* Main Content Area */}
      <div className="relative flex-grow flex flex-col items-center justify-start pt-8 md:pt-10">
        {/* Background Large Text "CUSTOMIZE" */}
        <h2 className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[8rem] md:text-[15rem] lg:text-[14rem] font-black text-white/10 leading-none tracking-tighter select-none pointer-events-none">
          CUSTOMIZE
        </h2>

        {/* Foreground Header */}
        <h1 className="relative z-10 mb-40 md:mb-80 text-white text-4xl md:text-6xl lg:text-9xl font-black italic tracking-tighter text-center uppercase">
          Create &amp; Customize
          
        </h1>

        {/* Layout Wrapper for Model and Text */}
        <div className="relative w-full max-w-7xl mx-auto flex flex-col md:flex-row items-end justify-between px-6 md:px-10 mt-[-20px]">
          {/* Left Side: Description */}
          <div className="z-20 max-w-xs mb-12 md:mb-20 text-center md:text-left">
            <p className="text-white text-sm md:text-base font-medium leading-relaxed uppercase">
              We provide the best services for <br />
              <span className="font-bold">
                Graphic Design, Website Design &amp; Development &amp; App
                Development
              </span>
            </p>
          </div>

          {/* Center: 3D Spline scene */}
          <div className="absolute left-1/2 bottom-1 -translate-x-1/2 z-10 w-[450px] h-[450px] md:w-[350px] md:h-[350px] lg:w-[550px] lg:h-[550px]">
            <SplineScene
              scene="https://prod.spline.design/kZDDjO5HuC9GJUM2/scene.splinecode"
              className="w-full h-full"
            />
          </div>

          {/* Right Side: Contact Info */}
          <div className="z-20 text-center md:text-right mb-12 md:mb-20">
            <h3 className="text-white text-2xl md:text-4xl lg:text-6xl font-black italic leading-tight">
              Contact Us <br />
              <span className="font-normal not-italic">for more details</span>
            </h3>
          </div>
        </div>
      </div>

      {/* Rounded Corner Frame Effect */}
      <div className="absolute inset-4 border-[8px] border-white/10 rounded-[40px] pointer-events-none"></div>
    </section>
  );
};

export default ServiceHero;
