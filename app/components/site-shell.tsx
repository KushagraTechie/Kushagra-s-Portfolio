"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { publicAsset } from "@/lib/site-paths";
const nav = [["Home","/"],["Projects","/projects"],["Skills","/skills"],["Patent","/patent"],["Certificates","/certifications"],["Achievements","/achievements"],["Events","/events"],["Education","/education"],["Contact","/contact"]];
export default function SiteShell({ children }: { children: React.ReactNode }) {
 const path=usePathname(); const [theme,setTheme]=useState("light"); const [open,setOpen]=useState(false);
 useEffect(()=>{const saved=localStorage.getItem("kb-theme")||"light";document.documentElement.dataset.theme=saved;const frame=requestAnimationFrame(()=>setTheme(saved));return()=>cancelAnimationFrame(frame)},[]);
 function toggle(){const next=theme==="dark"?"light":"dark";setTheme(next);document.documentElement.dataset.theme=next;localStorage.setItem("kb-theme",next)}
 return <><header className="site-header"><Link className="brand" href="/">KB</Link><button className="menu-toggle" onClick={()=>setOpen(!open)} aria-label="Toggle navigation">{open?"×":"☰"}</button><nav className={open?"main-nav is-open":"main-nav"}>{nav.map(([label,href])=><Link onClick={()=>setOpen(false)} className={path===href||href!=="/"&&path.startsWith(href)?"active":""} href={href} key={href}>{label}</Link>)}</nav><button className="theme-toggle" onClick={toggle} aria-label="Toggle light and dark theme">{theme==="dark"?"☼":"☾"}<span>{theme==="dark"?"Light":"Dark"}</span></button></header><div key={path} className="route-entry">{children}</div><footer className="site-footer"><Link className="brand" href="/">KB</Link><span>Built with care · Phagwara, India</span><div><a href="https://github.com/KushagraTechie" target="_blank" rel="noreferrer">GitHub ↗</a><a href="https://www.linkedin.com/in/kushagra-bajpai-cse/" target="_blank" rel="noreferrer">LinkedIn ↗</a><a href="https://www.hackerrank.com/profile/kushagrabajpai21" target="_blank" rel="noreferrer">HackerRank ↗</a><a href="https://mail.google.com/mail/?view=cm&fs=1&to=kushagrabajpai2007%40gmail.com" target="_blank" rel="noreferrer">Gmail ↗</a><a href={publicAsset("/kushagra-bajpai-cv.pdf")} target="_blank" rel="noreferrer">CV ↗</a></div><span>© 2026 Kushagra Bajpai</span></footer></>
}
