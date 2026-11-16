"use client";
import { useState } from "react";
export default function InteractiveName(){const [playing,setPlaying]=useState(false);return <button className={`interactive-name${playing?" is-animating":""}`} aria-label="Kushagra Bajpai — replay name animation" onClick={()=>{setPlaying(false);requestAnimationFrame(()=>setPlaying(true));window.setTimeout(()=>setPlaying(false),1100)}}><span aria-hidden="true">Kushagra<br/><em>Bajpai</em></span><span className="sr-only">Kushagra Bajpai</span></button>}
