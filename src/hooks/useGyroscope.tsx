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
    if (typeof DeviceOrientationEvent === 'undefined') {
      setState((prev) => ({ ...prev, permission: 'unsupported' }));
      return;
    }

    // For non-iOS, try to add listener directly
    if (typeof (DeviceOrientationEvent as any).requestPermission !== 'function') {
      window.addEventListener('deviceorientation', handleOrientation, true);
      
      // Test if we actually get events
      const timeout = setTimeout(() => {
        if (!state.enabled) {
          setState((prev) => ({ ...prev, permission: 'unsupported' }));
        }
      }, 1000);

      return () => {
        clearTimeout(timeout);
        window.removeEventListener('deviceorientation', handleOrientation, true);
      };
    }

    return () => {
      window.removeEventListener('deviceorientation', handleOrientation, true);
    };
  }, [handleOrientation, state.enabled]);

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
