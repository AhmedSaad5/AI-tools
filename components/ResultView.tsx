
import React from 'react';

interface ResultViewProps {
  original: string;
  edited: string | null;
  isProcessing: boolean;
  onProcess: () => void;
  onReset: () => void;
  error: string | null;
}

export const ResultView: React.FC<ResultViewProps> = ({ 
  original, 
  edited, 
  isProcessing, 
  onProcess, 
  onReset,
  error 
}) => {
  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row gap-8 items-start justify-center">
        {/* Original Image Card */}
        <div className="w-full md:w-1/2 flex flex-col items-center">
          <div className="w-full bg-white rounded-2xl shadow-lg border border-slate-200 overflow-hidden relative">
             <div className="absolute top-4 left-4 z-10">
              <span className="bg-slate-900/60 backdrop-blur-md text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">Original</span>
            </div>
            <img 
              src={`data:image/png;base64,${original}`} 
              alt="Original" 
              className="w-full h-auto object-cover aspect-square"
            />
          </div>
        </div>

        {/* Process/Result Card */}
        <div className="w-full md:w-1/2 flex flex-col items-center">
          <div className="w-full bg-white rounded-2xl shadow-lg border border-slate-200 overflow-hidden relative min-h-[300px] flex flex-col">
            <div className="absolute top-4 left-4 z-10">
              <span className="bg-indigo-600 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">AI Result</span>
            </div>
            
            {isProcessing ? (
              <div className="flex-1 flex flex-col items-center justify-center p-12 space-y-4">
                <div className="relative">
                   <div className="w-16 h-16 border-4 border-indigo-200 border-t-indigo-600 rounded-full animate-spin"></div>
                   <div className="absolute inset-0 flex items-center justify-center">
                      <i className="fa-solid fa-sparkles text-indigo-400 text-xl animate-pulse"></i>
                   </div>
                </div>
                <div className="text-center">
                  <p className="text-slate-800 font-semibold text-lg">Enhancing Hair...</p>
                  <p className="text-slate-500 text-sm">Gemini is carefully filling in the details.</p>
                </div>
              </div>
            ) : edited ? (
              <img 
                src={edited} 
                alt="Edited" 
                className="w-full h-auto object-cover aspect-square animate-fadeIn"
              />
            ) : (
              <div className="flex-1 flex flex-col items-center justify-center p-12 text-center space-y-6">
                <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center">
                  <i className="fa-solid fa-magic-wand-sparkles text-slate-400 text-2xl"></i>
                </div>
                <div>
                  <p className="text-slate-600">Ready to transform your photo?</p>
                  <p className="text-slate-400 text-sm mt-1">Our AI will intelligently restore thinning hair.</p>
                </div>
                <button 
                  onClick={onProcess}
                  className="px-8 py-3 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-700 transition-all shadow-md active:scale-95"
                >
                  Start Magic Restoration
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 rounded-xl p-4 flex items-center space-x-3 text-red-700">
          <i className="fa-solid fa-circle-exclamation"></i>
          <span className="text-sm font-medium">{error}</span>
        </div>
      )}

      <div className="flex flex-col sm:flex-row justify-center items-center gap-4 py-4">
        {edited && (
          <a 
            href={edited} 
            download="restored-hair.png"
            className="w-full sm:w-auto px-6 py-3 bg-slate-900 text-white rounded-xl font-bold hover:bg-slate-800 transition-all shadow-md text-center flex items-center justify-center gap-2"
          >
            <i className="fa-solid fa-download"></i>
            Download Result
          </a>
        )}
        <button 
          onClick={onReset}
          className="w-full sm:w-auto px-6 py-3 border-2 border-slate-200 text-slate-600 rounded-xl font-bold hover:bg-slate-100 transition-all text-center"
        >
          Try Another Photo
        </button>
      </div>
    </div>
  );
};
