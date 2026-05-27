export const Logo = (props: {
  isTextHidden?: boolean;
}) => (
  <div className="flex items-center gap-2 text-xl font-semibold">
    <svg
      className="size-8 shrink-0"
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
    >
      <rect width="32" height="32" rx="8" className="fill-primary/10" />
      <path
        d="M9 22V10h5.5c2.5 0 4 1.4 4 3.5S17 17 14.5 17H12v5H9z"
        className="fill-primary"
      />
      <path
        d="M12 14.5h2.2c1 0 1.5-.5 1.5-1.2s-.5-1.3-1.5-1.3H12v2.5z"
        className="fill-primary-foreground"
      />
      <path
        d="M19 22l6-12h3l-6 12h-3z"
        className="fill-primary"
        opacity="0.85"
      />
    </svg>
    {!props.isTextHidden && (
      <span>
        PressFlow
        {' '}
        <span className="
          bg-linear-to-r from-indigo-500 via-purple-500 to-pink-500 bg-clip-text
          text-transparent
        "
        >
          AI
        </span>
      </span>
    )}
  </div>
);
