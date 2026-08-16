import { useRef, type HTMLAttributes, useEffect, useState } from "react";
import { menuItems } from "./data";
import { MenuItem } from "./MenuItem";
import "./Menu.css";
import { Dropdown } from "./Dropdown";

interface MenuProps extends HTMLAttributes<HTMLUListElement> {
  className?: string;
}

export const Menu = ({ className, ...htmlAttrs }: MenuProps) => {
  const ul = useRef<HTMLUListElement>(null);
  const [dropdownMenu, setDropdownMenu] = useState([]);

  useEffect(() => {
    const calculate = () => {
      const temp = [];
      for (let i = 0; i < ul.current.children.length; i++) {
        const item = ul.current.children[i] as HTMLLIElement;
        const lifted = item.offsetTop > 0;
        if (lifted) {
          temp.push(menuItems.find((el) => el.id === item.dataset.itemId));
        }
      }

      setDropdownMenu(temp);
    };

    const ro = new ResizeObserver(() => {
      calculate();
    });

    ro.observe(ul.current);

    return () => {
      ro.disconnect();
    };
  }, [ul.current]);

  return (
    <div className="wrapper">
      <ul ref={ul} className={`Menu ${className ?? ""}`} {...htmlAttrs}>
        {menuItems.map((menuItem) => {
          return (
            <MenuItem
              key={menuItem.id}
              className={`menu-item-${menuItem.id}`}
              menuItem={menuItem}
            />
          );
        })}
      </ul>

      <Dropdown menuItems={dropdownMenu} ulRef={ul} />
    </div>
  );
};
