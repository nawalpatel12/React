import { useState } from "react";

function TeamMemberCard({ member }) {
  const [imageFailed, setImageFailed] = useState(false);
  const initials = member.name
    .split(" ")
    .map((part) => part[0])
    .join("");

  return (
    <article className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div className="flex aspect-square items-center justify-center overflow-hidden bg-sky-50">
        {member.imageSrc && !imageFailed ? (
          <img
            src={member.imageSrc}
            alt={member.name}
            className="h-full w-full object-cover"
            onError={() => setImageFailed(true)}
          />
        ) : (
          <span
            aria-hidden="true"
            className="flex h-24 w-24 items-center justify-center rounded-full bg-[#242360] text-3xl font-bold text-white"
          >
            {initials}
          </span>
        )}
      </div>
      <div className="p-5 text-center">
        <h3 className="text-xl font-semibold text-slate-900">{member.name}</h3>
        <p className="mt-1 text-slate-600">{member.role}</p>
      </div>
    </article>
  );
}

export default function AboutTeamSection({
  headingPrefix = "Our",
  highlightText = "Team",
  members = [],
}) {
  return (
    <section className="bg-slate-50 px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <h2 className="mb-10 text-center text-3xl font-bold text-slate-900 sm:text-4xl">
          {headingPrefix} <span className="text-[#242360]">{highlightText}</span>
        </h2>
        <div className="mx-auto grid max-w-4xl grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3">
          {members.map((member) => (
            <TeamMemberCard key={member.name} member={member} />
          ))}
        </div>
      </div>
    </section>
  );
}