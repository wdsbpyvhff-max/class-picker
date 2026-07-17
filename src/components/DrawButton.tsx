import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';

interface DrawButtonProps {
  onClick: () => void;
  disabled?: boolean;
  isDrawing: boolean;
}

export const DrawButton: React.FC<DrawButtonProps> = ({ onClick, disabled, isDrawing }) => {
  return (
    <motion.button
      onClick={onClick}
      disabled={disabled || isDrawing}
      className={`
        relative w-64 h-64 rounded-full
        bg-gradient-to-br from-primary to-blue-600
        shadow-2xl
        flex flex-col items-center justify-center gap-4
        transition-all duration-300
        ${disabled || isDrawing
          ? 'opacity-60 cursor-not-allowed'
          : 'hover:scale-105 hover:shadow-3xl active:scale-95 cursor-pointer'
        }
      `}
      whileHover={!disabled && !isDrawing ? { scale: 1.05 } : {}}
      whileTap={!disabled && !isDrawing ? { scale: 0.95 } : {}}
    >
      {/* Pulse rings */}
      {!disabled && !isDrawing && (
        <>
          <div className="absolute inset-0 rounded-full border-4 border-primary/30 pulse-ring" />
          <div className="absolute inset-0 rounded-full border-4 border-primary/20 pulse-ring" style={{ animationDelay: '0.5s' }} />
        </>
      )}

      {/* Icon */}
      <motion.div
        animate={isDrawing ? { rotate: 360 } : { rotate: 0 }}
        transition={isDrawing ? { duration: 0.5, repeat: Infinity, ease: 'linear' } : {}}
      >
        <Sparkles size={80} className="text-white" />
      </motion.div>

      {/* Text */}
      <span className="text-2xl font-bold text-white">
        {isDrawing ? '抽取中...' : '开始抽取'}
      </span>

      {/* Gradient overlay */}
      <div className="absolute inset-0 rounded-full bg-gradient-to-t from-transparent to-white/10" />
    </motion.button>
  );
};