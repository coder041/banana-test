import React from 'react';
import { motion } from 'framer-motion';
import './Tile.css';

interface TileProps {
  title: string;
  description: string;
  icon?: string | React.ReactNode;
  selected?: boolean;
  onClick?: () => void;
  recommended?: boolean;
  className?: string;
}

export const Tile: React.FC<TileProps> = ({
  title,
  description,
  icon,
  selected = false,
  onClick,
  recommended = false,
  className = '',
}) => {
  return (
    <motion.div
      className={`tile ${selected ? 'tile-selected' : ''} ${onClick ? 'tile-clickable' : ''} ${className}`}
      onClick={onClick}
      whileHover={onClick ? { 
        y: -4,
        transition: { 
          duration: 0.3,
          ease: [0.4, 0, 0.2, 1] // Apple's standard easing
        }
      } : {}}
      whileTap={onClick ? { 
        y: -1,
        scale: 0.98,
        transition: { 
          duration: 0.1,
          ease: [0.4, 0, 0.2, 1]
        }
      } : {}}
      transition={{ 
        duration: 0.3,
        ease: [0.4, 0, 0.2, 1]
      }}
    >
      {recommended && (
        <motion.div
          className="tile-badge"
          initial={{ opacity: 0, scale: 0.8, y: -4 }}
          animate={{ 
            opacity: 1, 
            scale: 1,
            y: 0
          }}
          transition={{ 
            duration: 0.5,
            delay: 0.2,
            type: 'spring',
            stiffness: 300,
            damping: 20,
            ease: [0.4, 0, 0.2, 1]
          }}
        >
          <motion.span
            animate={{
              opacity: [1, 0.3, 1],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          >
            Recommended
          </motion.span>
        </motion.div>
      )}
      {icon && (
        <motion.div 
          className="tile-icon"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{
            duration: 0.4,
            delay: 0.1,
            ease: [0.4, 0, 0.2, 1]
          }}
        >
          {typeof icon === 'string' ? (
            <motion.span 
              className="tile-icon-emoji"
              whileHover={{ scale: 1.1 }}
              transition={{ duration: 0.2, ease: [0.4, 0, 0.2, 1] }}
            >
              {icon}
            </motion.span>
          ) : (
            icon
          )}
        </motion.div>
      )}
      <div className="tile-content">
        <h3 className="tile-title">{title}</h3>
        <p className="tile-description">{description}</p>
      </div>
      {selected && (
        <motion.div
          className="tile-check"
          initial={{ scale: 0, opacity: 0, rotate: -180 }}
          animate={{ 
            scale: 1, 
            opacity: 1,
            rotate: 0
          }}
          transition={{ 
            type: 'spring', 
            stiffness: 400, 
            damping: 20,
            delay: 0.15,
            ease: [0.4, 0, 0.2, 1]
          }}
        >
          <svg 
            width="20" 
            height="20" 
            viewBox="0 0 20 20" 
            fill="none"
            style={{ display: 'block' }}
          >
            <circle 
              cx="10" 
              cy="10" 
              r="10" 
              fill="var(--color-primary)"
            />
            <path 
              d="M6 10L9 13L14 7" 
              stroke="white" 
              strokeWidth="2" 
              strokeLinecap="round" 
              strokeLinejoin="round"
            />
          </svg>
        </motion.div>
      )}
    </motion.div>
  );
};

