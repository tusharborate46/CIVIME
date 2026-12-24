import { useEffect, useState, type FormEvent } from "react";
import { accountInitials, accountName, type CivimeUser } from "../auth/session";

type ProfileDraft = {
  full_name: string;
  email: string;
  phone: string;
  location: string;
  specialization: string;
  qualifications: string;
};

function draftFromUser(user: CivimeUser): ProfileDraft {
  return {
    full_name: accountName(user) === "My account" ? "" : accountName(user),
    email: user.email ?? "",
    phone: user.phone ?? "",
    location: user.location ?? "",
    specialization: user.specialization ?? "",
    qualifications: user.qualifications ?? "",
  };
}

const inputClass =
  "min-h-11 w-full rounded-lg border border-[#c9bfad] bg-white px-3 py-2 text-sm text-ink outline-none transition focus:border-forest focus:ring-2 focus:ring-forest/15";

export function AccountProfile({
  user,
  engineer,
  onSave,
}: {
  user: CivimeUser;
  engineer: boolean;
  onSave: (next: CivimeUser) => void;
}) {
  const [draft, setDraft] = useState(() => draftFromUser(user));
  const [saved, setSaved] = useState(false);

  useEffect(() => setDraft(draftFromUser(user)), [user]);

  function update<K extends keyof ProfileDraft>(key: K, value: ProfileDraft[K]) {
    setSaved(false);
    setDraft((current) => ({ ...current, [key]: value }));
  }

  function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    onSave({ ...user, ...draft, name: draft.full_name });
    setSaved(true);
  }

  const fields: [keyof ProfileDraft, string][] = engineer
    ? [
        ["specialization", "Specialisation"],
        ["location", "Based in"],
      ]
    : [["location", "Location"]];

  return (
    <div className="mx-auto max-w-[1180px] px-4 py-8 sm:px-[5%]">
      <header className="mb-7 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="flex items-center gap-2 text-sm font-bold tracking-wide text-rust before:h-px before:w-5 before:bg-current">
            ACCOUNT
          </p>
          <h1 id="profile-heading" className="mt-1 font-display text-[clamp(2rem,3.5vw,3rem)] leading-tight font-bold tracking-[-.03em] text-forest">
            My Profile
          </h1>
          <p className="mt-1 text-sm text-[#514d43]">
            Keep your CIVIME account details up to date.
          </p>
        </div>
        <span className="rounded-full border border-[#d9d0bd] bg-[#fbf8ef] px-3 py-1.5 text-sm font-semibold text-forest">
          {engineer ? "Engineer profile" : "Customer profile"}
        </span>
      </header>

      <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.5fr)]">
        <section className="rounded-xl border border-[#ded4c1] bg-[#fbf8ef] p-5 shadow-[0_2px_7px_#36200b0d]">
          <div className="flex items-center gap-3">
            <span className="grid size-14 shrink-0 place-items-center rounded-full bg-forest text-lg font-bold text-white">
              {accountInitials(user)}
            </span>
            <div className="min-w-0">
              <h2 className="truncate text-lg font-bold text-ink">{accountName(user)}</h2>
              <p className="text-sm text-[#514d43]">
                {engineer ? draft.specialization || "CIVIME Engineer" : "CIVIME Customer"}
              </p>
            </div>
          </div>
          <dl className="mt-5 grid gap-3 border-t border-[#e4dccd] pt-4 text-sm">
            <div>
              <dt className="font-semibold text-[#514d43]">Email</dt>
              <dd className="mt-0.5 break-all">{draft.email || "Add an email address"}</dd>
            </div>
            {draft.phone && (
              <div>
                <dt className="font-semibold text-[#514d43]">Phone</dt>
                <dd className="mt-0.5">{draft.phone}</dd>
              </div>
            )}
            {engineer && (
              <div>
                <dt className="font-semibold text-[#514d43]">Profile status</dt>
                <dd className="mt-1 flex items-center gap-2">
                  <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-[#e2dacb]">
                    <span
                      className="block h-full rounded-full bg-forest"
                      style={{
                        width: `${Math.round(
                          ([draft.full_name, draft.email, draft.phone, draft.location, draft.specialization, draft.qualifications].filter(Boolean).length / 6) * 100,
                        )}%`,
                      }}
                    />
                  </span>
                  <span>
                    {Math.round(
                      ([draft.full_name, draft.email, draft.phone, draft.location, draft.specialization, draft.qualifications].filter(Boolean).length / 6) * 100,
                    )}% complete
                  </span>
                </dd>
              </div>
            )}
          </dl>
        </section>

        <form
          onSubmit={save}
          className="grid gap-4 rounded-xl border border-[#ded4c1] bg-[#fbf8ef] p-5 shadow-[0_2px_7px_#36200b0d]"
        >
          <div>
            <h2 className="text-lg font-bold text-forest">Personal information</h2>
            <p className="mt-1 text-sm text-[#514d43]">
              This information is used to identify you in your workspace.
            </p>
          </div>
          <label className="grid gap-1 text-sm font-semibold">
            Full name
            <input
              required
              value={draft.full_name}
              onChange={(event) => update("full_name", event.target.value)}
              className={inputClass}
            />
          </label>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="grid gap-1 text-sm font-semibold">
              Email
              <input
                type="email"
                required
                value={draft.email}
                onChange={(event) => update("email", event.target.value)}
                className={inputClass}
              />
            </label>
            <label className="grid gap-1 text-sm font-semibold">
              Phone
              <input
                type="tel"
                value={draft.phone}
                onChange={(event) => update("phone", event.target.value)}
                className={inputClass}
              />
            </label>
          </div>
          {fields.map(([key, label]) => (
            <label key={key} className="grid gap-1 text-sm font-semibold">
              {label}
              <input
                value={draft[key]}
                onChange={(event) => update(key, event.target.value)}
                className={inputClass}
              />
            </label>
          ))}
          {engineer && (
            <label className="grid gap-1 text-sm font-semibold">
              Qualifications and professional details
              <textarea
                rows={4}
                value={draft.qualifications}
                onChange={(event) => update("qualifications", event.target.value)}
                className={`${inputClass} resize-y`}
              />
            </label>
          )}
          <div className="flex flex-wrap items-center gap-3 border-t border-[#e4dccd] pt-4">
            <button
              type="submit"
              className="inline-flex min-h-11 items-center justify-center rounded-full bg-forest px-5 text-sm font-bold text-white transition hover:bg-[#294e3e]"
            >
              Save profile
            </button>
            {saved && <p role="status" className="text-sm font-semibold text-forest">Profile saved.</p>}
          </div>
        </form>
      </div>
    </div>
  );
}
