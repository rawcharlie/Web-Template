"use client";

import { useState, type FormEvent } from "react";
import { UserPlus } from "lucide-react";

export interface TeamMember {
  id: string;
  name: string;
  email: string;
  role: "Owner" | "Editor" | "Viewer";
}

export interface TeamMembersPanelProps {
  className?: string;
}

const INITIAL_MEMBERS: TeamMember[] = [
  { id: "1", name: "Maya Lin", email: "maya@acme.dev", role: "Owner" },
  { id: "2", name: "Alex Rivera", email: "alex@acme.dev", role: "Editor" },
  { id: "3", name: "Samira Rao", email: "samira@acme.dev", role: "Viewer" },
];

export function TeamMembersPanel({ className = "" }: TeamMembersPanelProps) {
  const [members, setMembers] = useState<TeamMember[]>(INITIAL_MEMBERS);
  const [inviteEmail, setInviteEmail] = useState("");

  function handleInvite(e: FormEvent) {
    e.preventDefault();
    const cleaned = inviteEmail.trim();
    if (!cleaned || !cleaned.includes("@")) return;
    const localName = cleaned.split("@")[0];
    setMembers((prev) => [
      ...prev,
      {
        id: String(Date.now()),
        name: localName[0].toUpperCase() + localName.slice(1),
        email: cleaned,
        role: "Editor",
      },
    ]);
    setInviteEmail("");
  }

  return (
    <div
      className={`w-full space-y-4 rounded-2xl border border-border bg-surface-elevated p-5 ${className}`}
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="text-base font-semibold text-foreground">
            Team &amp; Permissions
          </h3>
          <p className="text-xs text-muted-foreground">
            {members.length} collaborators with Studio and token access
          </p>
        </div>

        <form onSubmit={handleInvite} className="flex items-center gap-2">
          <input
            type="email"
            aria-label="Invite teammate email"
            value={inviteEmail}
            onChange={(e) => setInviteEmail(e.target.value)}
            placeholder="teammate@company.com"
            className="w-44 rounded-lg border border-border bg-surface px-3 py-1.5 text-xs text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          />
          <button
            type="submit"
            className="inline-flex items-center gap-1.5 rounded-lg bg-primary px-3 py-1.5 text-xs font-semibold text-primary-foreground hover:bg-primary-hover"
          >
            <UserPlus className="size-3.5" aria-hidden="true" />
            Invite
          </button>
        </form>
      </div>

      <ul className="divide-y divide-border rounded-xl border border-border bg-surface">
        {members.map((member) => (
          <li
            key={member.id}
            className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 text-sm"
          >
            <div className="flex items-center gap-3">
              <span className="grid size-8 shrink-0 place-items-center rounded-full bg-primary-muted text-xs font-semibold text-primary">
                {member.name.slice(0, 2).toUpperCase()}
              </span>
              <div>
                <p className="text-xs font-semibold text-foreground">
                  {member.name}
                </p>
                <p className="text-[11px] text-muted-foreground">
                  {member.email}
                </p>
              </div>
            </div>
            <select
              aria-label={`Role for ${member.name}`}
              value={member.role}
              onChange={(e) =>
                setMembers((prev) =>
                  prev.map((m) =>
                    m.id === member.id
                      ? { ...m, role: e.target.value as TeamMember["role"] }
                      : m,
                  ),
                )
              }
              className="rounded-lg border border-border bg-surface-elevated px-2.5 py-1 text-xs font-medium text-foreground"
            >
              <option value="Owner">Owner</option>
              <option value="Editor">Editor</option>
              <option value="Viewer">Viewer</option>
            </select>
          </li>
        ))}
      </ul>
    </div>
  );
}
