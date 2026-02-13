import React from 'react';
import Link from 'next/link';

export default function CatchAll404() {
  return (
    <section className="min-h-screen flex items-center justify-center bg-white py-10 font-['Arvo',_serif]">
      <div className="container px-4 mx-auto">
        <div className="max-w-3xl mx-auto text-center">
          
          {/* Animated Background Section */}
          <div 
            className="h-[400px] md:h-[500px] bg-center bg-no-repeat flex items-center justify-center"
            style={{ 
              backgroundImage: 'url(/bg.gif)',
              backgroundSize: 'contain' 
            }}
          >
            <h1 className="text-[80px] md:text-[120px] font-bold text-gray-800">
              404
            </h1>
          </div>

          {/* Content Box */}
          <div className="-mt-16 relative z-10">
            <h3 className="text-3xl md:text-5xl font-bold mb-4">
              Look like you're lost
            </h3>

            <p className="text-lg text-gray-500 mb-8">
              The page you are looking for is not available!
            </p>

            <Link 
              href="/" 
              className="inline-block bg-[#39ac31] text-white px-8 py-3 text-lg font-medium transition-transform hover:scale-105 active:scale-95"
            >
              Go to Home
            </Link>
          </div>
          
        </div>
      </div>
    </section>
  );
}