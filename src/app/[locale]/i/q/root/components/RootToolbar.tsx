import React from "react";
import { RootList } from "@/app/[locale]/i/q/root/logic/useRootList";
import RootSearchInput from "@/app/[locale]/i/q/root/components/RootSearchInput";
import RootSortControl from "@/app/[locale]/i/q/root/components/RootSortControl";

type Props = {
  list: RootList;
};

const RootToolbar: React.FC<Props> = ({ list }) => (
  <div className="sticky top-[calc(var(--navbar-offset,5rem)+1rem)] z-20 flex flex-col gap-2 sm:flex-row">
    <RootSearchInput value={list.query} onChange={list.setQuery} />
    <RootSortControl
      order={list.order}
      onSelectField={list.selectField}
      onToggleDirection={list.toggleDirection}
    />
  </div>
);

export default RootToolbar;
