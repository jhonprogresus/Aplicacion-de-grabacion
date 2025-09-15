
import React, { useState } from 'react';
import { AppState } from '../types';
import { CheckIcon, ClipboardIcon, ErrorIcon, RefreshIcon } from './Icons';

interface TranscriptionDisplayProps {
  appState: AppState;
  transcription: string;
  error: string | null;
  onReset: () => void;
}

const LoadingIndicator: React.FC = () => (
  <div className="flex flex-col items-center justify-center space-y-4 text-center">
    <div className="w-16 h-16 border-4 border-cyan-400 border-dashed rounded-full animate-spin"></div>
    <h2 className="text-2xl font-semibold text-white">Transcribing Audio...</h2>
    <p className="text-gray-400 max-w-sm">
      This may take a few moments depending on the length of your recording. Please don't close this window.
    </p>
  </div>
);

const ErrorDisplay: React.FC<{ error: string; onReset: () => void }> = ({ error, onReset }) => (
  <div className="flex flex-col items-center justify-center space-y-4 text-center">
    <ErrorIcon className="w-16 h-16 text-red-500" />
    <h2 className="text-2xl font-semibold text-red-400">An Error Occurred</h2>
    <p className="text-gray-300 bg-red-900/50 p-3 rounded-lg max-w-md">{error}</p>
    <button
      onClick={onReset}
      className="flex items-center gap-2 px-6 py-3 bg-gray-600 hover:bg-gray-700 rounded-lg font-semibold transition-colors duration-200"
    >
      <RefreshIcon className="w-5 h-5" />
      Try Again
    </button>
  </div>
);

const ResultDisplay: React.FC<{ transcription: string; onReset: () => void }> = ({ transcription, onReset }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(transcription);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="w-full h-full flex flex-col space-y-4">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-semibold text-white">Transcription Result</h2>
        <div className="flex items-center gap-2">
           <button
            onClick={handleCopy}
            className="flex items-center gap-2 px-4 py-2 bg-gray-700 hover:bg-gray-600 rounded-lg font-medium text-sm transition-colors duration-200"
          >
            {copied ? <CheckIcon className="w-5 h-5 text-green-400"/> : <ClipboardIcon className="w-5 h-5"/>}
            {copied ? 'Copied!' : 'Copy'}
          </button>
          <button
            onClick={onReset}
            className="flex items-center gap-2 px-4 py-2 bg-cyan-600 hover:bg-cyan-700 rounded-lg font-medium text-sm transition-colors duration-200"
          >
            <RefreshIcon className="w-5 h-5"/>
            New Recording
          </button>
        </div>
      </div>
      <div className="prose prose-invert bg-gray-900/50 p-4 rounded-lg max-h-[50vh] overflow-y-auto w-full">
        {transcription.split('\n').map((line, index) => (
          <p key={index} className="text-gray-300">{line}</p>
        ))}
      </div>
    </div>
  );
};

export const TranscriptionDisplay: React.FC<TranscriptionDisplayProps> = ({ appState, transcription, error, onReset }) => {
  switch (appState) {
    case AppState.TRANSCRIBING:
      return <LoadingIndicator />;
    case AppState.ERROR:
      return <ErrorDisplay error={error || 'An unknown error occurred.'} onReset={onReset} />;
    case AppState.DONE:
      return <ResultDisplay transcription={transcription} onReset={onReset} />;
    default:
      return null;
  }
};
