import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { BlogContent } from './components/BlogContent';
import { AiAssistant } from './components/AiAssistant';

function App() {
  // Initialize theme from system preference or local storage if we were using it
  const [isDark, setIsDark] = useState(true);

  const toggleTheme = () => setIsDark(!isDark);

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);

  return (
    <div className="min-h-screen flex flex-col transition-colors duration-300">
      {/* Background Gradients */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className={`absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-indigo-100/40 via-white to-white dark:from-indigo-950/20 dark:via-slate-950 dark:to-slate-950 transition-colors duration-500`}></div>
      </div>

      <div className="relative z-10 flex flex-col min-h-screen">
        <Header isDark={isDark} toggleTheme={toggleTheme} />
        
        <BlogContent />
        
        <AiAssistant />
        
        <footer className="mt-auto border-t border-slate-200 dark:border-slate-800 py-8 bg-slate-50/80 dark:bg-slate-950/80 backdrop-blur-sm transition-colors duration-300">
          <div className="container mx-auto px-4 text-center">
            <p className="text-slate-500 dark:text-slate-400 text-sm">
              © {new Date().getFullYear()} DeployWizard. Built with React, Tailwind & Gemini.
            </p>
          </div>
        </footer>
      </div>
    </div>
  );
}

export default App;