import Contact from "@/components/Contact";
import JsonLd from "@/components/JsonLd";
import RelatedLinks from "@/components/RelatedLinks";
import { pages } from "@/content/site";
import { absoluteUrl, breadcrumbs, pageMetadata, personRef } from "@/lib/seo";

export const metadata = pageMetadata("contact");

export default function ContactPage() {
  return (
    <>
      <JsonLd
        data={[
          {
            "@type": "ContactPage",
            url: absoluteUrl(pages.contact.path),
            name: `${pages.contact.title} — Ayalnesh Worku Belete`,
            description: pages.contact.description,
            mainEntity: personRef,
          },
          breadcrumbs([
            { name: "Home", path: "/" },
            { name: "Contact", path: pages.contact.path },
          ]),
        ]}
      />
      <Contact />
      <RelatedLinks
        items={[
          { href: "/work", label: "Selected work", note: "What I've built" },
          { href: "/about", label: "About", note: "Story, experience & toolkit" },
          { href: "/experiments", label: "Experiments", note: "Smaller builds & practice" },
        ]}
      />
    </>
  );
}
