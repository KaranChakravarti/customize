'use client';
import { useRef } from 'react';
import { useScroll } from 'framer-motion';
import CustomizeScrollCanvas from './CustomizeScrollCanvas';
import CustomizeFeatureExperience from './CustomizeFeatureExperience';
export default function CustomizeFeatureSection() {
  const containerRef = useRef<HTMLElement>(null);
  
  // Track scroll progress relative to this specific section
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });
  return (
    <section 
      ref={containerRef} 
      className="relative h-[600vh] bg-black"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        {/* Visual Layer: The Canvas */}
        <CustomizeScrollCanvas scrollYProgress={scrollYProgress} />
        
        {/* Experience Layer: The HUD/Text */}
        <CustomizeFeatureExperience scrollYProgress={scrollYProgress} />
        
        {/* Optional: subtle gradient overlay for text readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-black/20 pointer-events-none" />
      </div>
    </section>
  );
}