import React, { useState } from "react";
import { Select as SelectBase } from "radix-ui";
import { LuChevronDown, LuCheck } from "react-icons/lu";
import "./select.scss";
import { useTranslation } from "react-i18next";
import { Skeleton } from "../Skeleton";

export const Select = ({ groups, isLoading=false,defaultValue, onChange = null, ...rest }) => {
  const [selected, setSelected] = useState(defaultValue);
  const { t } = useTranslation();
  const onChangeWrapper = (selected) => {
    setSelected(selected);
    if (onChange) onChange(selected);
  };
  return (
    <>
    {!isLoading?
    <SelectBase.Root
      className="select"
      value={selected}
      onValueChange={onChangeWrapper}
      {...rest}
    >
      <SelectBase.Trigger className="trigger">
        <SelectBase.Value placeholder={t("common.select.default")} />
        <SelectBase.Icon>
          <LuChevronDown />
        </SelectBase.Icon>
      </SelectBase.Trigger>
      <SelectBase.Portal>
        <SelectBase.Content className="select-content">
          <SelectBase.ScrollUpButton className="scroll-button">
            <LuChevronDown />
          </SelectBase.ScrollUpButton>
          <SelectBase.Viewport className="p-[5px]">
            {groups &&
              groups.map(({ name, items }, groupIndex) => (
                <SelectBase.Group key={groupIndex}>
                  {/* <SelectBase.Label className="label">Meat</SelectBase.Label>} */}

                  {items.map((item, itemIndex) => (
                    <SelectItem key={item.value} value={item.value}>
                      {item.name}
                    </SelectItem>
                  ))}
                  {/*<SelectBase.Separator className="separator" />} */}
                </SelectBase.Group>
              ))}
          </SelectBase.Viewport>
          <SelectBase.ScrollDownButton className="scroll-button">
            <LuCheck />
          </SelectBase.ScrollDownButton>
        </SelectBase.Content>
      </SelectBase.Portal>
    </SelectBase.Root>:<Skeleton height="2em" width="100%"/>}
    </>
  );
};
const SelectItem = React.forwardRef(
  ({ children, className = "", ...props }, forwardedRef) => {
    return (
      <SelectBase.Item
        className={`item ${className}`}
        {...props}
        ref={forwardedRef}
      >
        <SelectBase.ItemText>{children}</SelectBase.ItemText>
        <SelectBase.ItemIndicator className="indicator">
          <LuCheck />
        </SelectBase.ItemIndicator>
      </SelectBase.Item>
    );
  }
);
