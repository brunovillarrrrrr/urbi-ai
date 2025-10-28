import { motion } from 'framer-motion';
import { cn } from '../../utils/cn';

export const AnimatedCard = ({ children, delay = 0, className = '', ...props }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay }}
      whileHover={{ y: -5 }}
      className={cn(
        'bg-background-card rounded-xl border border-primary/10 hover:border-primary/40 transition-all duration-300 overflow-hidden shadow-lg hover:shadow-2xl hover:shadow-primary/20',
        className
      )}
      {...props}
    >
      {children}
    </motion.div>
  );
};
