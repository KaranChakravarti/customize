
import CustomizeFeatureSection from '@/components/features/CustomizeFeatureSection';

export default function FeaturesPage() {
  return (
    <main className="bg-black min-h-screen">
      {/* Intro section to allow scrolling into the feature */}
      <section className="h-screen flex items-center justify-center bg-zinc-900 border-b border-zinc-800">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-white mb-4">Features Overview</h1>
          <p className="text-zinc-400">Scroll down to explore the Create & Customize experience.</p>
        </div>
      </section>

      {/* The Scrollytelling Section */}
      <CustomizeFeatureSection />
      

      {/* Outro section to show scrolling out */}
      <section className="h-screen flex items-center justify-center bg-zinc-900 border-t border-zinc-800">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Ready to Start?</h2>
          <p className="text-zinc-400">Join us today.</p>
        </div>
      </section>
    </main>
  );
}
