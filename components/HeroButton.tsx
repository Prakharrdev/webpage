"use client";

import { useRouter } from "next/navigation";

type HeroButtonProps = {
  text?: string;
  href?: string;
  className?: string;
};

export default function HeroButton({ 
  text = "Enter", 
  href = "/home",
  className = "" 
}: HeroButtonProps) {
  const router = useRouter();

  const handleClick = () => {
    window.location.href = href;
  };

  return (
    <button
      onClick={handleClick}
      className={`
        relative px-8 py-4 text-lg font-semibold text-white
        bg-gradient-to-r from-purple-600 to-pink-600
        rounded-full overflow-hidden
        transition-all duration-300 ease-out
        hover:scale-105 hover:shadow-[0_0_30px_rgba(139,92,246,0.6)]
        active:scale-95
        group
        ${className}
      `}
    >
      {/* Animated background */}
      <span className="absolute inset-0 bg-gradient-to-r from-pink-600 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
      
      {/* Button text */}
      <span className="relative z-10 flex items-center gap-2">
        {text}
        <svg 
          className="w-5 h-5 transform group-hover:translate-x-1 transition-transform duration-300" 
          fill="none" 
          stroke="currentColor" 
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
        </svg>
      </span>
    </button>
  );
}
