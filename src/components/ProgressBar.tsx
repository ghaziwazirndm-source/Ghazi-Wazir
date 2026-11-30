import { useState, useEffect } from 'react';

export function ProgressBar() {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        setScrollProgress((window.scrollY / totalHeight) * 100);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div
      className="fixed top-0 left-0 h-[3px] bg-gradient-to-r from-[#0f172a] via-[#8c6d1f] to-[#1e293b] dark:from-[#c8a44d] dark:via-[#e2c06d] dark:to-[#f3df9c] z-50 transition-all duration-75"
      style={{ width: `${scrollProgress}%` }}
    />
  );
}
