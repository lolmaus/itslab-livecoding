import { type HTMLAttributes, useRef, useEffect } from "react";
import type { MenuItemDTO } from "./data";
import "./MenuItem.css";

interface MenuItemProps extends HTMLAttributes<HTMLLIElement> {
  className?: string;
  menuItem: MenuItemDTO;
  handleVisible: (id: string, isVisible: boolean) => void
}

export const MenuItem = ({
  className,
  menuItem,
  handleVisible,
  ...htmlAttrs
}: MenuItemProps) => {

  const itemRef = useRef<HTMLLIElement | null>(null);
  const observerRef = useRef<IntersectionObserver | null>(null);

  const callback = (targets: IntersectionObserverEntry[]) => {
    handleVisible(menuItem.id, targets[0].isIntersecting);
  };

  useEffect(() => {
    if (itemRef.current) {

      const options = {
        threshold: 1.0,
      };

      observerRef.current = new IntersectionObserver(callback, options);
      observerRef.current.observe(itemRef.current);
    }

    return () => {
      observerRef.current?.disconnect();
    };
  }, []);

  return (
    <li ref={itemRef} className={`MenuItem ${className ?? ""}`} {...htmlAttrs}>
      <a href={menuItem.url}>{menuItem.label}</a>
    </li>
  );
};
