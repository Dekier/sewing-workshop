<script setup lang="ts">
import { schemaHours, schemaLeave } from "#shared/business-hours";
const { data: businessHours } = await useBusinessHours();
useSeoMeta({
  title: "Pracownia krawiecka Magdaleny Dekier | Poznań Piątkowo",
  ogTitle: "Pracownia krawiecka Magdaleny Dekier | Poznań Piątkowo",
  description:
    "Pracownia krawiecka w Poznaniu (Piątkowo). Przeróbki sukien, garniturów i naprawa odzieży. Tradycja od 1993 r. Zapraszamy na ul. Jaroczyńskiego 41!",
  ogDescription:
    "Pracownia krawiecka w Poznaniu (Piątkowo). Przeróbki sukien, garniturów i naprawa odzieży. Tradycja od 1993 r. Zapraszamy na ul. Jaroczyńskiego 41!",
  ogType: "website",
  ogUrl: "https://pracownia-krawiecka.pl/",
  ogLocale: "pl_PL",
  ogImage: "https://pracownia-krawiecka.pl/images/intro-detail-blue-big.webp",
  ogImageAlt: "Ręczne dopasowywanie niebieskiej sukni w pracowni krawieckiej",
  twitterCard: "summary_large_image",
});

useHead(() => ({
  htmlAttrs: {
    lang: "pl",
  },
  link: [{ rel: "canonical", href: "https://pracownia-krawiecka.pl/" }],
  script: [
    {
      type: "application/ld+json",
      textContent: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "LocalBusiness",
        name: "PRACOWNIA KRAWIECKA Magdaleny Dekier Poznań",
        image: "https://pracownia-krawiecka.pl/images/intro-detail-blue-big.webp",
        "@id": "https://pracownia-krawiecka.pl/#localbusiness",
        url: "https://pracownia-krawiecka.pl/",
        telephone: "+48691860192",
        email: "magdalenadekier@op.pl",
        foundingDate: "1993",
        geo: { "@type": "GeoCoordinates", latitude: 52.45354, longitude: 16.90556 },
        hasMap: "https://maps.app.goo.gl/8QKAHnphABoH6E5r6",
        priceRange: "$$",
        address: {
          "@type": "PostalAddress",
          streetAddress: "ul. Jaroczyńskiego 41",
          addressLocality: "Poznań",
          postalCode: "60-692",
          addressCountry: "PL",
        },
        openingHoursSpecification: schemaHours(businessHours.value?.schedule),
        specialOpeningHoursSpecification: schemaLeave(
          businessHours.value?.schedule,
        ),
      }),
    },
  ],
}));
</script>

<template>
  <main class="Page__main-container">
    <TopNavbar />
    <Intro />
    <LazyOffer />
    <LazyRealizationShowcase />
    <AboutCompany />
    <LazyReviews />
    <LazyRecommended />
    <LazyContact />
    <OpeningStatus />
  </main>
</template>

<style src="./index.scss" lang="scss"></style>
