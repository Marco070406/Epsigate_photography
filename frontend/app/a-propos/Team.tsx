"use client";

import Photo from "../components/Photo";
import type { TeamMember } from "@/lib/types";
import { imageProps } from "@/lib/api";
import { EXAMPLE_TEAM_NAMES } from "@/lib/site-data";
import { useApiData } from "@/lib/useApiData";

const NO_MEMBERS: TeamMember[] = [];

export default function Team() {
  const members = useApiData("/team", NO_MEMBERS).filter(
    (member) => !EXAMPLE_TEAM_NAMES.includes(member.name)
  );

  if (members.length === 0) return null;

  return (
    <section className="container team">
      <h2 className="display-2">L’équipe</h2>
      <ul className="team-list">
        {members.map((member) => (
          <li key={member.id}>
            {member.photo && (
              <div className="team-photo">
                <Photo
                  {...imageProps(member.photo, "/portrait-afro.jpg")}
                  alt={member.name}
                  fill
                  sizes="(max-width: 640px) 92vw, 30vw"
                />
              </div>
            )}
            <h3>{member.name}</h3>
            <p className="team-role">{member.role}</p>
            <p>{member.bio}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
