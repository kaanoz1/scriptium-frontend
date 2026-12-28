"use client";

import React, { useId, useState } from "react";
import { RootList } from "@/app/[locale]/i/q/root/logic/useRootList";
import LetterPanel from "@/app/[locale]/i/q/root/components/LetterPanel";
import RootSearchInput from "@/app/[locale]/i/q/root/components/RootSearchInput";
import RootSortControl from "@/app/[locale]/i/q/root/components/RootSortControl";
import { cn } from "@/lib/utils";

type Props = {
  list: RootList;
};

const RootToolbar: React.FC<Props> = ({ list }) => {
  const panelId = useId();
  const [isPanelOpen, setIsPanelOpen] = useState(false);

  return (
    <div
      className={cn(
        "sticky top-[calc(var(--navbar-offset,5rem)+1rem)] z-20 flex flex-col gap-2 sm:flex-row sm:flex-wrap",
        isPanelOpen && "max-sm:static",
      )}
    >
      <RootSearchInput
        value={list.query}
        onChange={list.setQuery}
        panelId={panelId}
        isPanelOpen={isPanelOpen}
        onTogglePanel={() => setIsPanelOpen((open) => !open)}
      />
      {isPanelOpen && (
        <div className="sm:order-last sm:basis-full">
          <LetterPanel
            id={panelId}
            value={list.query}
            onChange={list.setQuery}
            onClose={() => setIsPanelOpen(false)}
          />
        </div>
      )}
      <RootSortControl
        order={list.order}
        onSelectField={list.selectField}
        onToggleDirection={list.toggleDirection}
      />
    </div>
  );
};

export default RootToolbar;
