import React from "react";
import { cn } from "@/lib/utils";
import { Scene } from "./scene";
import { Branch, BRANCHES, LEAVES } from "./tree";

type Props = Pick<Scene, "growth" | "told" | "nodeBump" | "leafGrowth" | "sway" | "treeScale">;

const WIDTHS = [7, 4.6, 3.6, 2.8];

const pathOf = ({ from, control, to }: Branch) =>
  `M${from.x} ${from.y}Q${control.x} ${control.y} ${to.x} ${to.y}`;

const BranchStroke: React.FC<{ branch: Branch; progress: number; className?: string }> = ({
  branch,
  progress,
  className,
}) =>
  progress > 0 ? (
    <path
      d={pathOf(branch)}
      pathLength={1}
      strokeDasharray="1 2"
      strokeDashoffset={1 - progress}
      strokeWidth={WIDTHS[branch.level]}
      className={className}
    />
  ) : null;

const Tree: React.FC<Props> = ({ growth, told, nodeBump, leafGrowth, sway, treeScale }) => {
  if (treeScale <= 0) return null;

  return (
    <g transform={`translate(50 92) rotate(${sway}) scale(${treeScale}) translate(-50 -92)`}>
      {LEAVES.map(({ x, y, angle, level }) =>
        leafGrowth[level] > 0 ? (
          <path
            key={`${x},${y}`}
            d="M0 0Q3.5 -4 8.5 0Q3.5 4 0 0Z"
            transform={`translate(${x} ${y}) rotate(${angle}) scale(${leafGrowth[level]})`}
            stroke="none"
            className="fill-amber-300 dark:fill-amber-700"
          />
        ) : null,
      )}
      {BRANCHES.map((branch) => (
        <BranchStroke
          key={branch.id}
          branch={branch}
          progress={growth[branch.level]}
          className="stroke-amber-500 dark:stroke-amber-500"
        />
      ))}
      {BRANCHES.map((branch) => (
        <BranchStroke key={branch.id} branch={branch} progress={told[branch.level]} />
      ))}
      {BRANCHES.filter(({ level }) => level === 1 || level === 2).map(({ id, level, to }) =>
        growth[level] >= 1 ? (
          <circle
            key={id}
            cx={to.x}
            cy={to.y}
            r={(level === 1 ? 4.6 : 4) * (1 + nodeBump[level] * 0.4)}
            stroke="none"
            className={cn(
              told[level] >= 0.9
                ? "fill-amber-900 dark:fill-amber-100"
                : "fill-amber-600 dark:fill-amber-500",
            )}
          />
        ) : null,
      )}
    </g>
  );
};

export default Tree;
