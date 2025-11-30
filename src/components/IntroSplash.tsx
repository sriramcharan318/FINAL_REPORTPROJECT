import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

interface IntroSplashProps {
  duration?: number;
  onFinish?: () => void;
}

const IntroSplash: React.FC<IntroSplashProps> = ({ duration = 2000, onFinish }) => {
  const [progress, setProgress] = useState<number>(0);

  useEffect(() => {
    const start = Date.now();
    const timer = setInterval(() => {
      const elapsed = Date.now() - start;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(pct);
      if (pct >= 100) {
        clearInterval(timer);
        // play exit animation before finishing
        setTimeout(() => {
          try { localStorage.setItem('introShown', 'true'); } catch(e) {}
          onFinish?.();
        }, 350);
      }
    }, 30);
    return () => clearInterval(timer);
  }, [duration, onFinish]);

  const closeNow = () => {
    try { localStorage.setItem('introShown', 'true'); } catch(e) {}
    onFinish?.();
  };

  return (
    <motion.div animate={{ opacity: 1 }} initial={{ opacity: 1 }} className="fixed inset-0 z-50 flex items-center justify-center">
      <motion.div animate={{ opacity: 0.8 }} initial={{ opacity: 0 }} transition={{ duration: 0.4 }} className="absolute inset-0 bg-black/60 backdrop-blur-sm"></motion.div>
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.45 }}
        className="bg-white rounded-2xl shadow-2xl w-[90%] max-w-3xl overflow-hidden"
      >
        <div className="flex items-center gap-3 px-4 py-3 bg-gray-100">
          <div className="flex gap-2 items-center">
            <span className="w-3 h-3 rounded-full bg-red-400"/>
            <span className="w-3 h-3 rounded-full bg-yellow-400"/>
            <span className="w-3 h-3 rounded-full bg-green-400"/>
          </div>
            <div className="flex-1 mx-4 bg-white/80 border border-gray-200 rounded-md h-8 flex items-center px-3 text-sm text-gray-600">
              <span className="overflow-hidden whitespace-nowrap text-[14px]">{`propertyvalue.local/home`.slice(0, Math.round((progress / 100) * 28))}</span>
              <span className="ml-1 text-gray-400">{progress < 100 ? '|' : ''}</span>
            </div>
          <button onClick={closeNow} className="text-sm text-gray-600 hover:text-gray-800">Skip</button>
        </div>

        <div className="p-8 flex items-center gap-6">
          <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }} transition={{ delay: 0.1, duration: 0.4 }} className="flex-initial w-24 h-24 rounded-lg bg-gradient-to-br from-blue-600 to-green-500 flex items-center justify-center text-white text-2xl font-bold shadow-lg">
            PV+
          </motion.div>

          <div className="flex-1">
            <motion.h3 initial={{ y: 8, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.2 }} className="text-2xl font-bold text-gray-800 mb-2">Welcome to PropertyValue+</motion.h3>
            <motion.p initial={{ y: 8, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.35 }} className="text-gray-600 mb-4">Ideas to enhance your home’s value — tailored for Indian middle-class homes.</motion.p>

            <div className="w-full bg-gray-200 h-3 rounded-full overflow-hidden">
              <motion.div
                style={{ width: `${progress}%` }}
                transition={{ ease: 'linear' }}
                className="h-full bg-gradient-to-r from-blue-600 to-green-400"
              />
            </div>
            <div className="text-xs text-gray-500 mt-2">Loading… {progress}%</div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default IntroSplash;

