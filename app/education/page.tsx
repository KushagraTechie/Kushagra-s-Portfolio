import Link from "next/link";
import ImageLightbox from "@/app/components/image-lightbox";
import PageHeading from "@/app/components/page-heading";
import { education, training } from "@/lib/portfolio-data";

export default function Education() {
  return <main>
    <PageHeading eyebrow="THE PATH SO FAR" title="Education" intro="The schools and study that shaped my path into computer science, alongside hands-on project training." />
    <section className="section-wrap education-showcase">
      <div className="education-story">
        <div className="education-section-heading"><p className="eyebrow">ACADEMIC JOURNEY</p><h2>Learning, step by step<span className="accent">.</span></h2></div>
        <div className="education-records">{education.map((item, index) => <article className="education-record" key={item.school}>
          <span className="education-record-index">0{index + 1}</span>
          <div><p className="education-record-meta">{item.level}<span>{item.dates}</span></p><h3>{item.school}</h3><p className="education-record-program">{item.program}</p><span className="education-record-location">{item.location}</span></div>
          <span className="education-record-mark" aria-hidden="true">↗</span>
        </article>)}</div>
        <article className="training-highlight"><span className="training-mark" aria-hidden="true">+</span><div><p className="eyebrow">{training.date} · PROJECT TRAINING</p><h3>{training.title}</h3><p>{training.organization}</p><small>{training.detail}</small></div></article>
      </div>
      <aside className="education-portrait-column"><ImageLightbox className="education-photo-frame" src="/kushagra.jpg" alt="Kushagra Bajpai wearing a violet blazer with a backpack at university" caption="Kushagra Bajpai · University day" imageSizes="(max-width:800px) 90vw, 36vw"/><div className="education-photo-note"><span>COMPUTER SCIENCE</span><span>PHAGWARA · INDIA</span></div><div className="education-next-step"><span className="eyebrow">CONTINUE EXPLORING</span><h3>How I turn learning into working software.</h3><Link className="button primary" href="/skills">Explore my skills ↗</Link></div></aside>
    </section>
  </main>;
}
