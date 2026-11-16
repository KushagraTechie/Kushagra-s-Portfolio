"use client";
import PageHeading from "@/app/components/page-heading";

const recipient="kushagrabajpai2007@gmail.com";
export default function Contact(){
  function submit(e:React.FormEvent<HTMLFormElement>){
    e.preventDefault();const data=new FormData(e.currentTarget);const subject=String(data.get("subject")||"Portfolio inquiry");const body=`From: ${data.get("name")}\nEmail: ${data.get("email")}\n\n${data.get("message")}`;
    const compose=`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(recipient)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.location.assign(compose);
  }
  const gmail=`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(recipient)}`;
  return <main><PageHeading eyebrow="LET’S CONNECT" title="Contact" intro="Have a project idea, an opportunity, or a question? Fill in the message and continue in Gmail to send it."/><section className="section-wrap contact-layout"><div className="contact-card"><p className="eyebrow">GET IN TOUCH</p><a className="button primary gmail-permanent" href={gmail} target="_blank" rel="noreferrer">Open Gmail ↗</a><a href="https://www.linkedin.com/in/kushagra-bajpai-cse/" target="_blank" rel="noreferrer">LinkedIn profile ↗</a><a href="https://github.com/KushagraTechie" target="_blank" rel="noreferrer">GitHub ↗</a><a href="https://www.hackerrank.com/profile/kushagrabajpai21" target="_blank" rel="noreferrer">HackerRank ↗</a><p className="fine-print">Gmail opens with the recipient and your message details filled in. Review it there, then press Send.</p></div><form className="contact-form" onSubmit={submit}><label>Your name<input required name="name" autoComplete="name" minLength={2} maxLength={100}/></label><label>Your email<input required name="email" type="email" autoComplete="email" maxLength={254}/></label><label>Subject<input name="subject" maxLength={160}/></label><label>Your message<textarea required name="message" rows={6} minLength={10} maxLength={5000}/></label><button className="button primary" type="submit">Continue to Gmail ↗</button></form></section></main>
}
