// HifiGuyz "Hi broadcast" mark: lowercase "hi" whose i-dot sends out a sound wave.
// Draws in currentColor, so set the colour with a text-* class.
const HiMark = ({ className = "", ...props }) => (
  <svg viewBox="0 0 100 100" fill="none" aria-hidden="true" className={className} {...props}>
    <g transform="translate(-5 0)" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
      <path d="M24 18V82M24 58A15 15 0 0 1 54 58V82M72 52V82" strokeWidth="10" />
      <circle cx="72" cy="30" r="7" fill="currentColor" stroke="none" />
      <path d="M84 21A13 13 0 0 1 84 39" strokeWidth="5" />
    </g>
  </svg>
);

export default HiMark;
