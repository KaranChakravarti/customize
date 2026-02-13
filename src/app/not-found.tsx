import React from 'react';
import Link from 'next/link';
import Image from 'next/image';

export default function NotFound() {
  return (
    <section className="min-h-screen flex items-center justify-center bg-gray-50 py-10 font-['Arvo',_serif] text-gray-800">
      <div className="container px-4 mx-auto text-center">
        <div className="max-w-2xl mx-auto p-6 bg-white rounded-lg shadow-xl">
          {/* Animated Background Image */}
          {/* Using next/image for better performance and responsiveness */}
          <div className="mb-8">
            <Image
              src="/bg.gif" // Assuming bg.gif is in your public folder
              alt="Animated Background Illustration"
              width={500} // A more appropriate default width for an illustration
              height={300} // Maintain aspect ratio or adjust as needed
              layout="responsive" // Makes the image responsive within its container
              objectFit="contain" // Ensures the entire image is visible
              unoptimized={true} // Good for GIFs to preserve animation
              className="mx-auto rounded-md" // Centers the image and adds slight rounding
            />
          </div>

          {/* 404 Heading */}
          

          {/* Lost Message */}
          <h3 className="text-3xl md:text-4xl font-bold mb-4">
            Looks like you're lost
          </h3>

          {/* Description */}
          <p className="text-lg text-gray-600 mb-8">
            The page you are looking for is not available!
          </p>

          {/* Go to Home Button */}
          <Link
            href="/"
            className="inline-block px-8 py-3 bg-blue-600 text-white font-medium rounded-lg shadow-lg hover:bg-blue-700 transition duration-300 ease-in-out transform hover:scale-105"
          >
            Go to Home
          </Link>
        </div>
      </div>
    </section>
  );
}