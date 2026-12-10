export type SpeechResult = 'spoken' | 'muted' | 'unsupported';

export function isSpeechSupported(): boolean {
  return (
    typeof window !== 'undefined' &&
    'speechSynthesis' in window &&
    typeof window.SpeechSynthesisUtterance !== 'undefined'
  );
}

export function stopSpeech(): void {
  if (isSpeechSupported()) {
    try {
      window.speechSynthesis.cancel();
    } catch {
      // Ignore browser-specific cancel errors
    }
  }
}

export function speakPortuguese(
  text: string,
  audioEnabled: boolean,
  onStart?: () => void,
  onEnd?: () => void
): SpeechResult {
  if (!audioEnabled) {
    return 'muted';
  }
  if (!isSpeechSupported()) {
    return 'unsupported';
  }

  try {
    window.speechSynthesis.cancel();
    const utterance = new window.SpeechSynthesisUtterance(text);
    utterance.lang = 'pt-BR';
    utterance.rate = 0.88;
    utterance.pitch = 1.0;

    const voices = window.speechSynthesis.getVoices();
    const ptBrVoice =
      voices.find((v) => v.lang.toLowerCase() === 'pt-br') ||
      voices.find((v) => v.lang.toLowerCase().startsWith('pt'));
    if (ptBrVoice) {
      utterance.voice = ptBrVoice;
    }

    if (onStart) {
      utterance.onstart = onStart;
    }
    if (onEnd) {
      utterance.onend = onEnd;
      utterance.onerror = onEnd;
    }

    window.speechSynthesis.speak(utterance);
    return 'spoken';
  } catch {
    onEnd?.();
    return 'unsupported';
  }
}
