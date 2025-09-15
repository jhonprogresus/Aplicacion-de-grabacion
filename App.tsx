
import React, { useState, useCallback } from 'react';
import { transcribeAudio } from './services/geminiService';
import { useAudioRecorder } from './hooks/useAudioRecorder';
import { RecorderUI } from './components/RecorderUI';
import { TranscriptionDisplay } from './components/TranscriptionDisplay';
import { AppState } from './types';
import { LogoIcon } from './components/Icons';

const App: React.FC = () => {
  const [appState, setAppState] = useState<AppState>(AppState.IDLE);
  const [transcription, setTranscription] = useState<string>('');
  const [error, setError] = useState<string | null>(null);

  const {
    isRecording,
    recordingTime,
    startRecording,
    stopRecording,
  } = useAudioRecorder({
    onStop: async (audioBlob) => {
      if (!audioBlob) {
        setError('Failed to capture audio. Please try again.');
        setAppState(AppState.IDLE);
        return;
      }
      setAppState(AppState.TRANSCRIBING);
      setError(null);
      setTranscription('');
      try {
        const result = await transcribeAudio(audioBlob);
        setTranscription(result);
        setAppState(AppState.DONE);
      } catch (err) {
        console.error(err);
        const errorMessage = err instanceof Error ? err.message : 'An unknown error occurred during transcription.';
        setError(`Transcription failed: ${errorMessage}`);
        setAppState(AppState.ERROR);
      }
    },
    onError: (err) => {
      setError(err.message);
      setAppState(AppState.ERROR);
    }
  });
  
  const handleStartRecording = useCallback(() => {
    startRecording();
    setAppState(AppState.RECORDING);
  }, [startRecording]);
  
  const handleReset = useCallback(() => {
    setAppState(AppState.IDLE);
    setTranscription('');
    setError(null);
  }, []);

  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center p-4 font-sans bg-gradient-to-br from-gray-900 to-slate-800">
      <div className="w-full max-w-2xl mx-auto flex flex-col items-center justify-center space-y-8">
        <header className="text-center">
          <div className="flex items-center justify-center gap-3 mb-2">
            <LogoIcon className="w-10 h-10 text-cyan-400"/>
            <h1 className="text-4xl font-bold tracking-tight text-white">Gemini Transcriber</h1>
          </div>
          <p className="text-lg text-gray-400">Record. Transcribe. Done.</p>
        </header>

        <main className="w-full bg-gray-800/50 backdrop-blur-sm rounded-2xl shadow-2xl p-6 md:p-8 flex flex-col items-center justify-center min-h-[400px]">
          {appState === AppState.IDLE && (
            <RecorderUI
              isRecording={isRecording}
              recordingTime={recordingTime}
              onStart={handleStartRecording}
              onStop={() => {}} // onStop is handled by the hook's onStop callback
            />
          )}

          {appState === AppState.RECORDING && (
            <RecorderUI
              isRecording={isRecording}
              recordingTime={recordingTime}
              onStart={() => {}} // Should not be callable
              onStop={stopRecording}
            />
          )}
          
          {(appState === AppState.TRANSCRIBING || appState === AppState.DONE || appState === AppState.ERROR) && (
            <TranscriptionDisplay
              appState={appState}
              transcription={transcription}
              error={error}
              onReset={handleReset}
            />
          )}
        </main>
        
        <footer className="text-center text-gray-500 text-sm">
          <p>Powered by Google Gemini. For personal use only.</p>
        </footer>
      </div>
    </div>
  );
};

export default App;
