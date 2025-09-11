import { items } from "@/config/site";
import { Listbox, ListboxItem } from "@heroui/react";
import React from "react";

export const ListboxWrapper = ({ children }: { children: React.ReactNode }) => (
  <div className="w-full max-w-[260px] border-small px-1 py-2 rounded-small border-default-200 dark:border-default-100">
    {children}
  </div>
);

export const SideMenu = () => {
  return (
    <ListboxWrapper>
      <div className={"font-bold text-center"}>Shops:</div>
      <Listbox
        aria-label="Dynamic Actions"
        items={items}
        onAction={(key) => alert(key)}
      >
        {(item) => <ListboxItem key={item.key}>{item.label}</ListboxItem>}
      </Listbox>
    </ListboxWrapper>
  );
};
