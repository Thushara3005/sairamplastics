"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

export function SplashScreen() {
  const [show, setShow] = useState(true);
  const [isFadingOut, setIsFadingOut] = useState(false);

  useEffect(() => {
    // Lock scroll
    document.body.style.overflow = "hidden";

    // Keep the branded intro brief so it does not delay access to the website.
    const fadeOutTimer = setTimeout(() => {
      setIsFadingOut(true);
    }, 1000);

    // Remove the splash after its short fade-out.
    const removeTimer = setTimeout(() => {
      setShow(false);
      document.body.style.overflow = "unset";
    }, 1600);

    return () => {
      clearTimeout(fadeOutTimer);
      clearTimeout(removeTimer);
      document.body.style.overflow = "unset";
    };
  }, []);

  const handleDismiss = () => {
    setIsFadingOut(true);
    setTimeout(() => {
      setShow(false);
      document.body.style.overflow = "unset";
    }, 700);
  };

  if (!show) return null;

  const words = ["Sairam", "Plastics"];

  return (
    <div
      onClick={handleDismiss}
      className={cn(
        "fixed inset-0 z-[100] flex flex-col items-center justify-center bg-background transition-all duration-500 ease-in-out cursor-pointer select-none",
        isFadingOut ? "opacity-0 -translate-y-8 pointer-events-none" : "opacity-100 translate-y-0"
      )}
      title="Click anywhere to enter"
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/5 via-background to-background" />
      
      <div className="relative z-10 flex flex-col items-center px-4 text-center">
        {/* Logo Reveal */}
        <div className="animate-fade-in-up [animation-delay:200ms] opacity-0 fill-mode-forwards">
          <img 
            src="/hero-logo.png" 
            alt="Sairam Plastics Logo" 
            className="h-24 sm:h-32 w-auto object-contain drop-shadow-xl" 
          />
        </div>

        {/* Word Formation Reveal */}
        <h1 className="mt-8 flex gap-3 font-display text-4xl sm:text-5xl font-extrabold tracking-tight">
          {words.map((word, wordIndex) => (
            <span key={wordIndex} className="flex overflow-hidden pb-2">
              {word.split("").map((letter, letterIndex) => {
                // Calculate delay based on word and letter position
                const delay = 600 + (wordIndex * 200) + (letterIndex * 40);
                return (
                  <span
                    key={letterIndex}
                    className={cn(
                      "inline-block animate-slide-up-fade opacity-0 fill-mode-forwards",
                      wordIndex === 1 ? "text-primary" : "text-foreground"
                    )}
                    style={{ animationDelay: `${delay}ms` }}
                  >
                    {letter}
                  </span>
                );
              })}
            </span>
          ))}
        </h1>

        {/* Welcoming Tagline (Non-button) */}
        <p 
          className="mt-4 max-w-md text-sm sm:text-base text-muted-foreground animate-fade-in-up [animation-delay:1400ms] opacity-0 fill-mode-forwards font-medium tracking-wide"
        >
          Welcoming you to explore our premium collection of agrochemical packaging
        </p>

        {/* Subtle click indicator */}
        <span className="mt-12 text-xs font-mono tracking-widest text-muted-foreground/60 uppercase animate-pulse">
          Click anywhere to enter
        </span>
      </div>
    </div>
  );
}
