import React from "react";
export default function Gun({ label, count, onClick }) {
  return (
    <div className="flex items-center gap-8">
      <button
        onClick={onClick}
        className="
          bg-black 
          px-8 py-3 
          rounded-lg 
          hover:bg-gray-700 
          transition 
          active:scale-95
        "
      >
        {label}
      </button>

      <span className="text-3xl font-bold text-green-400">
        {count}
      </span>
    </div>
  );
}