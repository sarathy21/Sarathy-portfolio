"use client";

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

const SECRET_SEQUENCE = ['s', 's', 's'];

export function useKonamiCode() {
  const router = useRouter();
  const [sequence, setSequence] = useState<string[]>([]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Ignore keypresses inside inputs or textareas
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement
      ) {
        return;
      }

      const key = e.key.toLowerCase();
      
      setSequence((prev) => {
        const newSequence = [...prev, key].slice(-SECRET_SEQUENCE.length);
        
        if (newSequence.join('') === SECRET_SEQUENCE.join('')) {
          router.push('/sarathy-admin');
          return []; // reset after triggering
        }
        
        return newSequence;
      });
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [router]);
}
