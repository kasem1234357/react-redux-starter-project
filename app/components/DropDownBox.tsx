import { useSelector } from "react-redux";

import type { DictionaryType, DropDownMenuItem } from "../types";
import { checkRole } from "../utils/checkRole";

import { type UserSliceType } from "../lib/redux/slices/userSlice";
import { useEffect, useState } from "react";
import { useGetDictionary } from "~/hooks/useGetDictionary";
import { cn } from "~/utils";
const testRoles = [{}];
function DropDownBox({
  dropDownConfig,
  title,
  closeDropDown,
  className,
  style
}: {
  title?: string;
  dropDownConfig: DropDownMenuItem[];
  closeDropDown: () => void;
  className?: string;
  style?: React.CSSProperties
}) {
  const Dict: DictionaryType = useGetDictionary();
  const Roles = useSelector(
    //@ts-ignore
    (state: UserSliceType) => state.user.currentPremission
  );
  const [showPadding, setShowPadding] = useState(false);

  useEffect(() => {
    const hasAllowedRole = dropDownConfig.some((item) =>
      //@ts-ignore
      checkRole(item.eventType, item.sections, Roles)
    );
    setShowPadding(hasAllowedRole);
  }, [dropDownConfig]);

  return (
    <div
      className={cn(
        "absolute  flex flex-col gap-2 -right-4 top-6 bg-white  text-white-500 rounded-md text-sm z-50  shadow-md",
        showPadding && "p-3 pr-6",
        className
      )}
      style={style || {}}
    >
      {title && (
        <>
          <h4>{title}</h4>
          <hr />
        </>
      )}

      <ul className="flex flex-col list-none whitespace-nowrap  ">
        {dropDownConfig.map((item) => {
          //@ts-ignore
          const isAllowed = checkRole(item.eventType, item.sections, Roles);

          if (!isAllowed) {
            return;
          }
          return (
            <li
              className={cn(
                "flex gap-1 py-2 items-center cursor-pointer  hover:bg-gray-100 dark:hover:bg-primaryLight p-2 rounded-md ",
                item.component && "hover:bg-inherit p-0"
              )}
              onClick={async () => {
                if (!item.component) {
                  item.isAsync ? await item.onClick() : item.onClick();
                  // closeDropDown();
                }
              }}
              key={item.tag}
            >
              {item.component ? (
                item.component(item, item.onClick, closeDropDown)
              ) : (
                <>
                  <item.icon size={18} strokeWidth={3} />
                  <p
                    className={cn(
                      "text-[color:var(--item-color)]",
                      "dark:text-white"
                    )}
                    style={{ ["--item-color" as any]: item.color }}
                  >
                    {/* @ts-ignore */}
                    {(item.translateSection &&
                      // @ts-ignore
                      Dict[item.translateSection] &&
                      // @ts-ignore
                      Dict[item.translateSection].table_menu &&
                      // @ts-ignore
                      Dict[item.translateSection].table_menu[item.name]) ||
                      item.name}
                  </p>{" "}
                </>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default DropDownBox;
