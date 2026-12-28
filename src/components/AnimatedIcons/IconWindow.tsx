import React from "react";
import { cn } from "@/lib/utils";
import styles from "./IconWindow.module.css";

type Props = {
  isPlaying: boolean;
  className?: string;
  children: React.ReactNode;
};

export const ICON_VIEW_SIZE = 100;

const IconWindow: React.FC<Props> = ({ isPlaying, className, children }) => (
  <div className={styles.slot}>
    <div className={styles.window} data-playing={isPlaying}>
      <svg
        aria-hidden
        viewBox={`0 0 ${ICON_VIEW_SIZE} ${ICON_VIEW_SIZE}`}
        className={cn("block size-full", className)}
      >
        {children}
      </svg>
    </div>
  </div>
);

export default IconWindow;
