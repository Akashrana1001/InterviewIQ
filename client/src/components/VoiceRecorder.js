import React, { useState, useEffect } from 'react';
import { Mic, MicOff } from 'lucide-react';

const VoiceRecorder = ({ onTranscript, disabled }) => {
  const [isRecording, setIsRecording] = useState(false);
  const [recognition, setRecognition] = useState(null);

  useEffect(() => {
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      const recognitionInstance = new SpeechRecognition();
      recognitionInstance.continuous = true;
      recognitionInstance.interimResults = true;
      recognitionInstance.lang = 'en-US';

      recognitionInstance.onresult = (event) => {
        let finalTranscript = '';
        for (let i = event.resultIndex; i < event.results.length; ++i) {
          if (event.results[i].isFinal) {
            finalTranscript += event.results[i][0].transcript;
          }
        }
        if (finalTranscript) {
          onTranscript(finalTranscript);
        }
      };

      setRecognition(recognitionInstance);
    } else {
      console.warn('Web Speech API not supported in this browser.');
    }
  }, [onTranscript]);

  const toggleRecording = () => {
    if (disabled) return;

    if (isRecording) {
      recognition?.stop();
    } else {
      recognition?.start();
    }
    setIsRecording(!isRecording);
  };

  return (
    <button
      onClick={toggleRecording}
      className={`btn ${isRecording ? 'btn-danger' : 'btn-secondary'}`}
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '0.5rem',
        backgroundColor: isRecording ? '#ef4444' : '#e2e8f0',
        color: isRecording ? 'white' : 'black'
      }}
      disabled={!recognition || disabled}
    >
      {isRecording ? <MicOff size={20} /> : <Mic size={20} />}
      {isRecording ? 'Stop Recording' : 'Voice Answer'}
    </button>
  );
};

export default VoiceRecorder;
