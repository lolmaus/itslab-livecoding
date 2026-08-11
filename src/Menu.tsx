import { type HTMLAttributes, useState, useCallback } from "react";
import { menuItems, type MenuItemDTO } from "./data";
import { MenuItem } from "./MenuItem";
import "./Menu.css";
import { Dropdown } from "./Dropdown";

interface MenuProps extends HTMLAttributes<HTMLDivElement> {
  className?: string;
}

export const Menu = ({ className, ...htmlAttrs }: MenuProps) => {
  const [hiddenIds, setHiddenIds] = useState<Set<string>>(new Set());

  const handleVisible = useCallback((id: string, isVisible: boolean) => {
    setHiddenIds((prev) => {
      const newSet = new Set(prev);
      if (isVisible) {
        newSet.delete(id);
      } else {
        newSet.add(id);
      }
      return newSet;
    });
  }, []);

  const hiddenItems: MenuItemDTO[] = menuItems.filter((menuItem) => hiddenIds.has(menuItem.id));

  return (
    <div className={`Menu ${className ?? ""}`} {...htmlAttrs}>
      <ul className="Menu_List">
        {menuItems.map((menuItem) => (
          <MenuItem key={menuItem.id} menuItem={menuItem} className="Menu_Item" handleVisible={handleVisible}  />
        ))}
      </ul>
      <Dropdown menuItems={hiddenItems} />
    </div>
  );
};
