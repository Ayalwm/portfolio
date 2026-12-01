import JsonLd from "@/components/JsonLd";
import CuttingList from "@/components/measure/CuttingList";
import PatternHero from "@/components/measure/PatternHero";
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
      <PatternHero />
      <CuttingList />
    </>
  );
}
