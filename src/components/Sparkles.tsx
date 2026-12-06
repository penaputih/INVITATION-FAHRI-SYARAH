interface SparkleClusterProps {
  className?: string;
  color?: string;
  variant?: 'single' | 'pair' | 'trio';
  animated?: boolean;
}

export function SparkleCluster({
  className = '',
  color = '#5B3320',
  variant = 'trio',
  animated = true,
}: SparkleClusterProps) {
  const animClass = animated ? 'animate-sparkle' : '';

  if (variant === 'single') {
    return (
      <svg
        viewBox="0 0 28 32"
        fill="none"
        aria-hidden="true"
        className={`${animClass} ${className}`}
      >
        <path
          d="M14 2C14.7 10 17.5 13.5 25 16C17.5 18.5 14.7 22 14 30C13.3 22 10.5 18.5 3 16C10.5 13.5 13.3 10 14 2Z"
          stroke={color}
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (variant === 'pair') {
    return (
      <svg
        viewBox="0 0 42 44"
        fill="none"
        aria-hidden="true"
        className={`${animClass} ${className}`}
      >
        <path
          d="M16 4C16.7 11.2 19 14.2 26 16.5C19 18.8 16.7 21.8 16 29C15.3 21.8 13 18.8 6 16.5C13 14.2 15.3 11.2 16 4Z"
          stroke={color}
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <path
          d="M32 22C32.4 26 33.8 27.6 38 29C33.8 30.4 32.4 32 32 36C31.6 32 30.2 30.4 26 29C30.2 27.6 31.6 26 32 22Z"
          stroke={color}
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 54 56"
      fill="none"
      aria-hidden="true"
      className={`${animClass} ${className}`}
    >
      <path
        d="M19 6C19.8 13.8 22.2 17 29.5 19.5C22.2 22 19.8 25.2 19 33C18.2 25.2 15.8 22 8.5 19.5C15.8 17 18.2 13.8 19 6Z"
        stroke={color}
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M40 16C40.5 20.5 42 22.5 47 24C42 25.5 40.5 27.5 40 32C39.5 27.5 38 25.5 33 24C38 22.5 39.5 20.5 40 16Z"
        stroke={color}
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path
        d="M29 36C29.4 39.5 30.5 41 34 42C30.5 43 29.4 44.5 29 48C28.6 44.5 27.5 43 24 42C27.5 41 28.6 39.5 29 36Z"
        stroke={color}
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
    </svg>
  );
}
