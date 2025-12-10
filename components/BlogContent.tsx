import React from 'react';
import { StepCard } from './StepCard';
import { Step } from '../types';
import { Terminal, Github, AlertTriangle, FileWarning, RefreshCw, Search } from 'lucide-react';

const steps: Step[] = [
  {
    id: 1,
    title: "Prepare Your Repository",
    description: "Initialize git in your project folder, commit your changes, and push them to your remote GitHub repository. Make sure your project is clean and ready.",
    code: `git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/yourusername/reponame.git
git push -u origin main`,
    note: "Replace 'yourusername' and 'reponame' with your actual details."
  },
  {
    id: 2,
    title: "Configure Vite",
    description: "Open your vite.config.ts file. You need to set the base path to match your repository name so assets load correctly on GitHub Pages.",
    language: "typescript",
    code: `import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  base: "/reponame/", // 👈 Add this line (must match your repo name)
})`
  },
  {
    id: 3,
    title: "Update package.json - Homepage",
    description: "Add the 'homepage' field to your package.json. This tells GitHub Pages where the app will live.",
    language: "json",
    code: `{
  "name": "my-react-app",
  "private": true,
  "version": "0.0.0",
  "homepage": "https://yourusername.github.io/reponame/", 
  "type": "module",
  ...
}`
  },
  {
    id: 4,
    title: "Update package.json - Scripts",
    description: "Add predeploy and deploy scripts. The predeploy script ensures your app is built fresh before every deployment.",
    language: "json",
    code: `"scripts": {
  "dev": "vite",
  "build": "tsc && vite build",
  "preview": "vite preview",
  "predeploy": "npm run build", 
  "deploy": "gh-pages -d dist"
}`
  },
  {
    id: 5,
    title: "Install gh-pages",
    description: "Install the gh-pages package as a developer dependency. This utility handles pushing the build folder to a gh-pages branch.",
    code: "npm install gh-pages --save-dev"
  },
  {
    id: 6,
    title: "Deploy!",
    description: "Run the deploy command. This will build your project and push the 'dist' folder to a 'gh-pages' branch on GitHub.",
    code: "npm run deploy",
    note: "After this, go to your Repository Settings > Pages on GitHub and ensure the source is set to the 'gh-pages' branch."
  }
];

const troubleshootingItems = [
  {
    icon: <Search className="w-5 h-5 text-amber-500" />,
    title: "404 Errors (Blank Page)",
    problem: "You see a white screen and console errors saying 'Failed to load resource'.",
    solution: "Ensure you set `base: '/reponame/'` in `vite.config.ts`. The leading and trailing slashes are crucial."
  },
  {
    icon: <FileWarning className="w-5 h-5 text-amber-500" />,
    title: "Routing 404s on Refresh",
    problem: "Navigating to a sub-route works, but refreshing the page gives a GitHub 404 error.",
    solution: "GitHub Pages doesn't support SPA routing natively. Switch to `HashRouter` in your React app or use the 404.html redirect hack."
  },
  {
    icon: <Terminal className="w-5 h-5 text-amber-500" />,
    title: "Permission Denied (403)",
    problem: "Error: spawn git EACCES or Permission denied when running the deploy script.",
    solution: "Check your git permissions. On Windows, try running the terminal as Administrator. On Mac/Linux, you might need to fix npm permissions."
  },
  {
    icon: <RefreshCw className="w-5 h-5 text-amber-500" />,
    title: "Site Not Updating",
    problem: "You pushed code but the live site shows the old version.",
    solution: "Hard refresh your browser (Ctrl+Shift+R). Also check the 'Actions' tab in your GitHub repo to see if the deployment workflow is still running."
  }
];

export const BlogContent: React.FC = () => {
  return (
    <main className="w-full max-w-4xl mx-auto px-4 sm:px-6 py-8 md:py-20 flex-grow" id="tutorial">
      <div className="text-center mb-12 md:mb-16 animate-fade-in">
        <div className="inline-flex items-center justify-center p-2 bg-indigo-50 dark:bg-indigo-500/10 rounded-full mb-4 ring-1 ring-indigo-200 dark:ring-indigo-500/30 transition-colors">
          <Terminal size={14} className="text-indigo-600 dark:text-indigo-400 mr-2" />
          <span className="text-xs md:text-sm font-medium text-indigo-700 dark:text-indigo-300">DevOps Tutorial</span>
        </div>
        <h1 className="text-3xl md:text-5xl font-bold tracking-tight text-slate-900 dark:text-white mb-4 md:mb-6 leading-tight">
          How to Deploy React to <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-cyan-500 dark:from-indigo-400 dark:to-cyan-400">GitHub Pages</span>
        </h1>
        <p className="text-base md:text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed">
          A step-by-step guide to hosting your Vite & TypeScript React application for free using GitHub Pages.
        </p>
      </div>

      <div className="bg-white/80 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 sm:p-6 md:p-10 shadow-xl shadow-slate-200/50 dark:shadow-black/20 backdrop-blur-sm transition-colors duration-300">
        <div className="space-y-2">
          {steps.map((step, index) => (
            <StepCard 
              key={step.id} 
              step={step} 
              isLast={index === steps.length - 1} 
            />
          ))}
        </div>
      </div>

      {/* Troubleshooting Section */}
      <div id="troubleshooting" className="mt-16 md:mt-24 pt-10 border-t border-slate-200 dark:border-slate-800 transition-colors">
         <div className="flex flex-col sm:flex-row items-start sm:items-center mb-6 md:mb-8">
            <div className="p-2 bg-amber-100 dark:bg-amber-500/10 rounded-lg sm:mr-4 mb-3 sm:mb-0 border border-amber-200 dark:border-amber-500/20">
               <AlertTriangle className="h-6 w-6 text-amber-600 dark:text-amber-500" />
            </div>
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white">Troubleshooting</h2>
              <p className="text-sm md:text-base text-slate-600 dark:text-slate-400 mt-1">Common issues and how to fix them</p>
            </div>
         </div>
         <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
            {troubleshootingItems.map((item, idx) => (
              <div key={idx} className="bg-white/60 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 p-5 md:p-6 rounded-xl hover:border-indigo-300 dark:hover:border-slate-700 hover:shadow-lg dark:hover:shadow-indigo-500/5 transition-all duration-300 group">
                 <div className="flex items-center mb-4">
                    <div className="shrink-0 p-2 bg-slate-100 dark:bg-slate-800 rounded-lg group-hover:bg-slate-200 dark:group-hover:bg-slate-700 transition-colors">
                      {item.icon}
                    </div>
                    <h3 className="ml-3 text-base md:text-lg font-semibold text-slate-800 dark:text-slate-200 group-hover:text-indigo-600 dark:group-hover:text-white transition-colors">{item.title}</h3>
                 </div>
                 
                 <div className="space-y-3">
                   <div>
                     <span className="text-xs font-bold text-slate-500 dark:text-slate-500 uppercase tracking-wider">Problem</span>
                     <p className="text-slate-700 dark:text-slate-400 text-sm mt-1">{item.problem}</p>
                   </div>
                   <div className="bg-slate-50 dark:bg-slate-950/50 p-3 rounded-lg border border-slate-200 dark:border-slate-800/50">
                     <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-wider block mb-1">Solution</span>
                     <p className="text-slate-700 dark:text-slate-300 text-sm">{item.solution}</p>
                   </div>
                 </div>
              </div>
            ))}
         </div>
      </div>

      <div className="mt-12 md:mt-16 p-6 md:p-8 rounded-2xl bg-gradient-to-br from-indigo-900 to-slate-900 border border-indigo-800 dark:border-slate-700 text-center shadow-xl">
        <Github className="h-10 w-10 md:h-12 md:w-12 text-white mx-auto mb-4" />
        <h2 className="text-xl md:text-2xl font-bold text-white mb-2">Check your Live Site</h2>
        <p className="text-indigo-200 text-sm md:text-base mb-6">
          Deployment usually takes 1-2 minutes. Visit your repository settings if it doesn't appear immediately.
        </p>
        <a 
          href="https://github.com" 
          target="_blank" 
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-sm md:text-base font-medium rounded-lg text-indigo-700 bg-white hover:bg-indigo-50 transition-colors shadow-lg hover:shadow-white/20"
        >
          Go to GitHub
        </a>
      </div>
    </main>
  );
};