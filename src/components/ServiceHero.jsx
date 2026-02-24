import Image from 'next/image';

const ServiceHero = () => {
  return (
    
    <section className="relative w-full min-h-[900px] bg-gradient-to-br from-[#ff6b2b] via-[#ff4d00] to-[#e64500] overflow-hidden flex flex-col font-sans">
      
      

      {/* Main Content Area */}
      <div className="relative flex-grow flex flex-col items-center justify-start pt-10">
        
        {/* Background Large Text "CUSTOMIZE" */}
        <h2 className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[15rem] md:text-[22rem] font-black text-white/10 leading-none tracking-tighter select-none">
          CUSTOMIZE
        </h2>

        {/* Foreground Header */}
        <h1 className="relative z-10 mb-80 text-white text-6xl md:text-9xl font-black italic tracking-tighter text-center uppercase">
          Create & Customize
        </h1>

        {/* Layout Wrapper for Model and Text */}
        <div className="relative  w-full max-w-7xl mx-auto flex flex-col md:flex-row items-end justify-between px-10 mt-[-20px]">
          
          {/* Left Side: Description */}
          <div className="z-20 max-w-xs mb-20">
            <p className="text-white text-sm md:text-base font-medium leading-relaxed uppercase">
              We provide the best services for <br />
              <span className="font-bold">Graphic Design, Website Design & Development & App Development</span>
            </p>
          </div>

          {/* Center: Model Image */}
          <div className="absolute left-1/2 bottom-0 -translate-x-1/2 z-10 w-[300px] md:w-[550px]">
            <Image 
              src="/model5.png" 
              alt="Model wearing VR goggles" 
              width={200} 
              height={100} 
              priority
              className="object-contain"
            />
          </div>

          {/* Right Side: Contact Info */}
          <div className="z-20 text-right mb-20">
            <h3 className="text-white text-4xl md:text-6xl font-black italic leading-tight">
              Contact Us <br /> 
              <span className="font-normal not-italic">for more details</span>
            </h3>
          </div>
        </div>
      </div>

      {/* Rounded Corner Frame Effect (Optional based on image border) */}
      <div className="absolute inset-4 border-[12px] border-white/10 rounded-[40px] pointer-events-none"></div>
    </section>
  );
};

export default ServiceHero;