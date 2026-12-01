import About from "@/components/About";
import ContactCta from "@/components/ContactCta";
import Curious from "@/components/Curious";
import Experience from "@/components/Experience";
import FinotSection from "@/components/FinotSection";
import JsonLd from "@/components/JsonLd";
import RelatedLinks from "@/components/RelatedLinks";
import Skills from "@/components/Skills";
import { pages } from "@/content/site";
import { absoluteUrl, breadcrumbs, pageMetadata, personRef } from "@/lib/seo";

export const metadata = pageMetadata("about", { ogType: "profile" });

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={[
          {
            "@type": "AboutPage",
            url: absoluteUrl(pages.about.path),
            name: `${pages.about.title} — Ayalnesh Worku Belete`,
            description: pages.about.description,
            mainEntity: personRef,
          },
          breadcrumbs([
            { name: "Home", path: "/" },
            { name: "About", path: pages.about.path },
          ]),
        ]}
      />
      <About />
      <FinotSection />
      <Experience />
      <Skills />
      <Curious />
      <RelatedLinks
        items={[
          { href: "/work/tailors", label: "Tailors", note: "The case study" },
          { href: "/work", label: "Selected work", note: "Every project" },
          { href: "/experiments", label: "Experiments", note: "Smaller builds & practice" },
        ]}
      />
      <ContactCta />
    </>
  );
}
