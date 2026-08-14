import { useLayoutEffect, useRef, useState, type HTMLAttributes } from "react";
import { menuItems } from "./data";
import { MenuItem } from "./MenuItem";
import "./Menu.css";
import { Dropdown } from "./Dropdown";

interface MenuProps extends HTMLAttributes<HTMLUListElement> {
  className?: string;
}

export const Menu = ({ className, ...htmlAttrs }: MenuProps) => {
  const menuRef = useRef<HTMLUListElement>(null);
  const dropdownRef = useRef<HTMLLIElement>(null);

  const [menuItemsConfiguration, setMenuItemsConfiguration] = useState<{
    visibleMenuItems: typeof menuItems;
    overflowMenuItems: typeof menuItems;
  }>({ visibleMenuItems: menuItems, overflowMenuItems: [] });

  useLayoutEffect(() => {
    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        if (!(entry.target instanceof HTMLUListElement)) {
          return;
        }

        if (entry.target) {
          const menuWidth = entry.contentRect.width;
          let iteration = 0;
          let totalWidth = 0;

          for (const menuItem of entry.target.children) {
            const itemWidth = (menuItem as HTMLLIElement).offsetWidth;
            const dropdownWidth = dropdownRef.current?.offsetWidth ?? 0;

            if (totalWidth + itemWidth + dropdownWidth > menuWidth) {
              break;
            }

            totalWidth += itemWidth;
            iteration++;
          }

          const maxVisibleItems = iteration;
          const visibleMenuItems = menuItems.slice(0, maxVisibleItems);
          const overflowMenuItems = menuItems.slice(maxVisibleItems);

          setMenuItemsConfiguration({ visibleMenuItems, overflowMenuItems });
        }
      }
    });

    if (menuRef.current) {
      resizeObserver.observe(menuRef?.current);
    }

    return () => {
      resizeObserver.disconnect();
    };
  }, []);

  return (
    <>
      <ul className={`Menu ${className ?? ""}`} ref={menuRef} {...htmlAttrs}>
        {/* {menuItemsConfiguration.visibleMenuItems.map((menuItem) => ( */}
        {menuItems.map((menuItem) => (
          <MenuItem key={menuItem.id} menuItem={menuItem} />
        ))}
      </ul>

      <Dropdown
        menuItems={menuItemsConfiguration.overflowMenuItems}
        ref={dropdownRef}
      />
    </>
  );
};
