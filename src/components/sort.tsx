"use client";

import * as React from "react";
import {
  Button,
  ButtonGroup,
  Dropdown,
  DropdownMenu,
  DropdownItem,
  DropdownTrigger,
  type Selection,
} from "@heroui/react";

export function Sort() {
  const [selectedKeys, setSelectedKeys] = React.useState<Selection>(
    new Set(["newest"])
  );

  const selectedValue = React.useMemo(() => {
    if (selectedKeys === "all") return "all";
    return Array.from(selectedKeys).join(", ").replace(/_/g, "");
  }, [selectedKeys]);

  const [dir, setDir] = React.useState<"asc" | "desc">("desc");

  return (
    <div className="flex items-center gap-3 pb-7">
      <Dropdown>
        <DropdownTrigger>
          <Button variant="flat" radius="lg">
            Sort: {selectedValue}
          </Button>
        </DropdownTrigger>

        <DropdownMenu
          aria-label="Sort field"
          disallowEmptySelection
          selectionMode="single"
          variant="flat"
          selectedKeys={selectedKeys}
          onSelectionChange={setSelectedKeys}
        >
          <DropdownItem key="newest">Newest</DropdownItem>
          <DropdownItem key="price">Price</DropdownItem>
          <DropdownItem key="name">Name</DropdownItem>
        </DropdownMenu>
      </Dropdown>

      <ButtonGroup radius="lg" variant="flat">
        <Button
          onPress={() => setDir("asc")}
          className={dir === "asc" ? "bg-primary text-primary-foreground" : ""}
        >
          ↑ Asc
        </Button>
        <Button
          onPress={() => setDir("desc")}
          className={dir === "desc" ? "bg-primary text-primary-foreground" : ""}
        >
          ↓ Desc
        </Button>
      </ButtonGroup>
    </div>
  );
}
