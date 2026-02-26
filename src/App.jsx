import React from 'react'
import './App.css'
import './index.css'

import { useState, useRef, useMemo } from "react";
import Gun from "./components/Gun";
import BulletLayer from "./components/BulletLayer";
import { useDebounce } from './Hooks/useDebounce';
import { useThrottle } from './Hooks/useThrottle';


export default function App() {
    /* =========================
     STATE FOR COUNTS
  ========================= */
  const [normalCount, setNormalCount] = useState(0);
  const [debounceCount, setDebounceCount] = useState(0);
  const [throttleCount, setThrottleCount] = useState(0);
  const [bullets, setBullets] = useState([]);
 /* =========================
     REFS TO TRACK RAW CLICKS
     (Does NOT cause re-render)
  ========================= */
  const debounceClicks = useRef(0);
  const throttleClicks = useRef(0);

  /* ================= Bullet ================= */
  const fireBullet = () => {
    const id = Date.now();
    setBullets(prev => [...prev, id]);

    setTimeout(() => {
      setBullets(prev => prev.filter(b => b !== id));
    }, 600);
  };

  /* ================= Normal Gun ================= */
  const handleNormal = () => {
    setNormalCount(prev => prev + 1);
    fireBullet();
  };

/* =========================
     DEBOUNCE GUN
     (Update only after user stops clicking)
  ========================= */
   const debouncedUpdate = useMemo(
    () =>
      useDebounce(() => {
        setDebounceCount(debounceClicks.current);
      }, 500),
    []
  );

  const handleDebounce = () => {
    debounceClicks.current += 1;  // Track total clicks
    debouncedUpdate();   // Trigger debounced update
    fireBullet();
  };

  /* =========================
     THROTTLE GUN
     (Update at fixed interval)
  ========================= */
const throttledUpdate = useMemo(
    () =>
      useThrottle(() => {
        setThrottleCount(throttleClicks.current);
      }, 500),
    []
  );

  const handleThrottle = () => {
    throttleClicks.current += 1;    // Track total clicks
    throttledUpdate();    // Trigger throttled update
    fireBullet();
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white flex flex-col items-center justify-center gap-10">
      <h1 className="text-3xl font-bold">🔫 Animated Guns</h1>

      <Gun label="Normal Gun" count={normalCount} onClick={handleNormal} />
      <Gun label="Debounce Gun" count={debounceCount} onClick={handleDebounce} />
      <Gun label="Throttle Gun" count={throttleCount} onClick={handleThrottle} />

      <BulletLayer bullets={bullets} />

      {/* Animation */}
      <style>
        {`
          @keyframes shoot {
            0% { transform: translateX(0); opacity: 1; }
            100% { transform: translateX(600px); opacity: 0; }
          }
          .animate-bullet {
            animation: shoot 0.6s linear forwards;
          }
        `}
      </style>
    </div>
  );
}