'use client';

import { useState, useEffect, useCallback } from 'react';
import type { Design } from '@/lib/types';

const STORAGE_KEY = 'gemini-social-canvas-designs';

export function useDesigns() {
  const [designs, setDesigns] = useState<Design[]>([]);

  useEffect(() => {
    try {
      const savedDesigns = localStorage.getItem(STORAGE_KEY);
      if (savedDesigns) {
        setDesigns(JSON.parse(savedDesigns));
      }
    } catch (error) {
      console.error('Failed to load designs from local storage:', error);
      setDesigns([]);
    }
  }, []);

  const saveDesign = useCallback((designToSave: Design) => {
    try {
      setDesigns(prevDesigns => {
        const existingIndex = prevDesigns.findIndex(d => d.id === designToSave.id);
        let newDesigns;
        if (existingIndex > -1) {
          newDesigns = [...prevDesigns];
          newDesigns[existingIndex] = designToSave;
        } else {
          newDesigns = [designToSave, ...prevDesigns];
        }
        localStorage.setItem(STORAGE_KEY, JSON.stringify(newDesigns));
        return newDesigns;
      });
    } catch (error) {
      console.error('Failed to save design to local storage:', error);
    }
  }, []);
  
  const deleteDesign = useCallback((designId: string) => {
    try {
      setDesigns(prevDesigns => {
        const newDesigns = prevDesigns.filter(d => d.id !== designId);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(newDesigns));
        return newDesigns;
      });
    } catch (error) {
      console.error('Failed to delete design from local storage:', error);
    }
  }, []);

  return { designs, saveDesign, deleteDesign };
}
