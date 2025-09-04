import React, { useDeferredValue, useEffect, useState } from "react";
import "./input.scss";
import { Form } from "radix-ui";

function Input({ Icon, id, label, children, match, onChange, ...rest }) {
  const [value, setValue] = useState();

  const MemoIcon = React.memo(() => <Icon />);

  const onChangeWrapper = (changeEventOrValue) => {
    const value = changeEventOrValue.target?.value||changeEventOrValue.target?.selected||changeEventOrValue.target?.checked||changeEventOrValue;
    setValue(value);    
    if (onChange) onChange(value);
  };
  // useEffect(()=>{},[])
  return (
    <Form.Field className="form-field">
      <Form.Label htmlFor={id}>
        <span>{label}</span>
        <div className="form-field-input">
          {Icon &&<MemoIcon />}
          <Form.Control
            id={id}
            className="input"
            {...rest}
            defaultValue={value}
            onChange={onChangeWrapper}
            asChild
          >
            {/* <textarea></textarea> */}
            {children}
          </Form.Control>
        </div>
        <Form.Message
          className="text-[13px] text-alert opacity-80"
          match="valueMissing"
        >
          Please enter your {label}
        </Form.Message>
        <Form.Message
          className="text-[13px] text-error opacity-80"
          match="typeMismatch"
        >
          Invalid Input
        </Form.Message>
        {match && (
          <Form.Message
            match={match}
            className="text-[13px] text-error opacity-80"
          >
            Value Mismatch
          </Form.Message>
        )}
      </Form.Label>
    </Form.Field>
  );
}

export default React.memo(Input);
