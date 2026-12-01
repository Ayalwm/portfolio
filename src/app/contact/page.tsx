import Contact from "@/components/Contact";
import JsonLd from "@/components/JsonLd";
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
    </>
  );
}
