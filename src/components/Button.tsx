import React from "react";

type Props = {
  onClick?: () => void;
  className?: string;
};

const Button: React.FC<Props> = ({ onClick, className = "" }) => {
  return (
    // keep Tailwind classes if available but also include a fallback class
    // so the button shows correct colors even when Tailwind isn't active.
    <button
      type="button"
      onClick={onClick}
      className={
        "bg-red-950 text-red-400 border border-red-400 border-b-4 font-medium overflow-hidden relative px-4 py-2 rounded-md hover:brightness-150 hover:border-t-4 hover:border-b active:opacity-75 outline-none duration-300 group fallback-btn " +
        className
      }
      aria-label="Send"
    >
      <span className="bg-red-400 shadow-red-400 absolute -top-[150%] left-0 inline-flex w-80 h-[5px] rounded-md opacity-50 group-hover:top-[150%] duration-500 shadow-[0_0_10px_10px_rgba(0,0,0,0.3)]" />
      ➤
    </button>
  );
};

export default Button;
