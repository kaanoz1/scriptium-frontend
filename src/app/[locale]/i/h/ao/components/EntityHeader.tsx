import React from "react";

type Props = {
  eyebrow?: React.ReactNode;
  title: string;
  subtitle?: React.ReactNode;
  children?: React.ReactNode;
};

const EntityHeader: React.FC<Props> = ({ eyebrow, title, subtitle, children }) => (
  <header className="flex flex-col gap-6">
    <div dir="rtl" className="flex flex-col items-start gap-3">
      {eyebrow && <div className="font-arabic text-base text-muted-foreground">{eyebrow}</div>}
      <h1 lang="ar" className="font-arabic text-4xl leading-snug md:text-5xl md:leading-snug">
        {title}
      </h1>
      {subtitle && (
        <p lang="ar" className="font-arabic text-xl text-muted-foreground">
          {subtitle}
        </p>
      )}
    </div>
    {children}
  </header>
);

export default EntityHeader;
