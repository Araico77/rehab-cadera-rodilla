import { useCallback, useEffect, useRef, useState } from 'react';

/**
 * Hook para mantener la pantalla activa durante el entrenamiento (Wake Lock API).
 */
export function useWakeLock(active = false) {
  const [isLocked, setIsLocked] = useState(false);
  const [supported] = useState(() => typeof navigator !== 'undefined' && 'wakeLock' in navigator);
  const sentinelRef = useRef(null);

  const requestLock = useCallback(async () => {
    if (!supported) return;
    try {
      sentinelRef.current = await navigator.wakeLock.request('screen');
      setIsLocked(true);
      sentinelRef.current.addEventListener('release', () => {
        setIsLocked(false);
      });
    } catch {
      setIsLocked(false);
    }
  }, [supported]);

  const releaseLock = useCallback(async () => {
    try {
      if (sentinelRef.current) {
        await sentinelRef.current.release();
        sentinelRef.current = null;
      }
    } catch {
      // Ignorar errores de liberación
    } finally {
      setIsLocked(false);
    }
  }, []);

  useEffect(() => {
    if (active) {
      requestLock();
    } else {
      releaseLock();
    }

    const handleVisibility = () => {
      if (document.visibilityState === 'visible' && active) {
        requestLock();
      }
    };

    document.addEventListener('visibilitychange', handleVisibility);
    return () => {
      document.removeEventListener('visibilitychange', handleVisibility);
      releaseLock();
    };
  }, [active, requestLock, releaseLock]);

  return { supported, isLocked, requestLock, releaseLock };
}
