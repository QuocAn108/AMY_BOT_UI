import React from "react";
import styled from "styled-components";

type Props = {
  id?: string;
  name?: string;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onKeyDown?: (e: React.KeyboardEvent<HTMLInputElement>) => void;
  placeholder?: string;
  ariaLabel?: string;
  className?: string;
};

const Input: React.FC<Props> = ({
  id = "chat-input",
  name = "text",
  value,
  onChange,
  onKeyDown,
  placeholder,
  ariaLabel,
  className,
}) => {
  return (
    <StyledWrapper>
      <input
        id={id}
        name={name}
        className={`input ${className || ""}`}
        type="text"
        placeholder={placeholder || "Write here..."}
        value={value}
        onChange={onChange}
        onKeyDown={onKeyDown}
        aria-label={ariaLabel || placeholder}
      />
    </StyledWrapper>
  );
};

const StyledWrapper = styled.div`
  .input {
    border-radius: 10px;
    outline: 2px solid #e1250c;
    border: 0;
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Oxygen,
      Ubuntu, Cantarell, "Open Sans", "Helvetica Neue", sans-serif;
    background-color: #e2e2e2;
    outline-offset: 3px;
    padding: 10px 1rem;
    transition: 0.25s;
    height: 15px;
  }

  .input:focus {
    outline-offset: 5px;
    background-color: #fff;
  }
`;

export default Input;
