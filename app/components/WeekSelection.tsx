import React, { useState } from "react";
import Input from "./Input";
import DropDownBox from "./DropDownBox";

import { DayPicker, getDefaultClassNames } from "react-day-picker";
import "react-day-picker/style.css";


import CalendarIcon from "../assets/icons/CalendarIcon";
import { generateMenu } from "~/utils/MenuGenerator";
import useOutsideClick from "~/hooks/useOutsideClick";

type Props = {
  field: any;
  name: string;
  isDisabled?: boolean;
  label?: string;
  isRequired?: boolean;
  min?: string;
  title?:string;
  max?: string;
  customClass?:string;
  customLabelClass?:string;
  placeHolder?:string;
  handleChangeEvent?:any;
  value?:string | null;
  dateInputProps?:any;
  openModel:boolean;
  setOpenModel:any;
  
};

function SingleDate({
  field,
  name,
  isDisabled,
  label,
  isRequired = false,
  min,
  max,
  openModel,
  setOpenModel,
  handleChangeEvent,
  dateInputProps,
  title,
  placeHolder
}: Props) {


  const formatDate = (date: Date) => {
    const options = { day: "numeric", month: "short", year: "numeric" };
    //@ts-ignore
    return date.toLocaleDateString("en-GB", options); // e.g., "1 Jan 2025"
  };
  const handleDisabledState = () => {
    if (isDisabled) {
      return true;
    }
    if (min && max) {
      return {
        before: new Date(min),
        after: new Date(max),
      };
    }
    if (min) {
      return { before: new Date(min) };
    }
    if (max) {
      return { after: new Date(max) };
    }
  };
  const calenderMenu = [
    {
      name: "Date",
      type: "date",
      action: "setDate",
      icon: CalendarIcon,
      tag: "calender",
      color: "text-primary dark:text-white",
    },
  ];
  const menu = generateMenu(
    calenderMenu,
    {},
    {
      calender: {
        component: () => {
          return (
            <div >
              <DayPicker
                mode="single"
                
                disabled={handleDisabledState()}
                selected={new Date(dateInputProps?.value ) }
                onSelect={(date) => {
                    console.log(date);
                    
                  //@ts-ignore
                //   field.onChange(

                //       formatDate(new Date(date! || ''))
                    
                //   );
                handleChangeEvent(formatDate(new Date(date! || '')),name)
                }}
              />
            </div>
          );
        },
      },
    }
  );
  const divRef = React.useRef<HTMLDivElement>(null);
  useOutsideClick(divRef, () => setOpenModel(false));
  return (
    <div className="relative" ref={divRef}>
      <Input
        inputProps={{
          ...dateInputProps,
          type: "text",
          readOnly: true,
          placeholder:placeHolder || "date",
          value: dateInputProps.value || '',
          onClick: () => {
            setOpenModel(true);
          },
          style: { cursor: "pointer", outline: "none" },
        }}
        customClass={`${isDisabled && "bg-[#f3f3f3] cursor-not-allowed"}`}
        label={label || title || "Date"}
        isRequired={isRequired}
      />
      {openModel && menu && (
        <DropDownBox
          dropDownConfig={menu}
          className="w-[330px] left-0  pr-4 top-[105%] dark:bg-primary font-bold text-primary dark:text-white"
          title=""
          closeDropDown={() => {}}
        />
      )}
    </div>
  );
}

export default SingleDate;
