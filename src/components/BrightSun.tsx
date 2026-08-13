import { motion } from 'framer-motion';

export default function BrightSun() {
  return (
    <div className="bright-sun-container">
      {/* Outer Solar Flare Halo Glow */}
      <motion.div
        className="sun-solar-halo"
        animate={{ scale: [1, 1.15, 1], opacity: [0.6, 0.85, 0.6] }}
        transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }}
      />

      {/* Sunbeam Rays Rotator */}
      <motion.div
        className="sunbeams-rotator"
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 40, ease: 'linear' }}
      >
        <svg width="280" height="280" viewBox="0 0 280 280" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* 16 Radiating Golden Rays */}
          <g stroke="#f5c842" strokeWidth="3" strokeLinecap="round" opacity="0.8">
            <line x1="140" y1="20" x2="140" y2="0" />
            <line x1="140" y1="260" x2="140" y2="280" />
            <line x1="20" y1="140" x2="0" y2="140" />
            <line x1="260" y1="140" x2="280" y2="140" />

            <line x1="55" y1="55" x2="41" y2="41" />
            <line x1="225" y1="225" x2="239" y2="239" />
            <line x1="225" y1="55" x2="239" y2="41" />
            <line x1="55" y1="225" x2="41" y2="239" />

            <line x1="90" y1="30" x2="82" y2="13" strokeWidth="2" />
            <line x1="190" y1="30" x2="198" y2="13" strokeWidth="2" />
            <line x1="90" y1="250" x2="82" y2="267" strokeWidth="2" />
            <line x1="190" y1="250" x2="198" y2="267" strokeWidth="2" />

            <line x1="30" y1="90" x2="13" y2="82" strokeWidth="2" />
            <line x1="30" y1="190" x2="13" y2="198" strokeWidth="2" />
            <line x1="250" y1="90" x2="267" y2="82" strokeWidth="2" />
            <line x1="250" y1="190" x2="267" y2="198" strokeWidth="2" />
          </g>
        </svg>
      </motion.div>

      {/* Bright Core Sun Disc */}
      <motion.div
        className="sun-core-disc"
        animate={{ scale: [1, 1.05, 1] }}
        transition={{ repeat: Infinity, duration: 3, ease: 'easeInOut' }}
      >
        <div className="sun-inner-glare" />
      </motion.div>
    </div>
  );
}
