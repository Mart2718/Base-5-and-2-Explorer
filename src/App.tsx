/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ArrowRight, 
  RotateCcw, 
  ChevronRight, 
  Scale, 
  Boxes, 
  Calculator,
  ArrowDownLeft,
  Info
} from 'lucide-react';

// --- Types ---

type ConversionMode = 'division' | 'powers';
type TargetBase = 2 | 5;

interface DivisionStep {
  dividend: number;
  divisor: number;
  quotient: number;
  remainder: number;
}

interface PowerStep {
  power: number;
  value: number;
  howMany: number;
  remaining: number;
}

// --- Components ---

const Header = () => (
  <header className="py-12 px-6 max-w-4xl mx-auto text-center">
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <h1 className="text-5xl font-semibold tracking-tight text-slate-900 mb-4 font-sans">
        Base Explorer
      </h1>
      <p className="text-slate-500 text-lg max-w-2xl mx-auto leading-relaxed">
        Master the art of converting decimal numbers to other bases. 
        Learn through visual blocks and two powerful mathematical methods.
      </p>
    </motion.div>
  </header>
);

const BlockVisualizer = ({ value, base }: { value: number; base: TargetBase }) => {
  // Powers for visualization (up to base^3)
  const powers = [Math.pow(base, 3), Math.pow(base, 2), base, 1];
  const labels = base === 5 ? ['Blocks (125)', 'Flats (25)', 'Longs (5)', 'Units (1)'] : ['8s', '4s', '2s', '1s'];
  
  let remaining = value;
  const counts = powers.map(p => {
    const count = Math.floor(remaining / p);
    remaining %= p;
    return count;
  });

  return (
    <div className="math-step-card overflow-hidden">
      <div className="flex items-center gap-2 mb-6 border-b border-slate-50 pb-4">
        <Boxes className="w-5 h-5 text-indigo-600" />
        <h3 className="font-medium text-slate-800">Visual Base {base} Blocks</h3>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {counts.map((count, i) => (
          <div key={i} className="flex flex-col items-center">
            <div className="h-32 w-full flex items-center justify-center mb-4 relative group">
              {/* Abstract Visual Representation */}
              <div className="flex flex-wrap gap-1 justify-center max-w-[120px]">
                {Array.from({ length: Math.min(count, 25) }).map((_, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className={`base-block ${base === 2 ? 'w-4 h-4' : 'w-2 h-2'}`}
                    style={{ 
                      opacity: 1 - (idx * 0.02),
                      backgroundColor: `color-mix(in srgb, var(--color-indigo-600) ${100 - i * 20}%, white)`
                    }}
                  />
                ))}
                {count > 25 && <div className="text-[10px] text-slate-400 font-mono">+{count - 25} more</div>}
                {count === 0 && <div className="text-slate-200 uppercase text-[10px] tracking-widest font-bold">Empty</div>}
              </div>
            </div>
            <div className="text-center">
              <span className="block text-2xl font-mono font-semibold text-slate-900">{count}</span>
              <span className="block text-[10px] uppercase tracking-wider text-slate-400 font-medium">{labels[i]}</span>
            </div>
          </div>
        ))}
      </div>
      
      <div className="mt-8 pt-6 border-t border-slate-50 flex flex-wrap justify-center gap-3">
        {counts.map((count, i) => (
           <div key={i} className="flex items-center gap-1 font-mono text-sm px-3 py-1 bg-slate-50 rounded-full text-slate-600">
              <span className="text-indigo-600 font-bold">{count}</span>
              <span className="opacity-50">×</span>
              <span>{powers[i]}</span>
              {i < counts.length - 1 && <span className="text-slate-300 ml-1 text-xs">+</span>}
           </div>
        ))}
        <div className="font-mono text-sm px-3 py-1 bg-indigo-600 rounded-full text-white font-bold ml-2">
          = {value}
        </div>
      </div>
    </div>
  );
};

const RepeatedDivision = ({ value, base }: { value: number; base: TargetBase }) => {
  const steps = useMemo(() => {
    const result: DivisionStep[] = [];
    let current = value;
    if (current === 0) {
      result.push({ dividend: 0, divisor: base, quotient: 0, remainder: 0 });
    } else {
      while (current > 0) {
        result.push({
          dividend: current,
          divisor: base,
          quotient: Math.floor(current / base),
          remainder: current % base
        });
        current = Math.floor(current / base);
      }
    }
    return result;
  }, [value, base]);

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2 mb-4">
        <Calculator className="w-5 h-5 text-indigo-600" />
        <h3 className="font-medium text-slate-800">Repeated Division Method</h3>
      </div>
      
      <div className="relative">
        {/* Connection Line */}
        <div className="absolute left-6 top-8 bottom-8 w-px bg-slate-100 hidden md:block" />
        
        {steps.map((step, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.1 }}
            className="flex gap-4 items-start mb-6 last:mb-0"
          >
            <div className="w-12 h-12 rounded-full bg-indigo-50 flex items-center justify-center shrink-0 z-10 border-4 border-white">
              <span className="text-indigo-600 font-bold font-mono">{i + 1}</span>
            </div>
            
            <div className="math-step-card flex-1 py-4">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 items-center">
                <div>
                  <div className="text-[10px] uppercase text-slate-400 mb-1">Dividend</div>
                  <div className="text-lg font-mono font-medium">{step.dividend}</div>
                </div>
                <div className="text-slate-300 hidden md:block text-center font-serif italic font-light text-xl">÷ {base} =</div>
                <div>
                  <div className="text-[10px] uppercase text-slate-400 mb-1">Quotient</div>
                  <div className="text-lg font-mono font-medium">{step.quotient}</div>
                </div>
                <div className="bg-indigo-50 p-3 rounded-xl border border-indigo-100">
                  <div className="text-[10px] uppercase text-indigo-400 mb-1 font-bold">Remainder</div>
                  <div className="text-xl font-mono font-bold text-indigo-700">{step.remainder}</div>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
      
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: steps.length * 0.1 + 0.5 }}
        className="mt-8 bg-indigo-900 text-white p-6 rounded-3xl shadow-xl overflow-hidden relative"
      >
        <div className="absolute top-0 right-0 p-4 opacity-10">
          <ArrowDownLeft className="w-24 h-24 stroke-[1]" />
        </div>
        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-3">
            <Info className="w-4 h-4 text-indigo-300" />
            <span className="text-xs uppercase tracking-widest font-semibold text-indigo-200">The Secret Sauce</span>
          </div>
          <h4 className="text-xl mb-4 leading-snug">Read the remainders from <span className="text-indigo-300 underline underline-offset-4 decoration-2">bottom to top</span> to get your final base-{base} number.</h4>
          <div className="flex items-center gap-6">
            <div className="flex flex-col-reverse items-center gap-1 border-r border-indigo-700 pr-6">
              {steps.map((s, i) => (
                <span key={i} className="font-mono text-sm opacity-50">{s.remainder}</span>
              ))}
              <span className="text-[8px] uppercase font-bold text-indigo-400 mt-2">Bottom</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="text-4xl font-mono font-bold tracking-tighter">
                {steps.slice().reverse().map(s => s.remainder).join('')}
                <sub className="text-sm ml-1 opacity-70 italic font-normal">{base}</sub>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

const LargestPowerMethod = ({ value, base }: { value: number; base: TargetBase }) => {
  const steps = useMemo(() => {
    const result: PowerStep[] = [];
    let current = value;
    
    // Find largest power
    let p = 0;
    while (Math.pow(base, p + 1) <= value) {
      p++;
    }

    if (value === 0) {
      result.push({ power: 0, value: 1, howMany: 0, remaining: 0 });
      return result;
    }

    for (let i = p; i >= 0; i--) {
      const pVal = Math.pow(base, i);
      const count = Math.floor(current / pVal);
      const rem = current % pVal;
      result.push({
        power: i,
        value: pVal,
        howMany: count,
        remaining: rem
      });
      current = rem;
    }
    
    return result;
  }, [value, base]);

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2 mb-4">
        <Scale className="w-5 h-5 text-emerald-600" />
        <h3 className="font-medium text-slate-800">Largest Powers Method</h3>
      </div>
      
      <div className="grid gap-3">
        {steps.map((step, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="flex items-stretch gap-3"
          >
            <div className="flex flex-col items-center gap-1 w-16 pt-3 bg-slate-100/50 rounded-2xl border border-slate-100">
              <span className="text-[10px] uppercase font-bold text-slate-400">Power</span>
              <span className="font-mono text-lg font-bold text-slate-600">{base}<sup>{step.power}</sup></span>
              <span className="text-[10px] text-slate-400 mb-2">({step.value})</span>
            </div>
            
            <div className="math-step-card flex-1 py-4 flex items-center justify-between border-l-4 border-l-emerald-500">
              <div className="flex flex-col">
                <span className="text-[10px] uppercase text-slate-400 font-bold mb-1">How many fit?</span>
                <div className="flex items-center gap-2">
                  <span className="text-2xl font-mono font-bold text-slate-900">{step.howMany}</span>
                  <span className="text-xs text-slate-400 italic">× {step.value}</span>
                </div>
              </div>
              
              <div className="text-right">
                <span className="text-[10px] uppercase text-slate-400 font-bold mb-1">Remaining</span>
                <div className="text-lg font-mono text-slate-500">{step.remaining}</div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
      
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: steps.length * 0.1 + 0.5 }}
        className="mt-8 bg-slate-900 text-white p-8 rounded-[2rem] shadow-xl relative overflow-hidden"
      >
        <div className="absolute bottom-0 right-0 p-4 opacity-5 rotate-12">
          <Calculator className="w-48 h-48" />
        </div>
        <div className="relative z-10 text-center">
          <div className="text-[10px] uppercase tracking-widest text-slate-500 font-bold mb-4">Resulting Base {base} Number</div>
          <div className="inline-flex items-center gap-4 bg-white/5 p-4 rounded-3xl border border-white/10 backdrop-blur-sm">
             {steps.map((s, i) => (
                <div key={i} className="flex flex-col items-center">
                  <span className="text-5xl font-mono font-bold tracking-tight text-white">{s.howMany}</span>
                </div>
             ))}
             <sub className="mt-6 text-emerald-400 opacity-80 text-xl italic">{base}</sub>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default function App() {
  const [inputValue, setInputValue] = useState<string>("58");
  const [targetBase, setTargetBase] = useState<TargetBase>(5);
  const [method, setMethod] = useState<ConversionMode>("division");
  
  const decimalValue = parseInt(inputValue) || 0;

  const handleReset = () => {
    setInputValue("0");
  };

  return (
    <div className="min-h-screen pb-24 selection:bg-indigo-100 selection:text-indigo-900">
      <Header />
      
      <main className="max-w-4xl mx-auto px-6 space-y-12">
        {/* Controls Section */}
        <section className="bg-white rounded-[2.5rem] p-8 shadow-xl shadow-slate-200/50 border border-slate-100">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Input */}
            <div className="space-y-4">
              <label className="text-xs uppercase tracking-widest font-bold text-slate-400">
                Decimal Number (Base 10)
              </label>
              <div className="relative group">
                <input 
                  type="number"
                  min="0"
                  max="9999"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  className="w-full text-4xl font-mono font-bold bg-slate-50 border-2 border-transparent focus:border-indigo-500 rounded-2xl p-4 outline-none transition-all duration-300"
                />
                <button 
                  onClick={handleReset}
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-2 hover:bg-slate-200 rounded-lg transition-colors text-slate-400"
                >
                  <RotateCcw className="w-5 h-5" />
                </button>
              </div>
            </div>
            
            {/* Base Selector */}
            <div className="space-y-4">
              <label className="text-xs uppercase tracking-widest font-bold text-slate-400">
                Target Base
              </label>
              <div className="flex bg-slate-50 p-1 rounded-2xl border border-slate-100">
                <button 
                  onClick={() => setTargetBase(5)}
                  className={`flex-1 py-3 rounded-xl font-bold transition-all ${targetBase === 5 ? 'bg-white shadow-sm text-indigo-600 border border-slate-100' : 'text-slate-400 hover:text-slate-600'}`}
                >
                  Base 5
                </button>
                <button 
                  onClick={() => setTargetBase(2)}
                  className={`flex-1 py-3 rounded-xl font-bold transition-all ${targetBase === 2 ? 'bg-white shadow-sm text-indigo-600 border border-slate-100' : 'text-slate-400 hover:text-slate-600'}`}
                >
                  Base 2
                </button>
              </div>
            </div>

            {/* Method Selector */}
            <div className="space-y-4">
              <label className="text-xs uppercase tracking-widest font-bold text-slate-400">
                Solution Approach
              </label>
              <div className="flex bg-slate-50 p-1 rounded-2xl border border-slate-100">
                <button 
                  onClick={() => setMethod('division')}
                  className={`flex-1 py-3 rounded-xl font-bold transition-all ${method === 'division' ? 'bg-white shadow-sm text-indigo-600 border border-slate-100' : 'text-slate-400 hover:text-slate-600'}`}
                >
                  Division
                </button>
                <button 
                  onClick={() => setMethod('powers')}
                  className={`flex-1 py-3 rounded-xl font-bold transition-all ${method === 'powers' ? 'bg-white shadow-sm text-indigo-600 border border-slate-100' : 'text-slate-400 hover:text-slate-600'}`}
                >
                  Powers
                </button>
              </div>
            </div>
          </div>

          <div className="mt-12 flex items-center justify-between p-6 bg-indigo-50/50 rounded-3xl border border-indigo-100/30">
            <div className="flex items-center gap-4">
              <div className="bg-white p-3 rounded-2xl shadow-sm border border-slate-100">
                <span className="text-2xl font-mono font-bold text-slate-900">{decimalValue || 0}</span>
                <sub className="text-xs font-bold text-slate-400 ml-1">10</sub>
              </div>
              <ArrowRight className="w-5 h-5 text-indigo-300" />
              <div className="bg-white p-3 rounded-2xl shadow-sm border border-slate-100">
                <span className="text-2xl font-mono font-bold text-indigo-600">
                  {decimalValue.toString(targetBase)}
                </span>
                <sub className="text-xs font-bold text-indigo-400 ml-1 decoration-none">{targetBase}</sub>
              </div>
            </div>
            <div className="hidden sm:block text-slate-400 font-medium italic text-sm">
              Exploring conversion from base-10 to base-{targetBase}...
            </div>
          </div>
        </section>

        {/* Visualization Section */}
        <BlockVisualizer value={decimalValue} base={targetBase} />

        {/* Method Section */}
        <div className="relative">
          <AnimatePresence mode="wait">
             <motion.div
              key={method + targetBase + decimalValue}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.4 }}
             >
                {method === 'division' ? (
                  <RepeatedDivision value={decimalValue} base={targetBase} />
                ) : (
                  <LargestPowerMethod value={decimalValue} base={targetBase} />
                )}
             </motion.div>
          </AnimatePresence>
        </div>
      </main>

      {/* Educational Footer Tips */}
      <footer className="mt-24 border-t border-slate-100 py-12 px-6">
        <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-8">
          <div className="space-y-4">
            <h4 className="font-bold text-slate-800 flex items-center gap-2">
              <ChevronRight className="w-4 h-4 text-indigo-500" />
              Why Base 10?
            </h4>
            <p className="text-sm text-slate-500 leading-relaxed">
              Our standard number system is base 10 because humans have ten fingers! In base 10, the spaces represent powers of 10 (1, 10, 100, 1000).
            </p>
          </div>
          <div className="space-y-4">
            <h4 className="font-bold text-slate-800 flex items-center gap-2">
              <ChevronRight className="w-4 h-4 text-indigo-500" />
              The "How Many" Approach
            </h4>
            <p className="text-sm text-slate-500 leading-relaxed">
              Think of it as filling jars. If you have 58 marbles and base-5 jars (sizes 25, 5, 1), you first find the biggest jar size that fits (25). How many 25s fit in 58? Two! Then we look at what's left.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
