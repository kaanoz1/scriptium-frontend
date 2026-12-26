"use client";

import React from "react";
import { Reorder, useDragControls } from "framer-motion";
import { TranslationComplete } from "@/classes/Islam/Quran/Translation/Complete";

export type StartDrag = (event: React.PointerEvent) => void;

export type SortableTranslationListProps = {
  translations: TranslationComplete[];
  onReorder: (ids: number[]) => void;
  renderRow: (translation: TranslationComplete, startDrag?: StartDrag) => React.ReactNode;
};

type ItemProps = Pick<SortableTranslationListProps, "renderRow"> & {
  translation: TranslationComplete;
};

const SortableItem: React.FC<ItemProps> = ({ translation, renderRow }) => {
  const dragControls = useDragControls();

  return (
    <Reorder.Item
      as="div"
      value={translation.id}
      dragListener={false}
      dragControls={dragControls}
      className="relative"
      whileDrag={{
        backgroundColor: "var(--card)",
        boxShadow: "0 8px 24px rgb(0 0 0 / 0.15)",
        zIndex: 1,
      }}
    >
      {renderRow(translation, (event) => dragControls.start(event))}
    </Reorder.Item>
  );
};

const SortableTranslationList: React.FC<SortableTranslationListProps> = ({
  translations,
  onReorder,
  renderRow,
}) => (
  <Reorder.Group
    as="div"
    axis="y"
    values={translations.map((translation) => translation.id)}
    onReorder={onReorder}
    className="flex flex-col divide-y"
  >
    {translations.map((translation) => (
      <SortableItem key={translation.id} translation={translation} renderRow={renderRow} />
    ))}
  </Reorder.Group>
);

export default SortableTranslationList;
