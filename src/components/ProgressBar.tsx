import { motion } from 'motion/react';

interface ProgressBarProps {
  currentStep: number;
  totalSteps: number;
}

export const ProgressBar = ({ currentStep, totalSteps }: ProgressBarProps) => {
  const progress = (currentStep / totalSteps) * 100;

  return (
    <div className="w-full max-w-2xl mx-auto mb-12 px-4">
      <div className="flex justify-between mb-3">
        <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
          Step {currentStep} of {totalSteps}
        </span>
        <span className="text-xs font-bold uppercase tracking-wider text-premium-accent">
          {Math.round(progress)}% Complete
        </span>
      </div>
      <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
        <motion.div
          className="h-full bg-premium-accent"
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.5, ease: "easeInOut" }}
        />
      </div>
    </div>
  );
};
