'use client';

import React, { useEffect, useState, useRef } from 'react';

interface StatItemProps {
  value: number;
  suffix?: string;
  label: string;
  decimals?: number;
}

function StatItem({ value, suffix = '', label, decimals = 0 }: StatItemProps) {
  const [count, setCount] = useState(0);
  const elementRef = useRef<HTMLDivElement>(null);
  const [hasStarted, setHasStarted] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) {
        setHasStarted(true);
        observer.disconnect();
      }
    }, { threshold: 0.1 });

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!hasStarted) return;

    let start = 0;
    const duration = 1800; // ms
    const startTime = performance.now();

    const updateCount = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      // Expo ease-out
      const easeProgress = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      const currentVal = easeProgress * value;

      setCount(currentVal);

      if (progress < 1) {
        requestAnimationFrame(updateCount);
      }
    };

    requestAnimationFrame(updateCount);
  }, [hasStarted, value]);

  return (
    <div ref={elementRef} className="stat-card">
      <span className="stat-number">
        {decimals > 0 ? count.toFixed(decimals) : Math.floor(count)}
        {suffix}
      </span>
      <span className="stat-label">{label}</span>
    </div>
  );
}

export default function StatsGrid() {
  return (
    <div className="stats-grid">
      <StatItem value={100} suffix="/100" label="Lighthouse Performance Target" />
      <StatItem value={0.3} decimals={1} suffix="s" label="Target FCP Load Time" />
      <StatItem value={99.9} decimals={1} suffix="%" label="Uptime SLA Standard" />
      <StatItem value={0} decimals={1} label="Target CLS Score" />
    </div>
  );
}
