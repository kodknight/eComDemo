import { Switch as SwitchBase } from "radix-ui";
import "./switch.scss";
import { useState } from "react";
export const Switch = ({ isOn = false, name, onChange }) => {
  const [state, toggleState] = useState(isOn);

  const onChangeWrapper = (isChecked) => {
    toggleState(isChecked);
    if (onChange) onChange(name, isChecked);
  };
  return (
    <SwitchBase.Root
      className="switch"
      checked={state}
      onCheckedChange={onChangeWrapper}
    >
      <SwitchBase.Thumb className="thumb" />
    </SwitchBase.Root>
  );
};
