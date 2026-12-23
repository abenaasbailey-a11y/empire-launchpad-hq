import { createFileRoute } from "@tanstack/react-router";
import { PressKitPage } from "@/components/landing/PressKitPage";
import headshot from "@/assets/press/headshot.png.asset.json";

const URL = "https://herempireera.com/press";
const IMAGE = `https://herempireera.com${headshot.url}`;
const TITLE = "Press & Media Kit — Her Empire Era | Abenaa Bailey";
const DESCRIPTION =
  "Media kit for Her Empire Era: founder bio for Abenaa Bailey, M.Ed., brand story, key facts, quotes and high-resolution press photos cleared for editorial use.";

export const Route = createFileRoute("/press")({
  component: PressKitPage,
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: "Her Empire Era — Press & Media Kit" },
      {
        property: "og:description",
        content:
          "Founder bio, brand story, approved photography and press contact for Abenaa Bailey and Her Empire Era.",
      },
      { property: "og:type", content: "profile" },
      { property: "og:url", content: URL },
      { property: "og:image", content: IMAGE },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: IMAGE },
    ],
    links: [{ rel: "canonical", href: URL }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Person",
          "@id": `${URL}#abenaa-bailey`,
          name: "Abenaa Bailey",
          honorificSuffix: "M.Ed.",
          jobTitle: "Founder",
          image: IMAGE,
          url: URL,
          address: {
            "@type": "PostalAddress",
            addressLocality: "Houston",
            addressRegion: "Texas",
          },
          award: [
            "2021 Top 50 Black Professionals & Entrepreneurs of Texas Honoree — d-mars.com (9th Edition), featured on pages 90–91",
            "Bring Awareness to Domestic Violence award — Couture Lifestyle Magazine",
            "Texas House Resolution (2014) from former Texas House Representative Sylvester Turner, for helping women get back on their feet through the Texas Women's Society",
          ],
          memberOf: [
            {
              "@type": "OrganizationRole",
              roleName: "Honorary advisor",
              startDate: "2021",
              memberOf: {
                "@type": "Organization",
                name: "The Hartford's Insurance Network Inner Circle Community",
              },
            },
            {
              "@type": "OrganizationRole",
              roleName: "Advisory board member",
              startDate: "2015-01",
              memberOf: {
                "@type": "Organization",
                name: "Changing the Face of Houston",
              },
            },
          ],
          worksFor: {
            "@type": "Organization",
            name: "Her Empire Era",
            url: "https://herempireera.com",
          },
        }),
      },
    ],
  }),
});
