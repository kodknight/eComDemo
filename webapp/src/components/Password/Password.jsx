import React, { useEffect, useState } from "react";
import { unstable_PasswordToggleField as PasswordToggleField } from "radix-ui";
import { LuEye, LuEyeClosed } from "react-icons/lu";

import "./password.scss";
export const Password = ({
  value,
  isToggle = false,
  obfuscate = false,
  onBlur,
  ...rest
}) => {
  const obfuscateValue = "*******";
  const [password, setPassword] = useState(obfuscate ? obfuscateValue : value);
  const [isEyeVisible, setEyeVisible] = useState(isToggle);

  const onkeyPress = (pressEvent) => {
    if (pressEvent.key === "Enter" && onBlur) onBlur(password);

    if (obfuscate && password === obfuscateValue) {
      setPassword("");
      setEyeVisible(true);

    }
  };

  const onChange = (pressEvent) => {
    const value = pressEvent.target.value;
    setPassword(value);
  };

  return (
    <PasswordToggleField.Root>
      <div className="password">
        <PasswordToggleField.Input
          value={password}
          onChangeCapture={onChange}
          onKeyDownCapture={onkeyPress}
          {...rest}
        />
        {isEyeVisible && (
          <>
            <PasswordToggleField.Toggle>
              <PasswordToggleField.Icon
                visible={<LuEye />}
                hidden={<LuEyeClosed />}
              />
            </PasswordToggleField.Toggle>
          </>
        )}
      </div>
    </PasswordToggleField.Root>
  );
};
