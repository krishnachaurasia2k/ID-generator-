import { useState } from 'react';
import { motion } from 'framer-motion';
import BuilderCard, { type CardTheme, type StampType, type PhotoFilter } from './BuilderCard';
import { useImageCapture } from '../hooks/useImageCapture';

interface CardData {
  photoUrl: string;
  name: string;
  stack: string;
  builderTitle: string;
  builderId: string;
  location: string;
}

interface CardPreviewProps {
  data: CardData;
  onReset: () => void;
}

const TWEET_TEXT = (name: string) =>
  `Just got my Builder ID for HH Goa 2026! 🏖️⚡\n${name ? `I'm ${name} — ` : ''}Shipping something wild at Hacker House Goa, Oct 28-31.\n\nAre you in? 👇\n\n#FrameInGoa #HackerHouseGoa #BuildInGoa`;

const CARD_ID = 'capture-builder-card';

export default function CardPreview({ data, onReset }: CardPreviewProps) {
  const [downloading, setDownloading] = useState(false);
  const [downloaded, setDownloaded] = useState(false);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  // Playable interactive customization state
  const [theme, setTheme] = useState<CardTheme>('classic');
  const [stampType, setStampType] = useState<StampType>('builder');
  const [filter, setFilter] = useState<PhotoFilter>('normal');
  const [zoom, setZoom] = useState<number>(1);

  const { downloadImage } = useImageCapture();

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientY - rect.top) / rect.height - 0.5) * 10;
    const y = -((e.clientX - rect.left) / rect.width - 0.5) * 10;
    setTilt({ x, y });
  };

  const handleMouseLeave = () => setTilt({ x: 0, y: 0 });

  const handleDownload = async () => {
    setDownloading(true);
    try {
      await downloadImage(CARD_ID, `HH-Goa-2026-${data.name.replace(/\s+/g, '-') || 'Builder'}.png`);
      setDownloaded(true);
      setTimeout(() => setDownloaded(false), 3000);
    } catch (e) {
      console.error(e);
    } finally {
      setDownloading(false);
    }
  };

  const handleShareToX = () => {
    const tweetText = encodeURIComponent(TWEET_TEXT(data.name));
    const url = `https://twitter.com/intent/tweet?text=${tweetText}`;
    window.open(url, '_blank', 'noopener,noreferrer,width=600,height=450');
  };

  return (
    <div className="card-preview-step">
      {/* 3D tilt card */}
      <motion.div
        className="card-tilt-wrapper"
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        animate={{ rotateX: tilt.x, rotateY: tilt.y, opacity: 1, y: 0, scale: 1 }}
        transition={{ type: 'spring', stiffness: 200, damping: 20 }}
        style={{ transformStyle: 'preserve-3d', perspective: 1000 }}
        initial={{ opacity: 0, y: 40, scale: 0.9 }}
      >
        {/* Glow effect behind card */}
        <div className="card-glow" />
        <BuilderCard
          id={CARD_ID}
          photoUrl={data.photoUrl}
          name={data.name}
          stack={data.stack}
          builderTitle={data.builderTitle}
          builderId={data.builderId}
          location={data.location}
          theme={theme}
          stampType={stampType}
          filter={filter}
          zoom={zoom}
        />
      </motion.div>

      {/* Interactive Customization Studio Controls */}
      <motion.div
        className="customizer-toolbar"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <div className="customizer-section">
          <label className="customizer-label">🎨 Card Theme</label>
          <div className="customizer-pills">
            {(['classic', 'sunset', 'cyberpunk'] as CardTheme[]).map(t => (
              <button
                key={t}
                type="button"
                className={`custom-pill ${theme === t ? 'active' : ''}`}
                onClick={() => setTheme(t)}
              >
                {t === 'classic' ? '🌴 Classic' : t === 'sunset' ? '🌅 Sunset' : '⚡ Cyber'}
              </button>
            ))}
          </div>
        </div>

        <div className="customizer-section">
          <label className="customizer-label">🏷️ Badge Stamp</label>
          <div className="customizer-pills">
            {(
              [
                { id: 'builder', label: '🌴 Build' },
                { id: 'shipping', label: '🚀 Ship' },
                { id: 'web3', label: '⚡ Chain' },
                { id: 'ai', label: '🤖 AI' },
                { id: 'vibes', label: '🏖️ Vibes' },
              ] as { id: StampType; label: string }[]
            ).map(s => (
              <button
                key={s.id}
                type="button"
                className={`custom-pill ${stampType === s.id ? 'active' : ''}`}
                onClick={() => setStampType(s.id)}
              >
                {s.label}
              </button>
            ))}
          </div>
        </div>

        <div className="customizer-section">
          <label className="customizer-label">📷 Photo Filter</label>
          <div className="customizer-pills">
            {(
              [
                { id: 'normal', label: 'Natural' },
                { id: 'warm', label: '🌅 Warm' },
                { id: 'vintage', label: '🎞️ Vintage' },
                { id: 'contrast', label: '🕶️ Crisp' },
              ] as { id: PhotoFilter; label: string }[]
            ).map(f => (
              <button
                key={f.id}
                type="button"
                className={`custom-pill ${filter === f.id ? 'active' : ''}`}
                onClick={() => setFilter(f.id)}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        <div className="customizer-section">
          <label className="customizer-label">🔍 Photo Zoom ({Math.round(zoom * 100)}%)</label>
          <input
            type="range"
            min="1"
            max="1.4"
            step="0.05"
            value={zoom}
            onChange={e => setZoom(parseFloat(e.target.value))}
            className="zoom-slider"
          />
        </div>
      </motion.div>

      {/* Action buttons */}
      <motion.div
        className="action-buttons"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <motion.button
          className="action-btn download-btn"
          onClick={handleDownload}
          disabled={downloading}
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.96 }}
        >
          {downloading ? (
            <>
              <motion.span animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}>⚙️</motion.span>
              Generating...
            </>
          ) : downloaded ? (
            <><span>✅</span> Downloaded!</>
          ) : (
            <><span>⬇️</span> Download PNG</>
          )}
        </motion.button>

        <motion.button
          className="action-btn share-btn"
          onClick={handleShareToX}
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.96 }}
        >
          <span style={{ fontWeight: 800 }}>𝕏</span> Share to X
        </motion.button>

        <motion.button
          className="action-btn reset-btn"
          onClick={onReset}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.97 }}
        >
          ↩ Start Over
        </motion.button>
      </motion.div>

      <motion.p
        className="share-note"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
      >
        💡 Tip: Download your card first, then attach it to the pre-filled tweet on X!
      </motion.p>
    </div>
  );
}
