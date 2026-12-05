import { useState, useCallback } from 'react';

export function useClipboard(timeout = 2000) {
  const [hasCopied, setHasCopied] = useState(false);

  const copy = useCallback((text: string) => {
    if (!navigator.clipboard) {
      // Fallback
      const textArea = document.createElement('textarea');
      textArea.value = text;
      document.body.appendChild(textArea);
      textArea.select();
      try {
        document.execCommand('copy');
        setHasCopied(true);
        setTimeout(() => setHasCopied(false), timeout);
      } catch (err) {
        console.error('Copy fallback failed:', err);
      }
      document.body.removeChild(textArea);
      return;
    }

    navigator.clipboard.writeText(text).then(() => {
      setHasCopied(true);
      setTimeout(() => setHasCopied(false), timeout);
    }).catch(err => {
      console.error('Clipboard copy failed:', err);
    });
  }, [timeout]);

  return { hasCopied, copy };
}
