import { useRef, useState } from 'react';

export default function TiltCard({ children, className = '', enabled = true }) {
  const ref = useRef(null);
  const [style, setStyle] = useState({});
  if (!enabled) return <div className={className}>{children}</div>;

  const handleMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setStyle({ transform: `perspective(900px) rotateX(${(-y * 8).toFixed(2)}deg) rotateY(${(x * 8).toFixed(2)}deg) scale3d(1.015, 1.015, 1.015)`, transition: 'transform 120ms ease-out' });
  };

  const handleLeave = () => setStyle({ transform: 'perspective(900px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)', transition: 'transform 300ms ease-out' });

  return <div ref={ref} onMouseMove={handleMove} onMouseLeave={handleLeave} style={style} data-cursor="grow" className={className}>{children}</div>;
}
