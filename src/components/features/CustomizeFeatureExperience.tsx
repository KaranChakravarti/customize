'use client';

import { MotionValue, useTransform, motion, AnimatePresence } from 'framer-motion';

import { featuresData } from './featuresData';

interface CustomizeFeatureExperienceProps {
  scrollYProgress: MotionValue<number>;
}

export default function CustomizeFeatureExperience({ scrollYProgress }: CustomizeFeatureExperienceProps) {
  // Define opacity transforms for each section
  // 0-25% -> Intro
  // 25-50% -> Build
  // 50-75% -> Customize
  // 75-100% -> Launch

  // We want them to fade in/out smoothly.
  // E.g. Intro: fadeIn at 0, fadeOut at 0.20
  const introOpacity = useTransform(scrollYProgress, [0, 0.1, 0.2, 0.25], [0, 1, 1, 0]);
  const buildOpacity = useTransform(scrollYProgress, [0.25, 0.35, 0.45, 0.5], [0, 1, 1, 0]);
  const customizeOpacity = useTransform(scrollYProgress, [0.5, 0.6, 0.7, 0.75], [0, 1, 1, 0]);
  const launchOpacity = useTransform(scrollYProgress, [0.75, 0.85, 0.95, 1], [0, 1, 1, 0]);

  // Transform usage to Y translation for entering effect
  const yEnter = useTransform(scrollYProgress, [0, 1], [50, -50]); // subtle parallax or shift?
  // Actually let's keep it fixed and simple fades for HUD style.

  return (
    <div className="absolute inset-0 pointer-events-none z-10 flex items-center justify-center p-8">
      {/* Intro Phase */}
      <motion.div 
        style={{ opacity: introOpacity }}
        className="text-center absolute w-full max-w-4xl"
      >
        <h2 className="text-4xl md:text-6xl font-bold bg-clip-text text-transparent bg-gradient-to-b from-white to-white/60 mb-4">
          {featuresData.intro.title}
        </h2>
        <p className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto">
          {featuresData.intro.subtitle}
        </p>
      </motion.div>

      {/* Build Phase */}
      <motion.div 
        style={{ opacity: buildOpacity }}
        className="text-center absolute w-full max-w-4xl"
      >
        <div className="inline-block px-4 py-1 rounded-full border border-white/10 bg-white/5 backdrop-blur-md mb-6 text-sm text-white/90">
          {featuresData.build.badge}
        </div>
        <h2 className="text-4xl md:text-6xl font-bold text-white mb-4">
          {featuresData.build.title}
        </h2>
        <p className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto">
          {featuresData.build.description}
        </p>
      </motion.div>

      {/* Customize Phase */}
      <motion.div 
        style={{ opacity: customizeOpacity }}
        className="text-center absolute w-full max-w-4xl"
      >
        <div className="grid grid-cols-2 gap-8 text-left max-w-2xl mx-auto bg-black/40 backdrop-blur-xl p-8 rounded-2xl border border-white/10">
          <div>
            <h3 className="text-2xl font-semibold text-white mb-2">{featuresData.customize.details.title}</h3>
            <p className="text-white/60">{featuresData.customize.details.description}</p>
          </div>
          <div>
            <h3 className="text-2xl font-semibold text-white mb-2">{featuresData.customize.style.title}</h3>
            <p className="text-white/60">{featuresData.customize.style.description}</p>
          </div>
        </div>
        <h2 className="text-4xl md:text-6xl font-bold text-white mt-8">
          {featuresData.customize.title}
        </h2>
      </motion.div>

      {/* Launch Phase */}
      <motion.div 
        style={{ opacity: launchOpacity }}
        className="text-center absolute w-full max-w-4xl"
      >
        <h2 className="text-5xl md:text-7xl font-bold text-white mb-6 tracking-tight">
          {featuresData.launch.title}
        </h2>
        <motion.button 
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="pointer-events-auto bg-white text-black px-8 py-4 rounded-full font-semibold text-lg hover:bg-white/90 transition-colors"
        >
          {featuresData.launch.cta}
        </motion.button>
      </motion.div>
      
      {/* Optional: Progress Indicator */}
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex gap-2">
        {[0, 1, 2, 3].map((i) => (
            <DisplayDot key={i} index={i} progress={scrollYProgress} />
        ))}
      </div>
    </div>
  );
}

function DisplayDot({ index, progress }: { index: number, progress: MotionValue<number> }) {
  const opacity = useTransform(progress, 
    [index * 0.25, index * 0.25 + 0.1, (index + 1) * 0.25], 
    [0.3, 1, 0.3]
  );
  
  return (
    <motion.div 
      style={{ opacity }}
      className="w-2 h-2 rounded-full bg-white transition-opacity" 
    />
  );
}
