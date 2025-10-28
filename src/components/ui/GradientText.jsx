import { motion } from 'framer-motion';
import { cn } from '../../utils/cn';

export const GradientText = ({ children, animate = false, className = '' }) => {
  const textClass = cn(
    'bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent',
    className
  );

  if (animate) {
    return (
      <motion.span
        className={textClass}
        animate={{
          backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: 'linear',
        }}
        style={{ backgroundSize: '200% auto' }}
      >
        {children}
      </motion.span>
    );
  }

  return <span className={textClass}>{children}</span>;
};
