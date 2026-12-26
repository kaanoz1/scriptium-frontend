import React from "react";
import { BotCommand } from "@/app/[locale]/discord/logic/commands";

type Props = {
  command: BotCommand;
  description: string;
  exampleLabel: string;
};

const CommandCard: React.FC<Props> = ({ command, description, exampleLabel }) => (
  <li className="flex flex-col gap-3 rounded-2xl border border-border/60 bg-card/70 p-5">
    <div className="flex flex-wrap items-center gap-2 font-mono text-sm">
      <h4 className="font-semibold">{command.name}</h4>
      {command.options?.map((option) => (
        <span
          key={option}
          className="rounded-md border border-border/60 bg-muted/60 px-1.5 py-0.5 text-xs text-muted-foreground"
        >
          {option}
        </span>
      ))}
    </div>
    <p className="text-sm leading-relaxed text-muted-foreground">{description}</p>
    {command.example && (
      <p className="mt-auto text-xs text-muted-foreground">
        {exampleLabel}:{" "}
        <code className="font-mono text-foreground wrap-anywhere">{command.example}</code>
      </p>
    )}
  </li>
);

export default CommandCard;
