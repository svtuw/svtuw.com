"use client";

import { useCallback, useState } from "react";
import type { SubTeam } from "@/lib/data";

/**
 * The subteam cards. Each expands in place to reveal its project list — the
 * content runs to several hundred words per subteam, far past what a hover
 * tooltip can carry, so this is a click/tap disclosure rather than a hover
 * reveal.
 *
 * State lives here rather than in each card so only one panel is open at a
 * time: opening one closes whatever was open.
 *
 * A subteam with no `projects` (currently Business) renders as a plain,
 * inert card — no button, no chevron, nothing to press.
 */
export default function SubTeamPanels({ teams }: { teams: SubTeam[] }) {
  const [openId, setOpenId] = useState<string | null>(null);

  const toggle = useCallback(
    (name: string) => setOpenId((cur) => (cur === name ? null : name)),
    []
  );

  return (
    <div className="space-y-4">
      {teams.map((team) => {
        const expandable = !!team.projects?.length;
        const isOpen = openId === team.name;
        const panelId = `subteam-panel-${team.name.toLowerCase()}`;

        if (!expandable) {
          return (
            <div
              key={team.name}
              className="rounded-sm border border-line bg-surface p-6"
            >
              <h3 className="display text-3xl text-ink">
                {team.name}
              </h3>
              {team.description && <p className="mt-2 text-ink/70">{team.description}</p>}
            </div>
          );
        }

        return (
          <div key={team.name} className={`overflow-hidden rounded-sm border bg-surface transition-colors ${isOpen ? "border-purple" : "border-line"}`}>
            <h3>
              <button
                type="button"
                onClick={() => toggle(team.name)}
                aria-expanded={isOpen}
                aria-controls={panelId}
                className="flex w-full cursor-pointer items-center justify-between gap-4 p-6 text-left transition-colors hover:bg-mist"
              >
                <span>
                  <span className="display block text-3xl text-ink">{team.name}</span>
                  <span className="eyebrow mt-1 block text-ink/65">
                    {team.projects?.length} projects
                  </span>
                </span>
                {/* Rotates rather than swapping glyphs, so the control reads as
                    one object changing state. */}
                <span
                  aria-hidden="true"
                  className={`grid h-10 w-10 shrink-0 place-items-center rounded-full border border-line text-2xl leading-none text-purple transition-transform duration-300 ${
                    isOpen ? "rotate-45" : ""
                  }`}
                >
                  +
                </span>
              </button>
            </h3>

            {/* grid-template-rows 0fr -> 1fr animates to the content's natural
                height without hardcoding one, which matters when the panels
                differ by hundreds of words. The inner child needs min-height:0
                so the closed state can actually collapse.

                Set inline rather than through a utility class only because the
                value is derived from state; the `grid-rows-[1fr]` utility
                resolves identically. */}
            <div
              id={panelId}
              role="region"
              aria-label={`${team.name} projects`}
              className="grid transition-[grid-template-rows] duration-[400ms] ease-out"
              style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}
            >
              <div className="min-h-0 overflow-hidden">
                <div className="grid gap-x-10 gap-y-6 border-t border-line px-6 py-6 md:grid-cols-2">
                  {team.projects?.map((project) => (
                    <div key={project.name}>
                      <h4 className="display text-xl text-purple">
                        {project.name}
                      </h4>
                      <p className="mt-1 text-[0.95rem] leading-relaxed text-ink/75">
                        {project.description}
                      </p>
                    </div>
                  ))}

                  {team.closing && (
                    <p className="border-t border-line pt-5 text-ink/80 md:col-span-2">
                      {team.closing}
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
