import React from "react";

export const DevpilotIcon = ({
  size = 24,
  className = "",
}: {
  size?: number;
  className?: string;
}) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.2-1.1.5l-1.3 2.5c-.2.4 0 .9.4 1.1L8 13l-4 4-2.5-.5c-.4-.1-.8.1-1 .5l-.5 1.5c-.2.4.1.9.5 1l3 1 1 3c.1.4.6.7 1 .5l1.5-.5c.4-.2.6-.6.5-1l-.5-2.5 4-4 2.7 5.2c.2.4.7.6 1.1.4l2.5-1.3c.3-.2.6-.6.5-1.1z" />
    </svg>
  );
};
