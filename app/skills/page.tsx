"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import PageHeading from "@/app/components/page-heading";
import { skills } from "@/lib/portfolio-data";

const skillGroups = [
  { group: "Languages", family: "Code", note: "Programming languages from my coursework and development toolkit.", example: "C++ · Smart Hostel Management System", href: "/projects/smart-hostel-management", icon: "{ }" },
  { group: "Frontend", family: "Product", note: "The interface tools I use to shape clear, responsive web experiences.", example: "Next.js · Schedura", href: "/projects/schedura", icon: "▧" },
  { group: "Backend & APIs", family: "Product", note: "Server-side frameworks, APIs, and integrations for connected applications.", example: "Firebase Auth · InternShield AI", href: "/projects/internshield-ai", icon: "↗" },
  { group: "Data", family: "Data & tools", note: "Database systems and data technologies across app development and study.", example: "Supabase · Schedura", href: "/projects/schedura", icon: "⌘" },
  { group: "Tools & desktop", family: "Data & tools", note: "Tools for version control and building native desktop software.", example: "Qt Widgets · Smart Hostel Management System", href: "/projects/smart-hostel-management", icon: "▱" },
  { group: "Core computer science", family: "Foundations", note: "Computer science foundations used throughout classes and projects.", example: "Data structures · Object-oriented programming", href: "/education", icon: "⌬" },
];
const filters = ["All areas", "Code", "Product", "Data & tools", "Foundations"];

export default function Skills() {
  const [active, setActive] = useState("All areas");
  const displayed = useMemo(() => skillGroups.filter((group) => active === "All areas" || group.family === active), [active]);
  const total = skills.reduce((count, group) => count + group.items.length, 0);

  return <main className="skills-page">
    <PageHeading eyebrow="TOOLS · PRACTICE · FOUNDATIONS" title="My skills" intro="A practical map of the languages, tools, and foundations I bring to a build. Explore an area to see the skills in it and where they show up in my work." />
    <section className="section-wrap skills-overview">
      <div className="skills-overview-copy"><p className="eyebrow">THE TOOLKIT, AT A GLANCE</p><h2>Ideas become<br/><em>things that work.</em></h2><p>From the first interface to the systems behind it, these are the skills I’m learning and applying across coursework and projects.</p></div>
      <div className="skills-count-board"><div className="skills-total"><strong>{String(total).padStart(2,"0")}</strong><span>skills across<br/>six areas</span></div><div className="skills-signal" aria-hidden="true"><i/><i/><i/><i/><i/><i/></div><span className="skills-board-caption">A WORKING TOOLKIT · ALWAYS GROWING</span></div>
    </section>
    <section className="section-wrap skills-explorer" aria-label="Explore skill areas">
      <div className="skills-filter-bar"><div><p className="eyebrow">EXPLORE BY AREA</p><h2>Pick a part of the toolkit<span className="accent">.</span></h2></div><div className="skills-filters" role="group" aria-label="Filter skills by area">{filters.map((filter) => <button type="button" key={filter} aria-pressed={active === filter} className={active === filter ? "is-active" : ""} onClick={() => setActive(filter)}>{filter}<span>{filter === "All areas" ? skillGroups.length : skillGroups.filter((group) => group.family === filter).length}</span></button>)}</div></div>
      <div className="skills-showcase-grid">{displayed.map((area, index) => { const group = skills.find((entry) => entry.group === area.group)!; return <article className="skills-showcase-card" key={area.group} style={{ animationDelay: `${index * 65}ms` }}>
        <div className="skills-card-topline"><span className="skills-card-index">0{skillGroups.findIndex((entry) => entry.group === area.group) + 1} / 06</span><span className="skills-card-icon" aria-hidden="true">{area.icon}</span></div>
        <p className="skills-family-label">{area.family}</p><h3>{area.group}</h3><p className="skills-area-note">{area.note}</p>
        <div className="skills-chip-cloud">{group.items.map((item) => <span key={item}>{item}</span>)}</div>
        <Link className="skills-work-link" href={area.href}><span>In practice</span><strong>{area.example}</strong><b aria-hidden="true">↗</b></Link>
      </article>; })}</div>
    </section>
    <section className="section-wrap skills-endnote"><p className="eyebrow">ALWAYS LEARNING</p><p>This list reflects the skills in my portfolio. Project pages share more about how selected tools fit into a specific build.</p><Link className="underlink" href="/projects">See the projects ↗</Link></section>
  </main>;
}
