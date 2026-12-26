"use client";
import { useState } from "react";
export function ProfileEditor({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  const [user, setUser] = useState("Sam Lee"),
    [bio, setBio] = useState("Product designer");
  return (
    <section className="mx-auto w-full max-w-2xl rounded-2xl border p-5 shadow-sm sm:p-7">
      <h2 className="text-xl font-semibold tracking-tight">{title}</h2>
      <p className="mt-2 mb-6 max-w-xl opacity-75">{description}</p>
      <div className="mb-4 rounded-xl bg-indigo-500/10 p-5">
        <strong>{user || "Your name"}</strong>
        <p>{bio}</p>
      </div>
      <label>
        Name
        <input
          className="w-full rounded-lg border bg-transparent p-3"
          value={user}
          onChange={(e) => setUser(e.target.value)}
        />
      </label>
      <label>
        Bio
        <textarea
          className="w-full rounded-lg border bg-transparent p-3"
          maxLength={160}
          value={bio}
          onChange={(e) => setBio(e.target.value)}
        />
      </label>
    </section>
  );
}
