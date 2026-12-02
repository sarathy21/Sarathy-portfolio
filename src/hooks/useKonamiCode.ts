"use client";

import { useEffect, useRef } from "react";
import { useRouter } from "next/navigation";

const SECRET_SEQUENCE = ["s", "s", "s"];

/** Navigates to /sarathy-admin when the secret key sequence is pressed outside editable fields. */
export function useKonamiCode() {
  const router = useRouter();
  const sequenceRef = useRef<string[]>([]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target instanceof HTMLInputElement ||
        target instanceof HTMLTextAreaElement ||
        target instanceof HTMLSelectElement ||
        target?.isContentEditable
      ) {
        return;
      }

      const key = e.key.toLowerCase();
      const nextSequence = [...sequenceRef.current, key].slice(
        -SECRET_SEQUENCE.length
      );

      if (nextSequence.join("") === SECRET_SEQUENCE.join("")) {
        sequenceRef.current = [];
        router.push("/sarathy-admin");
        return;
      }

      sequenceRef.current = nextSequence;
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [router]);
}
