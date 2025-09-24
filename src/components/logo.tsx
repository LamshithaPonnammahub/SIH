
import type { SVGProps } from 'react';

export function Logo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      width="48"
      height="48"
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <defs>
        <linearGradient id="logo-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style={{ stopColor: 'hsl(var(--primary))', stopOpacity: 1 }} />
          <stop offset="100%" style={{ stopColor: 'hsl(var(--accent))', stopOpacity: 1 }} />
        </linearGradient>
      </defs>
      <path
        d="M24 36C30.6274 36 36 30.6274 36 24C36 17.3726 30.6274 12 24 12C17.3726 12 12 17.3726 12 24C12 30.6274 17.3726 36 24 36Z"
        stroke="url(#logo-gradient)"
        strokeWidth="2"
      />
      <path
        d="M24 29C26.7614 29 29 26.7614 29 24C29 21.2386 26.7614 19 24 19C21.2386 19 19 21.2386 19 24C19 26.7614 21.2386 29 24 29Z"
        fill="hsl(var(--accent))"
        stroke="url(#logo-gradient)"
        strokeWidth="2"
      />
      <path
        d="M24 4V8"
        stroke="url(#logo-gradient)"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M24 40V44"
        stroke="url(#logo-gradient)"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M44 24H40"
        stroke="url(#logo-gradient)"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M8 24H4"
        stroke="url(#logo-gradient)"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M38.1421 9.85791L35.3137 12.6863"
        stroke="url(#logo-gradient)"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M12.6863 35.3137L9.85785 38.1422"
        stroke="url(#logo-gradient)"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M38.1421 38.1422L35.3137 35.3137"
        stroke="url(#logo-gradient)"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M12.6863 12.6863L9.85785 9.85791"
        stroke="url(#logo-gradient)"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}
