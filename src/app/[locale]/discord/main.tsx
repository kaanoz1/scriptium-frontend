import React from "react";
import { getTranslations } from "next-intl/server";
import { FaDiscord } from "react-icons/fa";
import CommandCard from "@/app/[locale]/discord/components/CommandCard";
import ExampleAnswer from "@/app/[locale]/discord/components/ExampleAnswer";
import { BOT_COMMAND_GROUPS } from "@/app/[locale]/discord/logic/commands";
import PageBreadcrumbs from "@/components/Page/PageBreadcrumbs";
import PageHeader from "@/components/Page/PageHeader";
import PageShell from "@/components/Page/PageShell";
import { DISCORD_INVITE_URL } from "@/configuration";
import { instrumentSerif } from "@/fonts";
import { cn } from "@/lib/utils";

const SECTION_TITLE = cn(instrumentSerif.className, "text-4xl tracking-tight");

const Main: React.FC = async () => {
  const t = await getTranslations("Pages.Discord");

  return (
    <PageShell size="lg">
      <PageBreadcrumbs items={[{ label: "Discord" }]} />

      <PageHeader
        eyebrow={t("Header.Eyebrow")}
        title={t("Header.Title")}
        description={t("Header.Description")}
        actions={
          DISCORD_INVITE_URL ? (
            <a
              href={DISCORD_INVITE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-[#5865F2] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#4752C4]"
            >
              <FaDiscord size={18} aria-hidden />
              {t("Header.AddToServer")}
            </a>
          ) : (
            <p className="rounded-full border border-[#5865F2]/30 bg-[#5865F2]/[0.06] px-4 py-2 text-sm">
              {t("Header.InviteSoon")}
            </p>
          )
        }
      />

      <ExampleAnswer />

      <section className="flex flex-col gap-6">
        <div className="flex flex-col gap-1">
          <h2 className={SECTION_TITLE}>{t("Commands.Title")}</h2>
          <p className="text-sm text-muted-foreground">{t("Commands.Description")}</p>
        </div>

        {BOT_COMMAND_GROUPS.map((group) => (
          <div key={group.id} className="flex flex-col gap-3">
            <h3 className="text-sm font-semibold text-muted-foreground">
              {t(`Commands.Groups.${group.id}`)}
            </h3>
            <ul className="grid grid-cols-1 gap-3 md:grid-cols-2">
              {group.commands.map((command) => (
                <CommandCard
                  key={command.id}
                  command={command}
                  description={t(`Commands.Items.${command.id}`)}
                  exampleLabel={t("Commands.Try")}
                />
              ))}
            </ul>
          </div>
        ))}
      </section>
    </PageShell>
  );
};

export default Main;
