import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { generateBuilderTitle } from '../utils/generateBuilderTitle';

interface FormData {
  name: string;
  stack: string;
  builderTitle: string;
  location: string;
}

interface FormStepProps {
  photoUrl: string;
  initialData: FormData;
  onChange: (data: FormData) => void;
  onSubmit: () => void;
}

const PRESET_STACKS = ['AI', 'Python', 'React', 'Next.js', 'Web3', 'Rust', 'Fullstack', 'Design', 'Solidity', 'Mobile'];

export default function FormStep({ photoUrl, initialData, onChange, onSubmit }: FormStepProps) {
  const [data, setData] = useState<FormData>(initialData);
  const [titleLocked, setTitleLocked] = useState(false);

  const update = (key: keyof FormData, val: string) => {
    const next = { ...data, [key]: val };
    if (key === 'stack' && !titleLocked) {
      next.builderTitle = generateBuilderTitle(val);
    }
    setData(next);
    onChange(next);
  };

  const togglePresetStack = (tag: string) => {
    const currentTags = data.stack.split(',').map(s => s.trim()).filter(Boolean);
    let nextTags: string[];
    if (currentTags.includes(tag)) {
      nextTags = currentTags.filter(t => t !== tag);
    } else {
      if (currentTags.length >= 5) return;
      nextTags = [...currentTags, tag];
    }
    const newStackStr = nextTags.join(', ');
    update('stack', newStackStr);
  };

  const handleTitleChange = (val: string) => {
    setTitleLocked(true);
    update('builderTitle', val);
  };

  const regenerateTitle = () => {
    setTitleLocked(false);
    const newTitle = generateBuilderTitle(data.stack);
    const next = { ...data, builderTitle: newTitle };
    setData(next);
    onChange(next);
  };

  useEffect(() => {
    if (!data.builderTitle && data.stack) {
      const t = generateBuilderTitle(data.stack);
      const next = { ...data, builderTitle: t };
      setData(next);
      onChange(next);
    }
  }, []);

  const isValid = data.name.trim().length >= 2;
  const activeTags = data.stack.split(',').map(s => s.trim()).filter(Boolean);

  const containerVariants = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.08 } }
  };
  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { type: 'spring' as const, stiffness: 300, damping: 24 } }
  };

  return (
    <div className="form-step">
      {/* Mini photo preview */}
      <motion.div className="form-photo-preview" initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}>
        <img src={photoUrl} alt="preview" />
        <div className="photo-preview-check">✓</div>
      </motion.div>

      <motion.div className="form-fields" variants={containerVariants} initial="hidden" animate="show">
        <motion.div className="form-group" variants={itemVariants}>
          <label className="form-label">
            <span className="label-icon">👤</span> Full Name <span className="label-required">*</span>
          </label>
          <input
            className="form-input"
            type="text"
            placeholder="e.g. Sidharth Mishra"
            value={data.name}
            onChange={e => update('name', e.target.value)}
            maxLength={40}
            autoFocus
          />
        </motion.div>

        <motion.div className="form-group" variants={itemVariants}>
          <label className="form-label">
            <span className="label-icon">⚡</span> Tech Stack / Role
          </label>
          <input
            className="form-input"
            type="text"
            placeholder="e.g. AI, Python, React, Next.js"
            value={data.stack}
            onChange={e => update('stack', e.target.value)}
            maxLength={80}
          />
          {/* Quick preset chips */}
          <div className="preset-chips">
            {PRESET_STACKS.map((tag) => {
              const isSelected = activeTags.includes(tag);
              return (
                <button
                  key={tag}
                  type="button"
                  className={`preset-chip ${isSelected ? 'selected' : ''}`}
                  onClick={() => togglePresetStack(tag)}
                >
                  {isSelected ? '✓ ' : '+ '}{tag}
                </button>
              );
            })}
          </div>
          <span className="form-hint">Tap chips to add/remove, or type custom tags</span>
        </motion.div>

        <motion.div className="form-group" variants={itemVariants}>
          <label className="form-label">
            <span className="label-icon">🏷️</span> Builder Title
            <button className="regen-btn" type="button" onClick={regenerateTitle} title="Generate new title">
              🎲 Regenerate
            </button>
          </label>
          <input
            className="form-input title-input"
            type="text"
            placeholder="THE AI ALCHEMIST"
            value={data.builderTitle}
            onChange={e => handleTitleChange(e.target.value)}
            maxLength={40}
          />
          <span className="form-hint">Auto-generated from your stack — edit freely</span>
        </motion.div>

        <motion.div className="form-group" variants={itemVariants}>
          <label className="form-label">
            <span className="label-icon">📍</span> Location
          </label>
          <input
            className="form-input"
            type="text"
            placeholder="GOA, INDIA"
            value={data.location}
            onChange={e => update('location', e.target.value)}
            maxLength={30}
          />
        </motion.div>

        <motion.button
          className={`generate-btn ${isValid ? 'active' : 'disabled'}`}
          variants={itemVariants}
          onClick={isValid ? onSubmit : undefined}
          whileHover={isValid ? { scale: 1.02, boxShadow: '0 12px 40px rgba(245,200,66,0.5)' } : {}}
          whileTap={isValid ? { scale: 0.97 } : {}}
        >
          <span>✨ Generate My Builder Card</span>
          <motion.span
            animate={{ x: [0, 5, 0] }}
            transition={{ repeat: Infinity, duration: 1.2 }}
          >→</motion.span>
        </motion.button>
      </motion.div>
    </div>
  );
}
