import { useEffect, useState } from 'react';

const RADIUS = 21;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

export function ToTop() {
  const [visible, setVisible] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const updateScroll = () => {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const docHeight =
        document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const ratio = docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;
      setProgress(ratio);
      setVisible(scrollTop > 180);
    };

    updateScroll();
    window.addEventListener('scroll', updateScroll, { passive: true });
    window.addEventListener('resize', updateScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateScroll);
      window.removeEventListener('resize', updateScroll);
    };
  }, []);

  const handleClick = (event) => {
    event.preventDefault();
    const main = document.getElementById('main');
    if (main) {
      main.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const dashOffset = CIRCUMFERENCE * (1 - progress);

  return (
    <a
      className={`to-top${visible ? ' to-top--visible' : ''}`}
      href="#main"
      aria-label="Наверх"
      title="Наверх"
      onClick={handleClick}
    >
      <svg
        className="to-top__ring"
        viewBox="0 0 48 48"
        width="52"
        height="52"
        aria-hidden="true"
      >
        <circle className="to-top__track" cx="24" cy="24" r={RADIUS} />
        <circle
          className="to-top__progress"
          cx="24"
          cy="24"
          r={RADIUS}
          strokeDasharray={CIRCUMFERENCE}
          strokeDashoffset={dashOffset}
        />
      </svg>
      <svg
        className="to-top__arrow"
        viewBox="0 0 24 24"
        width="20"
        height="20"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path className="to-top__chevron to-top__chevron--top" d="M7 13l5-5 5 5" />
        <path className="to-top__chevron to-top__chevron--bottom" d="M7 18l5-5 5 5" />
      </svg>
    </a>
  );
}
