import { useState, useEffect } from 'react';

// HH Goa 2026 Date: October 28, 2026
const TARGET_DATE = new Date('2026-10-28T00:00:00+05:30').getTime();

export default function CountdownTimer() {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const update = () => {
      const now = Date.now();
      const diff = Math.max(0, TARGET_DATE - now);

      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const minutes = Math.floor((diff / 1000 / 60) % 60);
      const seconds = Math.floor((diff / 1000) % 60);

      setTimeLeft({ days, hours, minutes, seconds });
    };

    update();
    const interval = setInterval(update, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="countdown-widget" title="Countdown to HH Goa 2026">
      <span className="countdown-label">⏳ Starts in</span>
      <div className="countdown-units">
        <span className="unit-box"><strong>{timeLeft.days}</strong>d</span>
        <span className="unit-sep">:</span>
        <span className="unit-box"><strong>{String(timeLeft.hours).padStart(2, '0')}</strong>h</span>
        <span className="unit-sep">:</span>
        <span className="unit-box"><strong>{String(timeLeft.minutes).padStart(2, '0')}</strong>m</span>
        <span className="unit-sep">:</span>
        <span className="unit-box sec"><strong>{String(timeLeft.seconds).padStart(2, '0')}</strong>s</span>
      </div>
    </div>
  );
}
