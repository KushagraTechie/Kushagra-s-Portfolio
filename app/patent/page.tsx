import ImageLightbox from "@/app/components/image-lightbox";
import PageHeading from "@/app/components/page-heading";
import { patentProject } from "@/lib/portfolio-data";

export default function PatentPage() {
  return <main>
    <PageHeading eyebrow="IDEA · PROTOTYPE · RESEARCH" title="Patent & R&D" intro="A closer look at GlowGenius, the automated lamp prototype, its hardware concept, and the research request record." />
    <section className="section-wrap patent-detail">
      <div className="patent-opening">
        <div><p className="eyebrow">{patentProject.category} · REQUEST {patentProject.requestId}</p><h2>{patentProject.title}<span className="accent">.</span></h2><p>{patentProject.description}</p><div className="patent-meta"><span><small>RECORD STATUS</small><strong>{patentProject.status}</strong></span><span><small>REVIEW RECORD</small><strong>{patentProject.reviewDate}</strong></span><span><small>COORDINATOR</small><strong>{patentProject.coordinator}</strong></span></div></div>
        <ImageLightbox className="patent-feature-image" src={patentProject.images[0].src} alt={patentProject.images[0].alt} caption={patentProject.images[0].caption} imageSizes="(max-width:700px) 90vw, 44vw" />
      </div>
      <div className="patent-section-heading"><p className="eyebrow">THE PROTOTYPE</p><h2>Hardware, working together<span className="accent">.</span></h2><p>Photos and the system diagram supplied with the project show its interface, lamp states, and component connections.</p></div>
      <div className="patent-gallery">{patentProject.images.map((image)=><figure key={image.src}><ImageLightbox className="patent-gallery-image" src={image.src} alt={image.alt} caption={image.caption} imageSizes="(max-width:700px) 90vw, 30vw"/><figcaption>{image.caption}</figcaption></figure>)}</div>
      <div className="patent-section-heading"><p className="eyebrow">SYSTEM COMPONENTS</p><h2>What each part does<span className="accent">.</span></h2></div>
      <div className="technology-detail-grid">{patentProject.technologyDetails.map((item)=><article className="technology-detail-card" key={item.name}><span>{item.role}</span><h3>{item.name}</h3><p>{item.detail}</p></article>)}</div>
      <div className="patent-proof-layout"><div><p className="eyebrow">RESEARCH REQUEST RECORD</p><h2>Request accepted for review<span className="accent">.</span></h2><p>{patentProject.statusNote}</p><p className="patent-proof-caption">The shared record lists request {patentProject.requestId} under IPR → Patent and names {patentProject.coordinator}, dated {patentProject.reviewDate}.</p></div><ImageLightbox className="patent-proof-image" src={patentProject.proof} alt="Research and Development portal record showing acceptance of patent request 99067 by the DRD Coordinator" caption="Research and Development portal · Patent request 99067 accepted by DRD Coordinator" imageSizes="(max-width:700px) 90vw, 45vw" /></div>
      <p className="patent-status-note">Status wording follows the supplied portal record. It confirms coordinator acceptance of the request and does not indicate a granted patent.</p>
    </section>
  </main>;
}
