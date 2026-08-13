import { useState, useCallback } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import UploadStep from './components/UploadStep';
import FormStep from './components/FormStep';
import CardPreview from './components/CardPreview';
import CountdownTimer from './components/CountdownTimer';
import RealisticPalmTree from './components/RealisticPalmTree';
import BrightSun from './components/BrightSun';
import { beachAudio } from './utils/audio';
import { generateBuilderId } from './utils/generateBuilderId';
import { generateBuilderTitle } from './utils/generateBuilderTitle';
import './styles/globals.css';
import './App.css';

type Step = 'landing' | 'upload' | 'form' | 'card';

interface FormData {
  name: string;
  stack: string;
  builderTitle: string;
  location: string;
}

const slideVariants = {
  enter: (dir: number) => ({ x: dir > 0 ? 80 : -80, opacity: 0 }),
  center: { x: 0, opacity: 1 },
  exit: (dir: number) => ({ x: dir > 0 ? -80 : 80, opacity: 0 }),
};

function FloatingParticle({ style }: { style: React.CSSProperties }) {
  return (
    <motion.div
      className="particle"
      style={style}
      animate={{ y: [-10, 10, -10], opacity: [0.4, 0.8, 0.4], rotate: [0, 360] }}
      transition={{ repeat: Infinity, duration: 4 + Math.random() * 4, ease: 'easeInOut', delay: Math.random() * 3 }}
    />
  );
}

export default function App() {
  const [step, setStep] = useState<Step>('landing');
  const [direction, setDirection] = useState(1);
  const [photoUrl, setPhotoUrl] = useState('');
  const [isAudioPlaying, setIsAudioPlaying] = useState(false);
  const [formData, setFormData] = useState<FormData>({
    name: '', stack: '', builderTitle: '', location: 'GOA, INDIA'
  });
  const [builderId] = useState(() => generateBuilderId());

  const toggleAudio = () => {
    const active = beachAudio.toggle();
    setIsAudioPlaying(active);
  };

  const goTo = (next: Step, dir = 1) => {
    setDirection(dir);
    setStep(next);
  };

  const handlePhotoSelected = useCallback((url: string) => {
    setPhotoUrl(url);
    goTo('form', 1);
  }, []);

  const handleFormChange = useCallback((data: FormData) => {
    setFormData(data);
  }, []);

  const handleFormSubmit = () => {
    if (!formData.builderTitle) {
      setFormData(prev => ({ ...prev, builderTitle: generateBuilderTitle(prev.stack) }));
    }
    goTo('card', 1);
  };

  const handleReset = () => {
    setPhotoUrl('');
    setFormData({ name: '', stack: '', builderTitle: '', location: 'GOA, INDIA' });
    goTo('upload', -1);
  };

  const particles = Array.from({ length: 18 }, (_, i) => ({
    id: i,
    style: {
      position: 'fixed' as const,
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 100}%`,
      fontSize: `${10 + Math.random() * 14}px`,
      zIndex: 0,
      pointerEvents: 'none' as const,
    },
    emoji: ['🌴', '⚡', '🌊', '☀️', '🌺', '✨', '🏄', '🦜'][i % 8],
  }));

  const [mousePos, setMousePos] = useState({ x: 500, y: 300 });

  const handleMouseMove = (e: React.MouseEvent) => {
    setMousePos({ x: e.clientX, y: e.clientY });
  };

  const steps: Step[] = ['upload', 'form', 'card'];
  const currentStepIdx = steps.indexOf(step);

  return (
    <div className="app-shell" onMouseMove={handleMouseMove}>
      {/* Dynamic mouse spotlight glow */}
      <div
        className="mouse-spotlight"
        style={{
          left: `${mousePos.x}px`,
          top: `${mousePos.y}px`,
        }}
      />

      {/* Animated background */}
      <div className="app-bg">
        <div className="bg-gradient-1" />
        <div className="bg-gradient-2" />
        <div className="bg-grid" />

        {/* Bright Glowing Sun in Sky */}
        <BrightSun />

        {/* Swaying Realistic Palm Trees - Left Side */}
        <div className="swaying-palm palm-bg-left1">
          <RealisticPalmTree width={260} height={460} opacity={0.85} />
        </div>
        <div className="swaying-palm palm-bg-left2">
          <RealisticPalmTree width={200} height={360} opacity={0.65} trunkColor="#784b25" leafColor2="#298048" />
        </div>

        {/* Swaying Realistic Palm Trees - Right Side */}
        <div className="swaying-palm palm-bg-right1">
          <RealisticPalmTree width={280} height={480} opacity={0.85} flipX />
        </div>
        <div className="swaying-palm palm-bg-right2">
          <RealisticPalmTree width={210} height={380} opacity={0.65} flipX trunkColor="#784b25" leafColor2="#298048" />
        </div>

        {/* Moving Sea Water Waves at Bottom */}
        <div className="ocean-waves-container">
          <div className="wave-layer wave-layer-1">
            <svg viewBox="0 0 1200 120" preserveAspectRatio="none">
              <path d="M0,0 C150,90 350,-40 500,45 C650,130 900,10 1200,50 L1200,120 L0,120 Z" fill="rgba(26, 92, 53, 0.45)" />
            </svg>
          </div>
          <div className="wave-layer wave-layer-2">
            <svg viewBox="0 0 1200 120" preserveAspectRatio="none">
              <path d="M0,30 C200,100 450,10 600,60 C800,110 1000,20 1200,40 L1200,120 L0,120 Z" fill="rgba(13, 56, 34, 0.6)" />
            </svg>
          </div>
          <div className="wave-layer wave-layer-3">
            <svg viewBox="0 0 1200 120" preserveAspectRatio="none">
              <path d="M0,50 C300,-10 550,80 800,20 C1000,70 1100,30 1200,60 L1200,120 L0,120 Z" fill="rgba(245, 200, 66, 0.12)" />
            </svg>
          </div>
        </div>
      </div>

      {/* Floating emojis */}
      {particles.map(p => (
        <FloatingParticle key={p.id} style={{ ...p.style, content: p.emoji }}>
        </FloatingParticle>
      ))}

      {/* Main content */}
      <div className="app-content">
        {/* Header */}
        <motion.header
          className="app-header"
          initial={{ y: -40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 300, damping: 24 }}
        >
          <div className="header-logo">
            <span className="header-hh">HH</span>
            <span className="header-goa">गोवा</span>
          </div>
          <div className="header-title-group">
            <h1 className="header-title">Builder ID Generator</h1>
            <p className="header-subtitle">HH Goa 2026 · 28–31 Oct · Goa, India</p>
          </div>
          
          <div className="header-right-widgets">
            <CountdownTimer />

            <button
              className={`sound-btn ${isAudioPlaying ? 'active' : ''}`}
              onClick={toggleAudio}
              title={isAudioPlaying ? 'Mute Beach Waves' : 'Play Beach Waves Sound'}
            >
              <span>{isAudioPlaying ? '🔊' : '🔇'}</span>
              <span className="sound-text">{isAudioPlaying ? 'Waves ON' : 'Waves'}</span>
            </button>

            <div className="header-badge">
              <span>🏖️</span> Free
            </div>
          </div>
        </motion.header>

        {/* Step indicator */}
        {step !== 'landing' && (
          <motion.div
            className="step-indicator"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            {['📸 Upload', '✍️ Details', '🎨 Your Card'].map((label, idx) => (
              <div key={idx} className={`step-dot-wrapper ${idx <= currentStepIdx ? 'active' : ''}`}>
                <div className={`step-dot ${idx === currentStepIdx ? 'current' : idx < currentStepIdx ? 'done' : ''}`}>
                  {idx < currentStepIdx ? '✓' : idx + 1}
                </div>
                <span className="step-dot-label">{label}</span>
                {idx < 2 && <div className={`step-line ${idx < currentStepIdx ? 'done' : ''}`} />}
              </div>
            ))}
          </motion.div>
        )}

        {/* Step content */}
        <div className="step-content-wrapper">
          <AnimatePresence mode="wait" custom={direction}>
            {step === 'landing' && (
              <motion.div
                key="landing"
                className="landing"
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ type: 'spring', stiffness: 280, damping: 26 }}
              >
                <div className="landing-card">
                  <motion.div
                    className="landing-emoji"
                    animate={{ y: [0, -12, 0], rotate: [-5, 5, -5] }}
                    transition={{ repeat: Infinity, duration: 3, ease: 'easeInOut' }}
                  >
                    🏖️
                  </motion.div>
                  <h2 className="landing-headline">
                    Get Your<br />
                    <span className="landing-gradient">Builder ID Card</span>
                  </h2>
                  <p className="landing-body">
                    Upload a photo, add your details, and get a<br />
                    <strong>shareable HH Goa 2026 Builder ID</strong> in seconds.
                  </p>
                  <div className="landing-tags">
                    <span className="landing-tag">⚡ Instant</span>
                    <span className="landing-tag">📱 Mobile-ready</span>
                    <span className="landing-tag">🔒 No signup</span>
                    <span className="landing-tag">💾 Download PNG</span>
                  </div>
                  <motion.button
                    className="cta-btn"
                    onClick={() => goTo('upload', 1)}
                    whileHover={{ scale: 1.05, boxShadow: '0 20px 60px rgba(232,52,122,0.5)' }}
                    whileTap={{ scale: 0.96 }}
                  >
                    <span>Create My Builder Card</span>
                    <motion.span animate={{ x: [0, 5, 0] }} transition={{ repeat: Infinity, duration: 1.2 }}>→</motion.span>
                  </motion.button>
                  <p className="landing-fine">No login. No email. Just your card.</p>
                </div>

                {/* Sample card preview on landing */}
                <div className="landing-sample">
                  <motion.div
                    className="sample-card-wrapper"
                    animate={{ y: [0, -8, 0], rotateZ: [-1, 1, -1] }}
                    transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }}
                    style={{ transformOrigin: 'center' }}
                  >
                    <div className="sample-card">
                      <div className="sample-header">
                        <div className="sample-top-label">♦ HH GOA 2026 ♦</div>
                        <div className="sample-big-title">
                          <span className="s-hacker">HACKER</span>
                          <span className="s-goa">गोवा</span>
                          <span className="s-house">HOUSE</span>
                        </div>
                      </div>
                      <div className="sample-beach">
                        <div className="sample-sun" />
                        <div className="sample-photo-ring">
                          <div className="sample-photo">📸</div>
                        </div>
                      </div>
                      <div className="sample-id-label">♦ BUILDER ID ♦</div>
                      <div className="sample-bottom">
                        <div className="sample-name">YOUR NAME</div>
                        <div className="sample-role">🌴 THE BUILDER EXTRAORDINAIRE 🌴</div>
                        <div className="sample-pills">
                          <span>AI</span><span>♦</span><span>REACT</span><span>♦</span><span>PYTHON</span>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            )}

            {step === 'upload' && (
              <motion.div
                key="upload"
                className="step-panel"
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ type: 'spring', stiffness: 280, damping: 26 }}
              >
                <div className="step-intro">
                  <h2 className="step-title">Upload Your Photo</h2>
                  <p className="step-desc">Portrait, selfie, landscape — we handle it all.</p>
                </div>
                <UploadStep onPhotoSelected={handlePhotoSelected} />
              </motion.div>
            )}

            {step === 'form' && (
              <motion.div
                key="form"
                className="step-panel"
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ type: 'spring', stiffness: 280, damping: 26 }}
              >
                <div className="step-intro">
                  <h2 className="step-title">Fill Your Details</h2>
                  <p className="step-desc">Takes 10 seconds — your card is ready after this.</p>
                </div>
                <FormStep
                  photoUrl={photoUrl}
                  initialData={formData}
                  onChange={handleFormChange}
                  onSubmit={handleFormSubmit}
                />
                <button className="back-btn" onClick={() => goTo('upload', -1)}>← Back</button>
              </motion.div>
            )}

            {step === 'card' && (
              <motion.div
                key="card"
                className="step-panel"
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ type: 'spring', stiffness: 280, damping: 26 }}
              >
                <div className="step-intro">
                  <h2 className="step-title">Your Builder Card 🎉</h2>
                  <p className="step-desc">Download it, share it, own it.</p>
                </div>
                <CardPreview
                  data={{
                    photoUrl,
                    name: formData.name,
                    stack: formData.stack,
                    builderTitle: formData.builderTitle,
                    builderId,
                    location: formData.location,
                  }}
                  onReset={handleReset}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Footer */}
        <motion.footer
          className="app-footer"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
        >
          <span>#FrameInGoa</span>
          <span>·</span>
          <span>HH Goa 2026</span>
          <span>·</span>
          <span>28–31 Oct, Goa, India</span>
        </motion.footer>
      </div>
    </div>
  );
}
