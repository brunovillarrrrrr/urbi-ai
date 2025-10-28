import { cn } from '../../utils/cn';

export const Card = ({ children, className = '', ...props }) => {
  return (
    <div
      className={cn(
        'bg-background-card rounded-xl border border-primary/10 hover:border-primary/40 transition-all duration-300 overflow-hidden transform hover:scale-[1.02] hover:shadow-2xl hover:shadow-primary/20',
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
};

export const CardHeader = ({ children, className = '', ...props }) => {
  return (
    <div className={cn('px-6 py-4 border-b border-primary/10', className)} {...props}>
      {children}
    </div>
  );
};

export const CardBody = ({ children, className = '', ...props }) => {
  return (
    <div className={cn('px-6 py-4', className)} {...props}>
      {children}
    </div>
  );
};

export const CardFooter = ({ children, className = '', ...props }) => {
  return (
    <div className={cn('px-6 py-4 border-t border-primary/10', className)} {...props}>
      {children}
    </div>
  );
};
