
import React from 'react';
import { MicrophoneIcon, StopIcon } from './Icons';

interface RecorderUIProps {
  isRecording: boolean;
  recordingTime: number;
  onStart: () => void;
  onStop: () => void;
}

const formatTime = (timeInSeconds: number): string => {
  const minutes = Math.floor(timeInSeconds / 60).toString().padStart(2, '0');
  const seconds = (timeInSeconds % 60).toString().padStart(2, '0');
  return `${minutes}:${seconds}`;
};

export const RecorderUI: React.FC<RecorderUIProps> = ({ isRecording, recordingTime, onStart, onStop }) => {
  const buttonAction = isRecording ? onStop : onStart;
  const buttonLabel = isRecording ? 'Stop Recording' : 'Start Recording';
  const ButtonIcon = isRecording ? StopIcon : MicrophoneIcon;

  return (
    <div className="flex flex-col items-center justify-center space-y-6 text-center w-full">
      <div className="relative">
        {isRecording && (
          <div className="absolute -inset-4 bg-red-500/30 rounded-full animate-pulse"></div>
        )}
        <button
          onClick={buttonAction}
          className={`relative w-24 h-24 rounded-full flex items-center justify-center transition-all duration-300 ease-in-out shadow-lg focus:outline-none focus:ring-4 focus:ring-opacity-50 ${
            isRecording
              ? 'bg-red-600 hover:bg-red-700 focus:ring-red-400'
              : 'bg-cyan-500 hover:bg-cyan-600 focus:ring-cyan-300'
          }`}
          aria-label={buttonLabel}
        >
          <ButtonIcon className="w-10 h-10 text-white" />
        </button>
      </div>
      <div className="w-full text-center">
        <p className="text-4xl font-mono tracking-wider text-white tabular-nums">
          {formatTime(recordingTime)}
        </p>
        <p className="text-gray-400 mt-1">
          {isRecording ? 'Recording in progress...' : 'Press the button to start recording'}
        </p>
      </div>
    </div>
  );
};
