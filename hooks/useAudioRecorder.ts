import { useState, useRef, useEffect, useCallback } from 'react';

interface UseAudioRecorderProps {
  onStop: (audioBlob: Blob | null) => void;
  onError: (error: Error) => void;
}

export const useAudioRecorder = ({ onStop, onError }: UseAudioRecorderProps) => {
  const [isRecording, setIsRecording] = useState(false);
  const [recordingTime, setRecordingTime] = useState(0);
  const mediaRecorder = useRef<MediaRecorder | null>(null);
  const audioChunks = useRef<Blob[]>([]);
  // Fix: The return type of setInterval in the browser is `number`, not `NodeJS.Timeout`.
  const timerInterval = useRef<number | null>(null);

  const startTimer = useCallback(() => {
    timerInterval.current = setInterval(() => {
      setRecordingTime(prevTime => prevTime + 1);
    }, 1000);
  }, []);

  const stopTimer = useCallback(() => {
    if (timerInterval.current) {
      clearInterval(timerInterval.current);
      timerInterval.current = null;
    }
  }, []);
  
  const cleanup = useCallback(() => {
    stopTimer();
    if (mediaRecorder.current && mediaRecorder.current.state !== 'inactive') {
      mediaRecorder.current.stop();
    }
    mediaRecorder.current = null;
    audioChunks.current = [];
  }, [stopTimer]);
  
  useEffect(() => {
    return () => {
      cleanup();
    };
  }, [cleanup]);

  const startRecording = useCallback(async () => {
    if (isRecording) return;

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      setIsRecording(true);
      setRecordingTime(0);
      startTimer();
      audioChunks.current = [];
      
      const recorder = new MediaRecorder(stream);
      mediaRecorder.current = recorder;

      recorder.addEventListener("dataavailable", event => {
        audioChunks.current.push(event.data);
      });

      recorder.addEventListener("stop", () => {
        const audioBlob = new Blob(audioChunks.current, { type: 'audio/webm' });
        onStop(audioBlob);
        stream.getTracks().forEach(track => track.stop()); // Release microphone
        cleanup();
      });

      recorder.addEventListener("error", (event) => {
        const mediaRecorderError = (event as ErrorEvent).error;
        console.error("MediaRecorder error:", mediaRecorderError);
        onError(new Error(`Recording failed: ${mediaRecorderError.message}`));
        setIsRecording(false);
        cleanup();
      });
      
      recorder.start();

    } catch (err) {
      console.error("Error accessing microphone:", err);
      if (err instanceof Error) {
        if (err.name === 'NotAllowedError') {
          onError(new Error("Microphone permission was denied. Please allow microphone access in your browser settings."));
        } else {
          onError(new Error(`Could not start recording: ${err.message}`));
        }
      } else {
        onError(new Error("An unknown error occurred while trying to access the microphone."));
      }
      setIsRecording(false);
    }
  }, [isRecording, onStop, onError, startTimer, cleanup]);

  const stopRecording = useCallback(() => {
    if (!isRecording || !mediaRecorder.current) return;
    
    mediaRecorder.current.stop();
    setIsRecording(false);
    stopTimer();
  }, [isRecording, stopTimer]);

  return { isRecording, recordingTime, startRecording, stopRecording };
};
