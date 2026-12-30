type TikTokIconProps = {
  className?: string;
};

export function TikTokIcon({ className }: TikTokIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M9 12.5a3.5 3.5 0 1 0 3.5 3.5V3a5.5 5.5 0 0 0 5.5 5.5" />
    </svg>
  );
}
