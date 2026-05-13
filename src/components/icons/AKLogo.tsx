export function AKLogo({ size = 28 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 24"
      fill="currentColor"
      aria-label="AK"
    >
      {/*
        A — two thick diagonals meeting at a peak, with a crossbar.
        Built as three filled rectangles rotated to form strokes.
        Left leg, right leg, crossbar.
      */}
      <polygon points="0,24 2.8,24 9.5,3 6.7,3" />
      <polygon points="9.5,3 12.3,3 19,24 16.2,24" />
      <polygon points="4.2,17.5 14.8,17.5 14.8,15 4.2,15" />

      {/*
        K — vertical bar, upper arm, lower arm.
        All three as thick filled rectangles / parallelograms.
      */}
      <rect x="21" y="3" width="2.8" height="21" />
      <polygon points="21,13.5 23.8,13.5 32,3 29,3" />
      <polygon points="21,13.5 23.8,13.5 32,24 29,24" />
    </svg>
  );
}
