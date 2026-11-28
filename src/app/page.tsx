import ContactCta from "@/components/ContactCta";
import Hero from "@/components/Hero";
import AboutPreview from "@/components/home/AboutPreview";
import Featured from "@/components/home/Featured";
import HomeIntro from "@/components/home/HomeIntro";
import JsonLd from "@/components/JsonLd";
import { site } from "@/content/site";
import { pageMetadata, personRef } from "@/lib/seo";

export const metadata = pageMetadata("home", { ogType: "profile" });

export default function Home() {
  return (
    <>
      <JsonLd
        data={{
          "@type": "ProfilePage",
          "@id": `${site.url}/#profile`,
          url: `${site.url}/`,
          name: site.title,
          isPartOf: { "@id": `${site.url}/#website` },
          mainEntity: personRef,
        }}
      />
      <Hero />
      <HomeIntro />
      <Featured />
      <AboutPreview />
      <ContactCta />
    </>
  );
}
