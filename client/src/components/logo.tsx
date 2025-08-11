import React from "react";

export const TrackademicLogo = ({ className }: { className?: string }) => {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <svg
        width="32"
        height="32"
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-8 w-8"
      >
        {/* The book/bar elements */}
        <rect
          x="4"
          y="24"
          width="24"
          height="4"
          rx="1"
          className="fill-muted-foreground/50"
        />
        <rect
          x="4"
          y="18"
          width="18"
          height="4"
          rx="1"
          className="fill-muted-foreground/70"
        />
        <rect
          x="4"
          y="12"
          width="12"
          height="4"
          rx="1"
          className="fill-primary"
        />
        <rect
          x="4"
          y="6"
          width="6"
          height="4"
          rx="1"
          className="fill-foreground"
        />
      </svg>
    </div>
  );
};
