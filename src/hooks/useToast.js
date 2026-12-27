import { useCallback, useEffect, useRef, useState } from 'react';

export function useToast(duration = 1900) {
  const [toast, setToast] = useState({ message: '', visible: false });
  const timer = useRef(null);

  const showMessage = useCallback((message) => {
    clearTimeout(timer.current);
    setToast({ message, visible: true });
    timer.current = setTimeout(
      () => setToast({ message, visible: false }),
      duration
    );
  }, [duration]);

  useEffect(() => () => clearTimeout(timer.current), []);

  return [toast, showMessage];
}
