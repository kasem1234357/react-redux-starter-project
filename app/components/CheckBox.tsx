import React from "react";

import { Check } from "lucide-react";
import { cn } from "~/utils";

type PropsType = {
  checkboxProps: React.HTMLProps<HTMLInputElement>;
  label?: string;
  customClassName?: string;
  isCustom?: boolean;
  CheckmarkStyle?: string;
  customeCheckBoxClass?: string;
  isDisabled?: boolean;
  labelStyle?: string;
  name?: string;
  trigger?: (fieldName: string, value: any) => void;
};

const CheckBox = ({
  label,
  customeCheckBoxClass,
  checkboxProps,
  labelStyle = "",
  customClassName,
  isDisabled = false,
  isCustom = false,
  CheckmarkStyle,
  name,
  trigger,
}: PropsType) => {
  return (
    <div className="flex flex-row gap-1 relative items-center">
      <input
        {...checkboxProps}
        checked={checkboxProps.checked}
        type="checkbox"
        className={cn(
          "accent-primary dark:accent-primaryYellow",
          customClassName,

          isCustom && "peer absolute top-0 left-0 opacity-0"
        )}
      />
      {isCustom && (
        <label
          htmlFor={checkboxProps.name}
          className={cn(
            "w-4 h-4 text-white dark:text-primaryYellow cursor-pointer mx-auto dark:peer-checked:bg-primaryYellow dark:border dark:border-primaryYellow  items-center justify-center border-2 border-primary  peer-checked:bg-primary-600 peer-checked:border-primary-600 hidden",
            isCustom &&
              "flex  peer-checked:bg-primary peer-checked:border-primary",
            customeCheckBoxClass
          )}
          onClick={() => {
            if (isDisabled) {
              return;
            }
            console.log(checkboxProps.checked);

            //@ts-ignore
            trigger && trigger(checkboxProps.name, !checkboxProps.checked);
          }}
        >
          {/* Checkmark Icon */}
          <Check
            width={15}
            height={15}
            className={cn(
              "text-white dark:text-primary",
              CheckmarkStyle,
              !checkboxProps.checked && "text-white dark:text-primaryYellow"
            )}
            color="currentColor"
          />
        </label>
      )}
      {label && <label className={labelStyle}>{label}</label>}
    </div>
  );
};

export default CheckBox;
