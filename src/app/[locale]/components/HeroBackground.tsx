const HeroBackground = () => {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
    >
      <div
        className="absolute inset-0 opacity-[0.35] dark:opacity-[0.18]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, var(--foreground) 1px, transparent 0)",
          backgroundSize: "28px 28px",
          maskImage:
            "radial-gradient(ellipse 60% 55% at 50% 40%, black 20%, transparent 75%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 60% 55% at 50% 40%, black 20%, transparent 75%)",
        }}
      />

      <div className="absolute left-1/2 top-[18%] h-72 w-[min(90vw,48rem)] -translate-x-1/2 rounded-full bg-linear-to-r from-amber-300/25 via-emerald-300/20 to-sky-300/25 blur-[100px] dark:from-amber-500/15 dark:via-emerald-500/10 dark:to-sky-500/15" />
    </div>
  );
};

export default HeroBackground;
