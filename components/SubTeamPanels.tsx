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
    <div className="border-t-2 border-ink">
      {teams.map((team) => {
        const expandable = !!team.projects?.length;
        const isOpen = openId === team.name;
        const panelId = `subteam-panel-${team.name.toLowerCase()}`;

        if (!expandable) {
          return (
            <div
              key={team.name}
              className="border-b border-line py-7"
            >
              <h3 className="display text-[clamp(1.75rem,3vw,2.5rem)]">
                {team.name}
              </h3>
              {team.description && <p className="mt-3 text-lg text-ink/70">{team.description}</p>}
            </div>
          );
        }

        return (
          <div key={team.name} className="border-b border-line">
            <h3>
              <button
                type="button"
                onClick={() => toggle(team.name)}
                aria-expanded={isOpen}
                aria-controls={panelId}
                className="group flex w-full cursor-pointer items-center justify-between gap-4 py-7 text-left"
              >
                <span>
                  <span className="display block text-[clamp(1.75rem,3vw,2.5rem)] transition-colors group-hover:text-purple">{team.name}</span>
                  <span className="label mt-2 block text-ink/60">
                    {team.projects?.length} projects
                  </span>
                </span>
                {/* Rotates rather than swapping glyphs, so the control reads as
                    one object changing state. */}
                <span
                  aria-hidden="true"
                  className={`grid h-11 w-11 shrink-0 place-items-center border border-ink/20 text-purple transition-transform duration-300 ${
                    isOpen ? "rotate-45" : ""
                  }`}
                >
                  <svg viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2"><path d="M10 3v14M3 10h14" /></svg>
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
                <div className="grid gap-x-12 gap-y-7 pb-10 pt-2 md:grid-cols-2">
                  {team.projects?.map((project) => (
                    <div key={project.name}>
                      <h4 className="text-lg font-bold text-purple">
                        {project.name}
                      </h4>
                      <p className="mt-1 text-base leading-relaxed text-ink/75">
                        {project.description}
                      </p>
                    </div>
                  ))}

                  {team.closing && (
                    <p className="border-t border-line pt-6 text-ink/80 md:col-span-2">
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
