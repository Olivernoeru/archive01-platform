import { Playfair, Spline_Sans_Mono } from 'next/font/google';

const playfair = Playfair({
  subsets: ['latin'],
  weight: '500',
  display: 'swap',
  fallback: ['Georgia', 'serif'],
});

const splineSansMono = Spline_Sans_Mono({
  subsets: ['latin'],
  weight: '500',
  display: 'swap',
  fallback: ['monospace'],
});

export function BrandWordmark({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 640 96"
      width="640"
      height="96"
      fill="none"
      aria-label="ARCHIVE / 01 Primary Wordmark"
      role="img"
      className={className}
    >
      <text
        x="58"
        y="64"
        fill="#0D0D0D"
        fontFamily={playfair.style.fontFamily}
        fontSize="58"
        fontWeight="500"
        letterSpacing="11"
      >
        ARCHIVE
      </text>
      <line
        x1="436"
        y1="74"
        x2="464"
        y2="16"
        stroke="#0D0D0D"
        strokeWidth="2.2"
        strokeLinecap="square"
      />
      <text
        x="484"
        y="62"
        fill="#0D0D0D"
        fontFamily={splineSansMono.style.fontFamily}
        fontSize="40"
        fontWeight="500"
        letterSpacing="4"
      >
        01
      </text>
      <line
        x1="484"
        y1="72"
        x2="548"
        y2="72"
        stroke="#0D0D0D"
        strokeWidth="1.5"
      />
    </svg>
  );
}
