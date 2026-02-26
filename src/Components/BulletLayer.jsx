import React from "react";
export default function BulletLayer({ bullets }) {
  return (
    <div className="absolute left-40 top-1/2 space-y-2">
      {bullets.map(id => (
        <div
          key={id}
          className="w-4 h-4 bg-yellow-400 rounded-full animate-bullet"
        />
      ))}
    </div>
  );
}