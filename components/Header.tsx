import React, { useState } from 'react';
import { Rocket, Github, Sun, Moon, Menu, X } from 'lucide-react';

interface HeaderProps {
  isDark: boolean;
  toggleTheme: () => void;
}

export const Header: React.FC<HeaderProps> = ({ isDark, toggleTheme }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const closeMenu = () => setIsMobileMenuOpen(false);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-950/80 backdrop-blur supports-[backdrop-filter]:bg-white/60 dark:supports-[backdrop-filter]:bg-slate-950/60 transition-colors duration-300">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center space-x-2 z-50">
          <div className="bg-indigo-600 p-1.5 rounded-lg shadow-md shadow-indigo-500/20">
            <Rocket className="text-white h-5 w-5" />
          </div>
          <span className="font-bold text-lg tracking-tight text-slate-900 dark:text-white">DeployWizard</span>
        </div>
        
        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center space-x-8">
          <nav className="flex items-center space-x-6">
            <a href="#tutorial" className="text-sm font-medium text-slate-600 hover:text-indigo-600 dark:text-slate-300 dark:hover:text-white transition-colors">Tutorial</a>
            <a href="#troubleshooting" className="text-sm font-medium text-slate-600 hover:text-indigo-600 dark:text-slate-300 dark:hover:text-white transition-colors">Troubleshooting</a>
          </nav>

          <div className="flex items-center space-x-3 pl-4 border-l border-slate-200 dark:border-slate-800">
             <button
              onClick={toggleTheme}
              className="p-2 rounded-full text-slate-500 hover:text-indigo-600 hover:bg-slate-100 dark:text-slate-400 dark:hover:text-white dark:hover:bg-slate-800 transition-all"
              aria-label="Toggle theme"
            >
              {isDark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </button>

            <a 
              href="https://github.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center space-x-2 text-sm font-medium text-slate-600 hover:text-indigo-600 dark:text-slate-400 dark:hover:text-white transition-colors"
            >
              <Github className="h-5 w-5" />
              <span className="inline">GitHub</span>
            </a>
          </div>
        </div>

        {/* Mobile Menu Button */}
        <button 
          className="md:hidden p-2 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors z-50"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Menu Drawer */}
      <div 
        className={`fixed inset-0 z-40 bg-white dark:bg-slate-950 md:hidden pt-20 px-6 transform transition-transform duration-300 ease-in-out ${
          isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <nav className="flex flex-col space-y-6 text-lg">
          <a 
            href="#tutorial" 
            onClick={closeMenu}
            className="font-medium text-slate-900 dark:text-white border-b border-slate-100 dark:border-slate-800 pb-4"
          >
            Tutorial
          </a>
          <a 
            href="#troubleshooting" 
            onClick={closeMenu}
            className="font-medium text-slate-900 dark:text-white border-b border-slate-100 dark:border-slate-800 pb-4"
          >
            Troubleshooting
          </a>
          
          <div className="flex items-center justify-between pt-2">
            <span className="text-slate-600 dark:text-slate-400">Appearance</span>
            <button
              onClick={toggleTheme}
              className="flex items-center space-x-2 px-4 py-2 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white"
            >
              {isDark ? (
                <>
                  <Moon className="h-4 w-4" />
                  <span className="text-sm">Dark</span>
                </>
              ) : (
                <>
                  <Sun className="h-4 w-4" />
                  <span className="text-sm">Light</span>
                </>
              )}
            </button>
          </div>

          <a 
            href="https://github.com" 
            target="_blank" 
            rel="noopener noreferrer"
            onClick={closeMenu}
            className="flex items-center space-x-3 font-medium text-indigo-600 dark:text-indigo-400 pt-4"
          >
            <Github className="h-5 w-5" />
            <span>View on GitHub</span>
          </a>
        </nav>
      </div>
    </header>
  );
};