import React from "react";

export const keepEnter = (event: React.KeyboardEvent) => {
  if (event.key === "Enter") event.stopPropagation();
};
