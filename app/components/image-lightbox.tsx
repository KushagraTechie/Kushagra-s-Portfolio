"use client";
import Image from "next/image";
import type { ReactNode } from "react";
import { useEffect, useState } from "react";

type Props={src:string;alt:string;caption:string;className?:string;imageSizes?:string;children?:ReactNode};
export default function ImageLightbox({src,alt,caption,className="",imageSizes="90vw",children}:Props){
  const [open,setOpen]=useState(false);
  useEffect(()=>{if(!open)return;const previous=document.body.style.overflow;document.body.style.overflow="hidden";const onKey=(e:KeyboardEvent)=>{if(e.key==="Escape")setOpen(false)};window.addEventListener("keydown",onKey);return()=>{document.body.style.overflow=previous;window.removeEventListener("keydown",onKey)}},[open]);
  return <><button type="button" className={`lightbox-trigger ${className}`} onClick={()=>setOpen(true)} aria-label={`Open image: ${caption}`}>{children??<Image src={src} alt={alt} fill sizes={imageSizes}/>}<span className="lightbox-open-mark" aria-hidden="true">⤢</span></button>{open&&<div className="lightbox-backdrop" role="presentation" onMouseDown={e=>{if(e.target===e.currentTarget)setOpen(false)}}><section className="lightbox-dialog" role="dialog" aria-modal="true" aria-label={caption}><button type="button" className="lightbox-close" onClick={()=>setOpen(false)} aria-label="Close image viewer">×</button><div className="lightbox-image"><Image src={src} alt={alt} fill sizes="95vw" priority/></div><div className="lightbox-caption"><div><strong>{caption}</strong><p>{alt}</p></div><span>Press <kbd>Esc</kbd> to close</span></div></section></div>}</>;
}
