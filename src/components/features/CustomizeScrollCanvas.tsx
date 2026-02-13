'use client';
import { useEffect, useRef, useState } from 'react';
import { MotionValue, useMotionValueEvent, useTransform } from 'framer-motion';
// Using a type for the component props
interface CustomizeScrollCanvasProps {
  scrollYProgress: MotionValue<number>;
}
export default function CustomizeScrollCanvas({ scrollYProgress }: CustomizeScrollCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);
  // Constants
  const frameCount = 240;
  
  // Preload images
  useEffect(() => {
    let loadedCount = 0;
    const loadedImages: HTMLImageElement[] = [];
    // Helper to load image
    const loadImage = (index: number) => {
      return new Promise<void>((resolve, reject) => {
        const img = new Image();
        // Assuming user provided path: public/customize/sequence/1.jpg
        img.src = `/customize/sequence/${index}.jpg`;
        img.onload = () => {
          loadedImages[index - 1] = img; // 1-based index to 0-based array
          loadedCount++;
          if (loadedCount === frameCount) {
            setImages(loadedImages);
            setIsLoaded(true);
          }
          resolve();
        };
        img.onerror = (e) => {
          console.error(`Failed to load image at index ${index}`, e);
          // If image fails, just resolve so we don't hang forever, maybe show placeholder
          resolve(); 
        };
      });
    };
    // Load all images
    const loadAll = async () => {
      // You might want to batch this or just loop. 
      // For simple implementation, loop all.
      // 240 requests at once is a lot. Maybe batching?
      // Modern browsers handle concurrency okay, but let's just do sequential or small batches if needed.
      // For now, simpler approach:
      const promises = [];
      for (let i = 1; i <= frameCount; i++) {
        promises.push(loadImage(i));
      }
      await Promise.all(promises);
    };
    loadAll();
    return () => {
      // Cleanup if needed
    };
  }, []);
  // Draw functionality
  const renderFrame = (index: number) => {
    const canvas = canvasRef.current;
    if (!canvas || !images[index]) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    // Set canvas dimensions to match window/container if not fixed
    // Or keep fixed aspect ratio. Let's assume fullscreen canvas
    // Canvas resolution handling for high DPI
    const dpr = window.devicePixelRatio || 1;
    // We want the canvas to fill the container (which is 100vh/100vw usually or contained)
    // Actually the parent is sticking it.
    
    // Check if canvas size matches display size
    const rect = canvas.getBoundingClientRect();
    if (canvas.width !== rect.width * dpr || canvas.height !== rect.height * dpr) {
        canvas.width = rect.width * dpr;
        canvas.height = rect.height * dpr;
        ctx.scale(dpr, dpr);
    }
    // Draw image cover logic
    const img = images[index];
    
    // Calculate aspect ratio to cover
    // Destination width/height (logical pixels because we scaled context)
    const cw = rect.width;
    const ch = rect.height;
    const iw = img.width;
    const ih = img.height;
    
    const hRatio = cw / iw;
    const vRatio = ch / ih;
    const ratio = Math.max(hRatio, vRatio);
    
    const centerShift_x = (cw - iw * ratio) / 2;
    const centerShift_y = (ch - ih * ratio) / 2;
    
    ctx.clearRect(0, 0, cw, ch);
    ctx.drawImage(img, 
      0, 0, iw, ih,
      centerShift_x, centerShift_y, iw * ratio, ih * ratio
    );
  };
  // Subscribe to scroll changes
  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (!isLoaded || images.length === 0) return;
    
    // Create an index from 0 to frameCount - 1
    // Clamp to ensure we don't go out of bounds
    const frameIndex = Math.min(
      frameCount - 1,
      Math.floor(latest * frameCount)
    );
    
    requestAnimationFrame(() => renderFrame(frameIndex));
  });
  // Initial draw when loaded
  useEffect(() => {
    if (isLoaded) {
      renderFrame(0);
    }
  }, [isLoaded]);
  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full object-cover"
    />
  );
}