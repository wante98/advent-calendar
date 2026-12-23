import { useEffect, useRef } from 'react';
import { prefersReducedMotion } from '../lib/motion.js';
import { startSnow } from '../lib/snowfall.js';

export default function Snow({ id, density, max, active = true }) {
  const ref = useRef(null);

  useEffect(() => {
    if (!active || prefersReducedMotion()) return undefined;
    return startSnow(ref.current, { density, max });
  }, [active, density, max]);

  return <canvas id={id} ref={ref} aria-hidden="true" />;
}
