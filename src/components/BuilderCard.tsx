import React, { useEffect, useState } from 'react';
import QRCode from 'qrcode';
import '../styles/card.css';

export type CardTheme = 'classic' | 'sunset' | 'cyberpunk';
export type StampType = 'builder' | 'shipping' | 'web3' | 'ai' | 'vibes';
export type PhotoFilter = 'normal' | 'warm' | 'vintage' | 'contrast';

interface BuilderCardProps {
  photoUrl: string;
  name: string;
  stack: string;
  builderTitle: string;
  builderId: string;
  location?: string;
  cardId?: string;
  theme?: CardTheme;
  stampType?: StampType;
  filter?: PhotoFilter;
  zoom?: number;
}

const PalmLeft = () => (
  <svg width="170" height="240" viewBox="0 0 170 240" fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Ocean background */}
    <path d="M0 80 Q60 75 170 85 L170 140 L0 140 Z" fill="#144d2d" opacity="0.6"/>
    
    {/* Shoreline curve / Sandy beach */}
    <path d="M0 130 C40 125 100 135 170 145 L170 240 L0 240 Z" fill="#f5edd8"/>
    <path d="M0 130 C40 125 100 135 170 145" stroke="#0d3822" strokeWidth="2.5" fill="none"/>
    
    {/* Water wave foam lines */}
    <path d="M0 110 Q50 105 100 115 T170 110" stroke="#f5edd8" strokeWidth="2" strokeDasharray="6 4" fill="none" opacity="0.8"/>
    <path d="M0 122 Q60 118 120 126" stroke="#f5edd8" strokeWidth="2.5" fill="none" opacity="0.9"/>

    {/* Beach deck chairs (Loungers) */}
    {/* Chair 1 */}
    <path d="M25 175 L50 165 L62 178 L35 188 Z" fill="#1e6b3c" stroke="#0d3822" strokeWidth="1.5"/>
    <path d="M25 175 L20 190 M50 165 L45 180 M62 178 L58 193" stroke="#0d3822" strokeWidth="2" strokeLinecap="round"/>
    
    {/* Chair 2 */}
    <path d="M68 185 L93 175 L105 188 L78 198 Z" fill="#1a5c35" stroke="#0d3822" strokeWidth="1.5"/>
    <path d="M68 185 L63 200 M93 175 L88 190 M105 188 L100 203" stroke="#0d3822" strokeWidth="2" strokeLinecap="round"/>

    {/* Beach Umbrella */}
    <line x1="60" y1="135" x2="45" y2="185" stroke="#0d3822" strokeWidth="3" strokeLinecap="round"/>
    {/* Umbrella Canopy - Alternating Yellow & White stripes */}
    <path d="M20 140 Q60 105 100 140 Z" fill="#f5edd8" stroke="#0d3822" strokeWidth="2"/>
    <path d="M35 133 Q60 105 85 133 Z" fill="#f5c842" stroke="#0d3822" strokeWidth="1.5"/>
    <path d="M50 123 Q60 105 70 123 Z" fill="#f5edd8" stroke="#0d3822" strokeWidth="1.5"/>
    <path d="M20 140 Q35 145 50 140 Q65 145 80 140 Q95 145 100 140" stroke="#0d3822" strokeWidth="2" fill="none"/>
    <circle cx="60" cy="115" r="3" fill="#e8347a"/>

    {/* Main Leaning Palm Tree */}
    {/* Trunk */}
    <path d="M-10 160 C30 140 60 90 75 15" stroke="#0d3822" strokeWidth="11" strokeLinecap="round" fill="none"/>
    <path d="M-10 160 C30 140 60 90 75 15" stroke="#f5c842" strokeWidth="6" strokeLinecap="round" fill="none"/>
    {/* Trunk ridges */}
    <path d="M10 135 L20 140 M25 110 L35 115 M45 75 L55 80 M60 45 L68 50" stroke="#0d3822" strokeWidth="2"/>

    {/* Layered Palm Fronds */}
    {/* Top left leaf */}
    <path d="M75 15 C40 -15 0 0 -20 20 C10 20 45 25 75 15 Z" fill="#144d2d" stroke="#0d3822" strokeWidth="1.5"/>
    {/* Bottom left leaf */}
    <path d="M75 15 C30 15 -10 45 0 80 C25 50 50 35 75 15 Z" fill="#1e6b3c" stroke="#0d3822" strokeWidth="1.5"/>
    {/* Top leaf */}
    <path d="M75 15 C70 -35 30 -40 10 -35 C35 -15 55 -5 75 15 Z" fill="#2d7a4a" stroke="#0d3822" strokeWidth="1.5"/>
    {/* Bottom right leaf */}
    <path d="M75 15 C100 35 120 70 125 100 C110 65 95 40 75 15 Z" fill="#144d2d" stroke="#0d3822" strokeWidth="1.5"/>
    {/* Right leaf */}
    <path d="M75 15 C115 -10 145 0 160 25 C130 20 100 20 75 15 Z" fill="#1e6b3c" stroke="#0d3822" strokeWidth="1.5"/>

    {/* Coconuts */}
    <circle cx="68" cy="22" r="5" fill="#5a3a1a" stroke="#0d3822" strokeWidth="1.5"/>
    <circle cx="78" cy="20" r="4.5" fill="#4a2e0e" stroke="#0d3822" strokeWidth="1.5"/>

    {/* Seagulls in top left sky */}
    <path d="M90 35 Q96 28 102 35 Q108 28 114 35" stroke="#f5edd8" strokeWidth="2" strokeLinecap="round" fill="none"/>
    <path d="M120 48 Q124 43 128 48 Q132 43 136 48" stroke="#f5edd8" strokeWidth="1.8" strokeLinecap="round" fill="none"/>
  </svg>
);

const BeachRight = () => (
  <svg width="200" height="240" viewBox="0 0 200 240" fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Setting Sun Rays */}
    <g stroke="#f5c842" strokeWidth="2.5" strokeLinecap="round" opacity="0.9">
      <line x1="75" y1="20" x2="75" y2="5"/>
      <line x1="45" y1="30" x2="35" y2="18"/>
      <line x1="105" y1="30" x2="115" y2="18"/>
      <line x1="25" y1="55" x2="10" y2="48"/>
      <line x1="125" y1="55" x2="140" y2="48"/>
    </g>

    {/* Radiant Giant Sun */}
    <circle cx="75" cy="70" r="42" fill="#ffd700" stroke="#f5c842" strokeWidth="3"/>

    {/* Green Mountains / Hills in Background */}
    <path d="M-10 110 Q40 60 90 100 Q140 70 210 110 L210 145 L-10 145 Z" fill="#0d3822"/>
    <path d="M40 105 Q90 75 140 105 Q170 85 210 110" stroke="#1e6b3c" strokeWidth="3" fill="none"/>

    {/* Ocean surface */}
    <path d="M-10 135 L210 135 L210 165 L-10 165 Z" fill="#144d2d" opacity="0.8"/>
    <path d="M0 145 Q50 140 100 148 T200 142" stroke="#f5edd8" strokeWidth="1.5" strokeDasharray="5 5" fill="none"/>
    
    {/* Distant Boat */}
    <path d="M100 130 L125 130 L120 137 L105 137 Z" fill="#f5edd8" stroke="#0d3822" strokeWidth="1"/>
    <line x1="112" y1="130" x2="112" y2="118" stroke="#0d3822" strokeWidth="1.5"/>
    <polygon points="112,118 122,124 112,128" fill="#f5c842"/>

    {/* Shoreline */}
    <path d="M-10 160 Q80 155 210 165 L210 240 L-10 240 Z" fill="#1e6b3c"/>

    {/* Beach Hut / Shack */}
    {/* Structure */}
    <rect x="70" y="145" width="115" height="70" fill="#144d2d" stroke="#0d3822" strokeWidth="2.5"/>
    {/* Roof */}
    <polygon points="62,145 190,145 178,125 74,125" fill="#0d3822" stroke="#f5c842" strokeWidth="2"/>
    {/* GOA BEACH Pink Sign */}
    <rect x="85" y="132" width="70" height="18" rx="4" fill="#e8347a" stroke="#ffffff" strokeWidth="1.5"/>
    <text x="120" y="145" textAnchor="middle" fontSize="9" fontWeight="900" fill="#ffffff" fontFamily="Inter, sans-serif" letterSpacing="1">GOA BEACH</text>

    {/* Bar Window */}
    <rect x="90" y="158" width="55" height="30" rx="2" fill="#0d3822" stroke="#f5c842" strokeWidth="1.5"/>
    {/* Counter Shelf */}
    <rect x="85" y="185" width="65" height="6" rx="2" fill="#f5edd8" stroke="#0d3822" strokeWidth="1.5"/>

    {/* Bartender Silhouette */}
    <circle cx="117" cy="168" r="5" fill="#f5edd8"/>
    <path d="M110 178 Q117 174 124 178 L124 185 L110 185 Z" fill="#f5edd8"/>

    {/* Bar Stools */}
    <ellipse cx="98" cy="195" rx="5" ry="2" fill="#f5c842" stroke="#0d3822" strokeWidth="1"/>
    <line x1="98" y1="195" x2="98" y2="215" stroke="#0d3822" strokeWidth="2"/>
    
    <ellipse cx="117" cy="195" rx="5" ry="2" fill="#f5c842" stroke="#0d3822" strokeWidth="1"/>
    <line x1="117" y1="195" x2="117" y2="215" stroke="#0d3822" strokeWidth="2"/>

    <ellipse cx="136" cy="195" rx="5" ry="2" fill="#f5c842" stroke="#0d3822" strokeWidth="1"/>
    <line x1="136" y1="195" x2="136" y2="215" stroke="#0d3822" strokeWidth="2"/>

    {/* Yellow Vespa Scooter */}
    <g transform="translate(145, 182)">
      {/* Scooter Body */}
      <path d="M10 20 C10 10 30 10 35 20 L35 28 L5 28 Z" fill="#f5c842" stroke="#0d3822" strokeWidth="1.5"/>
      <rect x="18" y="10" width="14" height="6" rx="2" fill="#e8347a"/>
      {/* Handlebars & Headlight */}
      <path d="M30 10 L30 2 L35 2" stroke="#0d3822" strokeWidth="2" strokeLinecap="round"/>
      <circle cx="34" cy="2" r="3" fill="#ffd700" stroke="#0d3822" strokeWidth="1"/>
      {/* Wheels */}
      <circle cx="12" cy="28" r="7" fill="#0d3822"/>
      <circle cx="12" cy="28" r="3" fill="#f5edd8"/>
      <circle cx="32" cy="28" r="7" fill="#0d3822"/>
      <circle cx="32" cy="28" r="3" fill="#f5edd8"/>
    </g>

    {/* Surfboards Leaning */}
    {/* Surfboard 1: Yellow & Green Striped */}
    <path d="M182 145 C185 130 192 130 195 145 L192 215 C188 220 185 220 182 215 Z" fill="#f5edd8" stroke="#0d3822" strokeWidth="1.5"/>
    <path d="M182 165 L195 165 M182 185 L195 185" stroke="#1e6b3c" strokeWidth="4"/>

    {/* Surfboard 2: Pink & White */}
    <path d="M172 150 C175 138 180 138 183 150 L180 215 C176 220 174 220 172 215 Z" fill="#e8347a" stroke="#0d3822" strokeWidth="1.5"/>
    <line x1="177.5" y1="140" x2="176" y2="215" stroke="#ffffff" strokeWidth="2"/>

    {/* Palm Leaves framing top right */}
    <path d="M210 0 C170 10 130 35 110 60 C140 45 175 25 210 0 Z" fill="#144d2d" stroke="#0d3822" strokeWidth="1.5"/>
    <path d="M210 10 C180 30 150 55 135 85 C160 65 190 40 210 10 Z" fill="#1e6b3c" stroke="#0d3822" strokeWidth="1.5"/>
  </svg>
);

interface Props extends BuilderCardProps {
  id?: string;
}

export default function BuilderCard({
  photoUrl,
  name,
  stack,
  builderTitle,
  builderId,
  location = 'GOA, INDIA',
  cardId = 'builder-card',
  id,
  theme = 'classic',
  stampType = 'builder',
  filter = 'normal',
  zoom = 1,
}: Props) {
  const [qrDataUrl, setQrDataUrl] = useState<string>('');
  const stackItems = stack.split(',').map(s => s.trim()).filter(Boolean).slice(0, 5);

  const stampObj = {
    builder: { top: 'READY TO', main: 'BUILD', bottom: 'TOGETHER' },
    shipping: { top: 'SHIPPING', main: 'GOA', bottom: '2026 🚀' },
    web3: { top: 'CHAIN', main: 'BUILDER', bottom: 'VERIFIED' },
    ai: { top: 'AI HACKER', main: 'MODE', bottom: 'ACTIVE ⚡' },
    vibes: { top: 'BEACH CODE', main: 'VIBES', bottom: 'GOA 🌴' },
  }[stampType] || { top: 'READY TO', main: 'BUILD', bottom: 'TOGETHER' };

  const filterStyle = {
    normal: 'none',
    warm: 'sepia(0.25) contrast(1.1) saturate(1.2)',
    vintage: 'sepia(0.4) contrast(1.15) hue-rotate(-10deg)',
    contrast: 'contrast(1.3) saturate(1.2)',
  }[filter];

  useEffect(() => {
    QRCode.toDataURL('https://hackerhousegoa.com', {
      width: 80,
      margin: 1,
      color: { dark: '#0d3320', light: '#f5edd8' }
    }).then(setQrDataUrl).catch(console.error);
  }, []);

  return (
    <div className={`builder-card theme-${theme}`} id={id || cardId}>
      {/* === HEADER === */}
      <div className="card-header">
        <div className="card-top-label">✦ &nbsp;HH GOA 2026&nbsp; ✦</div>
        <div className="card-hero-title">
          <span className="card-hero-hacker">HACKER</span>
          <div style={{ position: 'relative', display: 'inline-block' }}>
            {/* Sunburst rays behind Goa */}
            <svg width="60" height="40" viewBox="0 0 60 40" fill="none" style={{ position: 'absolute', top: -8, left: -6, pointerEvents: 'none' }}>
              <line x1="30" y1="4" x2="30" y2="0" stroke="#f5c842" strokeWidth="2" strokeLinecap="round" />
              <line x1="12" y1="8" x2="8" y2="4" stroke="#f5c842" strokeWidth="2" strokeLinecap="round" />
              <line x1="48" y1="8" x2="52" y2="4" stroke="#f5c842" strokeWidth="2" strokeLinecap="round" />
            </svg>
            <span className="card-hero-goa">गोवा</span>
          </div>
          <span className="card-hero-house">HOUSE</span>
        </div>
        <div className="card-sub-row">
          <span className="card-sub-text">✦ GOA, INDIA ✦</span>
          <span className="card-sub-text">28–31 OCT 2026</span>
        </div>
      </div>

      {/* === BEACH SCENE WITH PHOTO === */}
      <div className="card-beach-scene">
        {/* Left palm trees, umbrella & chairs */}
        <div className="palm-left-group">
          <PalmLeft />
        </div>

        {/* Right sun, ocean, beach shack, scooter & surfboards */}
        <div className="beach-shack-group">
          <BeachRight />
        </div>

        {/* Centered Photo */}
        <div className="photo-frame-wrapper">
          <div className="photo-frame">
            {photoUrl ? (
              <img
                src={photoUrl}
                alt={name || 'Builder photo'}
                style={{
                  filter: filterStyle,
                  transform: `scale(${zoom})`,
                  transformOrigin: 'center top',
                  transition: 'transform 0.2s ease, filter 0.2s ease',
                }}
                {...(photoUrl.startsWith('http') ? { crossOrigin: 'anonymous' } : {})}
              />
            ) : (
              <div className="photo-placeholder">
                <span>📸</span>
                <span>Your Photo</span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* === BUILDER ID LABEL === */}
      <div className="builder-id-label">
        <div className="builder-id-badge">✦ &nbsp;BUILDER ID&nbsp; ✦</div>
      </div>

      {/* === CARD BOTTOM === */}
      <div className="card-bottom">
        <div className="builder-name">{name || 'YOUR NAME'}</div>
        <div className="divider-dots">· · ✦ · ·</div>
        <div className="builder-title">
          🌴 {builderTitle || 'THE BUILDER'} 🌴
        </div>
        
        <div className="stack-pills">
          {stackItems.length > 0 ? (
            stackItems.map((item, i) => (
              <React.Fragment key={i}>
                <span className="stack-pill">{item.toUpperCase()}</span>
                {i < stackItems.length - 1 && (
                  <span style={{ color: 'var(--hh-yellow)', fontSize: 10, fontWeight: 800 }}>✦</span>
                )}
              </React.Fragment>
            ))
          ) : (
            <span className="stack-pill">YOUR STACK</span>
          )}
        </div>

        <div className="meta-row">
          <div className="meta-item">
            <span className="meta-label">Builder ID</span>
            <span className="meta-value" style={{ fontSize: 10 }}>{builderId}</span>
          </div>
          <div className="meta-item" style={{ alignItems: 'center' }}>
            <span className="meta-label">Build Mode</span>
            <span className="meta-value on-badge">ON ⚡</span>
          </div>
          <div className="meta-item" style={{ alignItems: 'flex-end' }}>
            <span className="meta-label">Location</span>
            <span className="meta-value" style={{ fontSize: 9 }}>{location}</span>
          </div>
        </div>

        {/* Stamp */}
        <div className="stamp">
          <span className="stamp-text">{stampObj.top}</span>
          <span className="stamp-main">{stampObj.main}</span>
          <span className="stamp-text">{stampObj.bottom}</span>
        </div>
      </div>

      {/* === FOOTER === */}
      <div className="card-footer">
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <div className="hh-logo-stamp">
            <span className="hh-logo-text">HH</span>
          </div>
          <div className="waves-row">
            <div className="wave-line" />
            <div className="wave-line" />
            <div className="wave-line" />
          </div>
        </div>
        <div className="footer-center">
          <div className="footer-studio">✦ &nbsp;2:47 PM STUDIO&nbsp; ✦</div>
          <div className="footer-tagline">BUILT FOR BUILDERS</div>
        </div>
        <div className="qr-placeholder">
          {qrDataUrl && <img src={qrDataUrl} alt="QR" />}
        </div>
      </div>
    </div>
  );
}
