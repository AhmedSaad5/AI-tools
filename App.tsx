
import React, { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { ImageUploader } from './components/ImageUploader';
import { ResultView } from './components/ResultView';
import { editImage } from './services/geminiService';

const App: React.FC = () => {
  const [originalImage, setOriginalImage] = useState<string | null>(null);
  const [mimeType, setMimeType] = useState<string>('');
  const [editedImage, setEditedImage] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleImageUpload = (base64: string, type: string) => {
    setOriginalImage(base64);
    setMimeType(type);
    setEditedImage(null);
    setError(null);
  };

  const handleProcess = async () => {
    if (!originalImage) return;

    setIsProcessing(true);
    setError(null);

    try {
      // The user specifically asked to "complete hair"
      const prompt = "Please complete the hair in this photo to make it look full, natural, and well-groomed. Address any thinning areas specifically at the top of the head while maintaining the natural texture and style of the existing hair.";
      
      const result = await editImage(originalImage, mimeType, prompt);
      if (result) {
        setEditedImage(result);
      } else {
        setError("Failed to generate edited image. The AI might have had trouble with this specific request.");
      }
    } catch (err) {
      console.error(err);
      setError("An unexpected error occurred during processing.");
    } finally {
      setIsProcessing(false);
    }
  };

  const reset = () => {
    setOriginalImage(null);
    setEditedImage(null);
    setError(null);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col">
      <Header />
      
      <main className="flex-1 container mx-auto px-4 py-8 md:py-12">
        <div className="max-w-4xl mx-auto space-y-8">
          {!originalImage ? (
            <div className="text-center space-y-6 animate-fadeIn">
              <h2 className="text-3xl md:text-4xl font-bold text-slate-800 tracking-tight">
                Enhance Your Portrait Instantly
              </h2>
              <p className="text-slate-600 text-lg max-w-2xl mx-auto">
                Upload your photo and let our AI seamlessly complete your hair, fixing thinning spots and restoring a full, natural look.
              </p>
              <ImageUploader onUpload={handleImageUpload} />
            </div>
          ) : (
            <div className="animate-slideUp">
              <ResultView 
                original={originalImage} 
                edited={editedImage} 
                isProcessing={isProcessing} 
                onProcess={handleProcess}
                onReset={reset}
                error={error}
              />
            </div>
          )}
        </div>
      </main>

      <footer className="border-t border-slate-200 py-6 text-center text-slate-500 text-sm">
        <p>© 2024 HairRestorer AI. Powered by Gemini 2.5.</p>
      </footer>
    </div>
  );
};

export default App;
