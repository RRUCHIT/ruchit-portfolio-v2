import { useEffect, useState } from 'react';

export function useMotionConfig(settings = {}) {
  const [prefersReduced, setPrefersReduced] = useState(false);
  const [isMobileOrLowEnd, setIsMobileOrLowEnd] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReduced(mq.matches);
    const onChange = (e) => setPrefersReduced(e.matches);
    mq.addEventListener('change', onChange);

    const checkDevice = () => {
      const lowCores = navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 2;
      const smallScreen = window.innerWidth < 768;
      setIsMobileOrLowEnd(Boolean(lowCores || smallScreen));
    };
    checkDevice();
    window.addEventListener('resize', checkDevice);

    return () => {
      mq.removeEventListener('change', onChange);
      window.removeEventListener('resize', checkDevice);
    };
  }, []);

  return {
    prefersReduced,
    isMobileOrLowEnd,
    canRender3D: settings?.enable3D !== false && !prefersReduced && !isMobileOrLowEnd,
    canAnimate: !prefersReduced,
    canUseCursor: settings?.enableCustomCursor !== false && !prefersReduced && !isMobileOrLowEnd,
  };
}
