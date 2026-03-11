"use client";

import { useState, useEffect, useRef } from 'react';

interface PreloaderResult {
  images: HTMLImageElement[];
  isLoaded: boolean;
  progress: number;
}

/**
 * Custom hook to preload image sequences with a priority queue.
 * Priority 1: Frame 0 (Immediate)
 * Priority 2: Frames 1-20 (Initial scroll view)
 * Priority 3: Remaining frames (Background)
 */
export function useImagePreloader(
  pathTemplate: (index: number) => string,
  frameCount: number
): PreloaderResult {
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);
  const [progress, setProgress] = useState(0);
  
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const loadedCountRef = useRef(0);

  useEffect(() => {
    const loadQueue: number[] = [];
    
    // Priority 1: First frame
    loadQueue.push(0);
    
    // Priority 2: Initial scroll range (1-20)
    for (let i = 1; i <= Math.min(20, frameCount - 1); i++) {
      loadQueue.push(i);
    }
    
    // Priority 3: The rest
    for (let i = 21; i < frameCount; i++) {
        loadQueue.push(i);
    }

    const totalImages = frameCount;
    const loadedImages: HTMLImageElement[] = new Array(totalImages);

    const loadImage = async (index: number): Promise<void> => {
      return new Promise((resolve) => {
        const img = new Image();
        img.src = pathTemplate(index + 1); // Sequence starts at 1
        
        img.onload = async () => {
          // offload decoding to GPU/Background thread
          try {
            if ('decode' in img) {
              await img.decode();
            }
          } catch (e) {
            console.warn(`Failed to decode image at index ${index}`, e);
          }
          
          loadedImages[index] = img;
          loadedCountRef.current++;
          
          const currentProgress = Math.round((loadedCountRef.current / totalImages) * 100);
          setProgress(currentProgress);

          // We consider "Priority Queue Ready" once first 21 frames are loaded
          if (loadedCountRef.current >= Math.min(21, totalImages)) {
            setIsLoaded(true);
          }
          
          resolve();
        };

        img.onerror = () => {
          console.error(`Failed to load image at index ${index}`);
          resolve();
        };
      });
    };

    const processQueue = async () => {
      // Process P1 and P2 more aggressively
      const priorityCount = Math.min(21, totalImages);
      const priorityTasks = loadQueue.slice(0, priorityCount).map(idx => loadImage(idx));
      await Promise.all(priorityTasks);
      
      // Process P3 in smaller batches to avoid blocking
      const backgroundTasks = loadQueue.slice(priorityCount);
      const batchSize = 5;
      for (let i = 0; i < backgroundTasks.length; i += batchSize) {
        const batch = backgroundTasks.slice(i, i + batchSize).map(idx => loadImage(idx));
        await Promise.all(batch);
      }
      
      setImages([...loadedImages]);
    };

    processQueue();
  }, [pathTemplate, frameCount]);

  return { images, isLoaded, progress };
}
