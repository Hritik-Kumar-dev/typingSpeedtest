import { useState } from "react";
const StartTestButton = ({ onStart }) => {
    const [flag, setflag] = useState(false)
  return (
    <button
      onClick={()=>{
        if (onStart) onStart();
       setflag(prev => !prev);

      }}
      className="
        relative overflow-hidden
        px-10 py-4
        text-lg font-semibold tracking-wide
        text-white
        rounded-full
        bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500
        shadow-lg shadow-purple-500/30
        transition-all duration-300 ease-out
        hover:scale-105
        hover:shadow-xl hover:shadow-purple-500/50
        active:scale-95
        focus:outline-none
      "
    >
      {/* Glow animation layer */}
      <span
        className="
          absolute inset-0
          bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500
          opacity-0
          transition-opacity duration-300
          hover:opacity-20
        "
      />

      {/* Shimmer effect */}
      <span
        className="
          absolute -inset-x-10 top-0
          h-full w-1/3
          bg-white/20
          rotate-12
          blur-lg
          translate-x-[-150%]
          hover:translate-x-[300%]
          transition-transform duration-700
        "
      />

      <span className="relative z-10">Start Test</span>
    </button>
  );
};

export default StartTestButton;
