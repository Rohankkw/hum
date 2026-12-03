interface BrandMonogramProps {
  className?: string;
}

export function BrandMonogram({ className = 'w-9 h-10' }: BrandMonogramProps) {
  return (
    <svg
      viewBox="0 0 46 48"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M5 4V44M13 4V44M33 4V44M41 4V44M13 21H33M13 27H33M5 4H13M33 4H41M5 44H13M33 44H41M17 11H29M17 37H29"
        stroke="#B08D57"
        strokeWidth="1.5"
        strokeLinecap="square"
      />
    </svg>
  );
}
