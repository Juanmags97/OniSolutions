import { useRef } from 'react';

// Tarjeta que se inclina en 3D hacia el mouse, con un brillo y un borde de neón
// que siguen al cursor. La capa exterior queda quieta (recibe el mouse) y se
// mueve solo la interior, así la tarjeta no "se escapa" del puntero.
export default function TiltCard({ className = '', children, max = 7 }) {
  const outer = useRef(null);
  const inner = useRef(null);

  const onMove = (e) => {
    if (e.pointerType !== 'mouse' || !inner.current) return;
    const r = outer.current.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    const s = inner.current.style;
    s.setProperty('--mx', `${px * 100}%`);
    s.setProperty('--my', `${py * 100}%`);
    s.setProperty('--rx', `${(px - 0.5) * max * 2}deg`);
    s.setProperty('--ry', `${(0.5 - py) * max * 2}deg`);
  };

  const onLeave = () => {
    const s = inner.current?.style;
    if (!s) return;
    s.setProperty('--rx', '0deg');
    s.setProperty('--ry', '0deg');
  };

  return (
    <div ref={outer} onPointerMove={onMove} onPointerLeave={onLeave} className="fx-tilt h-full">
      <div ref={inner} className={`fx-tilt-inner h-full ${className}`}>
        {children}
        <span className="fx-spot" aria-hidden="true" />
      </div>
    </div>
  );
}
