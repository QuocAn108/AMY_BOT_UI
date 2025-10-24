import styled from "styled-components";

type Props = {
  checked?: boolean;
  onChange?: (checked: boolean) => void;
  id?: string;
};

const Switch = ({ checked = false, onChange, id = "checkbox" }: Props) => {
  return (
    <StyledWrapper>
      <div id="menuToggle">
        <input
          id={id}
          type="checkbox"
          checked={checked}
          onChange={(e) => onChange && onChange(e.target.checked)}
        />
        <label className="toggle" htmlFor={id}>
          <div className="bar bar--top" />
          <div className="bar bar--middle" />
          <div className="bar bar--bottom" />
        </label>
      </div>
    </StyledWrapper>
  );
};

const StyledWrapper = styled.div`
  #checkbox {
    display: none;
  }

  .toggle {
    position: relative;
    /* slightly smaller than before so it fits the input bar */
    width: 28px;
    cursor: pointer;
    margin: auto;
    display: block;
    height: 25px; /* 3 bars (3px) + 2 gaps (8px) = 9 + 16 = 25 */
  }

  .bar {
    position: absolute;
    left: 0;
    right: 0;
    height: 3px;
    border-radius: 2px;
    background-color: rgb(200, 0, 0);
    color: inherit;
    opacity: 1;
    transition: none 0.35s cubic-bezier(0.5, -0.35, 0.35, 1.5) 0s;
  }

  /***** Collapse Animation *****/

  .bar--top {
    bottom: calc(50% + 8px + 3px / 2);
    transition-property: bottom, margin, transform;
    transition-delay: calc(0s + 0.35s), 0s, 0s;
  }

  .bar--middle {
    top: calc(50% - 3px / 2);
    transition-property: top, opacity;
    transition-duration: 0.35s, 0s;
    transition-delay: calc(0s + 0.35s * 1.3), calc(0s + 0.35s * 1.3);
  }

  .bar--bottom {
    top: calc(50% + 8px + 3px / 2);
    transition-property: top, transform;
    transition-delay: 0s;
  }

  #checkbox:checked + .toggle .bar--top {
    bottom: calc(50% - 8px - 3px);
    margin-bottom: calc(8px + 3px / 2);
    transform: rotate(45deg);
    transition-delay: calc(0s + 0.35s * 0.3), calc(0s + 0.35s * 1.3),
      calc(0s + 0.35s * 1.3);
  }

  #checkbox:checked + .toggle .bar--middle {
    top: calc(50% + 8px);
    opacity: 0;
    transition-duration: 0.35s, 0s;
    transition-delay: 0s, calc(0s + 0.35s);
  }

  #checkbox:checked + .toggle .bar--bottom {
    top: calc(50% - 3px / 2);
    transform: rotate(-45deg);
    transition-delay: calc(0s + 0.35s * 1.3), calc(0s + 0.35s * 1.3);
  }
`;

export default Switch;
