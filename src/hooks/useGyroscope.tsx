import { useState, useEffect, useCallback } from 'react';

interface GyroscopeState {
  alpha: number; // z-axis rotation (0-360)
  beta: number;  // x-axis rotation (-180 to 180)
  gamma: number; // y-axis rotation (-90 to 90)
  enabled: boolean;
  permission: 'granted' | 'denied' | 'prompt' | 'unsupported';
}

interface UseGyroscopeReturn extends GyroscopeState {
  requestPermission: () => Promise<void>;
  normalizedX: number; // -1 to 1 based on gamma
  normalizedY: number; // -1 to 1 based on beta
}

export const useGyroscope = (): UseGyroscopeReturn => {
  const [state, setState] = useState<GyroscopeState>({
    alpha: 0,
    beta: 0,
    gamma: 0,
    enabled: false,
    permission: 'prompt',
  });

  const handleOrientation = useCallback((event: DeviceOrientationEvent) => {
    setState((prev) => ({
      ...prev,
      alpha: event.alpha || 0,
      beta: event.beta || 0,
      gamma: event.gamma || 0,
      enabled: true,
    }));
  }, []);

  const requestPermission = useCallback(async () => {
    // Check if DeviceOrientationEvent is supported
    if (typeof DeviceOrientationEvent === 'undefined') {
      setState((prev) => ({ ...prev, permission: 'unsupported' }));
      return;
    }

    // iOS 13+ requires explicit permission
    if (
      typeof (DeviceOrientationEvent as any).requestPermission === 'function'
    ) {
      try {
        const permission = await (DeviceOrientationEvent as any).requestPermission();
        if (permission === 'granted') {
          setState((prev) => ({ ...prev, permission: 'granted' }));
          window.addEventListener('deviceorientation', handleOrientation, true);
        } else {
          setState((prev) => ({ ...prev, permission: 'denied' }));
        }
      } catch (error) {
        console.error('Error requesting gyroscope permission:', error);
        setState((prev) => ({ ...prev, permission: 'denied' }));
      }
    } else {
      // Non-iOS devices or older iOS
      setState((prev) => ({ ...prev, permission: 'granted' }));
      window.addEventListener('deviceorientation', handleOrientation, true);
    }
  }, [handleOrientation]);

  useEffect(() => {
    // Check for gyroscope support on mount
    if (typeof window === 'undefined' || typeof DeviceOrientationEvent === 'undefined') {
      setState((prev) => ({ ...prev, permission: 'unsupported' }));
      return;
    }

    // Check if it's a mobile device via touch capability
    const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    
    if (!isTouchDevice) {
      setState((prev) => ({ ...prev, permission: 'unsupported' }));
      return;
    }

    // iOS 13+ requires explicit permission request - keep as 'prompt'
    if (typeof (DeviceOrientationEvent as any).requestPermission === 'function') {
      setState((prev) => ({ ...prev, permission: 'prompt' }));
      return;
    }

    // For Android and other devices, try to add listener directly
    const testHandler = (event: DeviceOrientationEvent) => {
      // If we receive any orientation data, gyroscope is supported
      if (event.alpha !== null || event.beta !== null || event.gamma !== null) {
        setState((prev) => ({ ...prev, permission: 'granted', enabled: true }));
        window.removeEventListener('deviceorientation', testHandler, true);
        window.addEventListener('deviceorientation', handleOrientation, true);
      }
    };

    window.addEventListener('deviceorientation', testHandler, true);
    
    // Timeout to check if we got events
    const timeout = setTimeout(() => {
      window.removeEventListener('deviceorientation', testHandler, true);
      // Keep as 'prompt' so user can try enabling
      setState((prev) => {
        if (!prev.enabled) {
          return { ...prev, permission: 'prompt' };
        }
        return prev;
      });
    }, 2000);

    return () => {
      clearTimeout(timeout);
      window.removeEventListener('deviceorientation', testHandler, true);
      window.removeEventListener('deviceorientation', handleOrientation, true);
    };
  }, [handleOrientation]);

  // Normalize values to -1 to 1 range for easier use
  const normalizedX = Math.max(-1, Math.min(1, state.gamma / 45)); // gamma ranges from -90 to 90
  const normalizedY = Math.max(-1, Math.min(1, (state.beta - 45) / 45)); // beta from -180 to 180, centered at 45deg

  return {
    ...state,
    requestPermission,
    normalizedX,
    normalizedY,
  };
};

export default useGyroscope;
