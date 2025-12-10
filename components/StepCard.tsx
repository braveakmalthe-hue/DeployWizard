import React from 'react';
import { Step } from '../types';
import { CodeBlock } from './CodeBlock';

interface StepCardProps {
  step: Step;
  isLast: boolean;
}

export const StepCard: React.FC<StepCardProps> = ({ step, isLast }) => {
  return (
    <div className="relative pl-8 sm:pl-10 md:pl-12 py-6 group">
      {/* Timeline Line */}
      {!isLast && (
        <div 
          className="absolute left-[11px] sm:left-[11px] md:left-[19px] top-6 bottom-0 w-0.5 bg-slate-200 dark:bg-slate-800 group-hover:bg-indigo-300 dark:group-hover:bg-indigo-900/50 transition-colors" 
          aria-hidden="true"
        />
      )}
      
      {/* Number Badge */}
      <div className="absolute left-0 top-6 flex h-6 w-6 md:h-10 md:w-10 items-center justify-center rounded-full border-2 border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs md:text-sm font-bold text-slate-500 dark:text-slate-300 group-hover:border-indigo-500 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors shadow-sm z-10">
        {step.id}
      </div>

      <div className="flex flex-col space-y-2 md:space-y-3">
        <h3 className="text-lg md:text-xl font-semibold text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-300 transition-colors">
          {step.title}
        </h3>
        <p className="text-sm md:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
          {step.description}
        </p>
        
        {step.code && (
          <div className="w-full max-w-[calc(100vw-4rem)] md:max-w-none">
             <CodeBlock code={step.code} language={step.language} filename={step.language === 'json' ? 'package.json' : step.language === 'typescript' ? 'vite.config.ts' : 'Terminal'} />
          </div>
        )}

        {step.note && (
          <div className="mt-2 p-3 rounded-lg bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-900/50 text-amber-800 dark:text-amber-200 text-xs md:text-sm flex items-start">
            <span className="mr-2 mt-0.5">💡</span>
            <span>{step.note}</span>
          </div>
        )}
      </div>
    </div>
  );
};