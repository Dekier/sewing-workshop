<script setup lang="ts">
const siteUrl = "https://pracownia-krawiecka.pl";
const pageUrl = `${siteUrl}/realizacje`;
const title = "Realizacje przed i po | Pracownia krawiecka Poznań Piątkowo";
const description =
  "Zobacz naprawę kurtki, przetarcia jeansów i skracanie spodni z oryginalnym wykończeniem. Zdjęcia przed i po z Pracowni Krawieckiej Magdaleny Dekier w Poznaniu na Piątkowie.";
const realizations = [
  {
    id: "kurtka-puchowa",
    category: "Kurtka puchowa · naprawa",
    title: "Rozdarcie przy kieszeni kurtki puchowej",
    problem: "Materiał rozdarł się przy kieszeni, wzdłuż zamka.",
    work: "Zszyłam rozdarcie i wszyłam zamek na miejsce.",
    result:
      "Kieszeń zapina się tak jak wcześniej, a naprawy z zewnątrz nie widać.",
    images: [
      {
        src: "/images/realizacje/kurtka-puchowa-przed.jpg",
        alt: "Rozdarcie materiału przy zamku kieszeni beżowej kurtki puchowej przed naprawą",
        label: "Przed",
        width: 760,
        height: 950,
      },
      {
        src: "/images/realizacje/kurtka-puchowa-po.jpg",
        alt: "Kieszeń kurtki puchowej po zszyciu rozdarcia i ponownym wszyciu zamka",
        label: "Po",
        width: 760,
        height: 950,
      },
    ],
  },
  {
    id: "jeansy",
    category: "Jeansy · naprawa",
    title: "Przetarcie w kroku jeansów",
    problem: "Materiał przetarł się i rozdarł przy szwie siedzenia, w kroku.",
    work: "Podłożyłam od spodu kawałek denimu, przeszyłam przetarte miejsce gęstym ściegiem nitką w kolorze materiału i wzmocniłam szew.",
    result:
      "Materiał w kroku znowu jest mocny, a z zewnątrz naprawy prawie nie widać.",
    images: [
      {
        src: "/images/realizacje/jeansy-przetarcie-przed.jpg",
        alt: "Przetarcie i rozdarcie jeansów w kroku przy szwie siedzenia przed naprawą",
        label: "Przed",
        width: 720,
        height: 900,
      },
      {
        src: "/images/realizacje/jeansy-przetarcie-po.jpg",
        alt: "Jeansy po wzmocnieniu przetarcia denimem i przeszyciu nitką w kolorze materiału",
        label: "Po",
        width: 720,
        height: 900,
      },
    ],
  },
  {
    id: "jeansy-skrocenie",
    category: "Jeansy · skracanie",
    title: "Skracanie jeansów",
    problem: "Nogawki miały nierówną długość, a spodnie wymagały skrócenia.",
    work: "Podczas przymiarki zaznaczyłam długość nogawek, a potem wymierzyłam spodnie na stole i wyrównałam nogawki. Przycięłam je do odpowiedniej długości i doszyłam oryginalne wykończenie grubymi nićmi do jeansu.",
    result:
      "Spodnie zachowały oryginalne wykończenie, a dzięki równym nogawkom wyglądają lepiej niż przed skróceniem.",
    images: [
      {
        src: "/images/realizacje/jeansy-skrocenie-przed.webp",
        alt: "Jeansy przed skróceniem z miarą i zaznaczoną długością nogawek na stole krawieckim",
        label: "Przed",
        width: 2304,
        height: 4096,
      },
      {
        src: "/images/realizacje/jeansy-skrocenie-po.webp",
        alt: "Jeansy po skróceniu i wyrównaniu nogawek z doszytym oryginalnym wykończeniem",
        label: "Po",
        width: 2304,
        height: 4096,
      },
    ],
  },
  {
    id: "spodnie-skrocenie",
    category: "Spodnie garniturowe · skracanie",
    title: "Skracanie spodni garniturowych",
    problem: "Spodnie w prążek były za długie.",
    work: "Zaznaczyłam szpilkami nową długość, odcięłam nadmiar materiału i podszyłam nogawki na nowo.",
    result:
      "Nogawki mają właściwą długość, a prążki przy dole układają się równo.",
    images: [
      {
        src: "/images/realizacje/spodnie-skrocenie-przed.webp",
        alt: "Granatowe spodnie garniturowe w prążek przed skróceniem, rozłożone na stole krawieckim",
        label: "Przed",
        width: 1500,
        height: 2000,
      },
      {
        src: "/images/realizacje/spodnie-skrocenie-po.webp",
        alt: "Granatowe spodnie garniturowe po skróceniu, z nową linią podszycia i odciętym kawałkiem nogawki",
        label: "Po",
        width: 1500,
        height: 2000,
      },
    ],
  },
  {
    id: "koszula-taliowanie",
    category: "Koszula · taliowanie",
    title: "Taliowanie koszuli",
    marks: false,
    problem:
      "Koszula była za szeroka w talii, a materiał na plecach tworzył zbędne fałdy.",
    work: "Podczas przymiarki wpięłam szpilki wzdłuż pleców i zaznaczyłam, ile materiału trzeba zabrać. Potem zwęziłam koszulę w talii, prowadząc szwy od linii pod ramionami aż do dołu.",
    result:
      "Koszula przylega do sylwetki w talii, a materiał na plecach leży gładko, bez zbędnych fałd.",
    images: [
      {
        src: "/images/realizacje/koszula-taliowanie-przed.webp",
        alt: "Bordowa sztruksowa koszula z tyłu z wpiętymi szpilkami, które zaznaczają miejsca do zwężenia w talii",
        label: "Przed",
        width: 450,
        height: 800,
      },
      {
        src: "/images/realizacje/koszula-taliowanie-po.webp",
        alt: "Bordowa sztruksowa koszula z tyłu po taliowaniu, z gładkimi plecami i dopasowaną talią",
        label: "Po",
        width: 450,
        height: 800,
      },
    ],
  },
  {
    id: "sweter-naprawa",
    category: "Sweter · naprawa",
    title: "Naprawa swetra",
    problem: "Przy dekolcie zaciągnęło się oczko.",
    work: "Przełożyłam zaciągnięte oczko, co wymagało dużej precyzji.",
    result: "Sweter jest uratowany.",
    note: false,
    images: [
      {
        src: "/images/realizacje/sweter-naprawa-przed.webp",
        alt: "Kremowy sweter w prążek z wyciągniętą nitką przy dekolcie przed naprawą",
        label: "Przed",
        width: 1080,
        height: 1440,
      },
      {
        src: "/images/realizacje/sweter-naprawa-po.webp",
        alt: "Kremowy sweter w prążek przy dekolcie po naprawie",
        label: "Po",
        width: 1080,
        height: 1440,
      },
    ],
  },
  {
    id: "sukienka-skrocenie",
    category: "Sukienka · skracanie",
    title: "Skracanie sukienki",
    problem: "Długa, wieczorowa sukienka wymagała skrócenia.",
    work: "Upięłam długość na klientce, a potem wyrównałam i przycięłam sukienkę na stole. Dół podszyłam overlockiem i stębnówką.",
    result: "Z sukienki wieczorowej powstała koktajlowa.",
    note: false,
    images: [
      {
        src: "/images/realizacje/sukienka-skrocenie-przed.webp",
        alt: "Granatowa sukienka maxi na manekinie ze szpilkami zaznaczającymi nową długość",
        label: "Przed",
        width: 1125,
        height: 2000,
      },
      {
        src: "/images/realizacje/sukienka-skrocenie-po.webp",
        alt: "Granatowa sukienka na manekinie po skróceniu do długości midi",
        label: "Po",
        width: 1125,
        height: 2000,
      },
    ],
  },
  {
    id: "marynarka-naprawa",
    category: "Marynarka · naprawa",
    title: "Naprawa rozprutego rękawa",
    problem: "Rękaw marynarki był rozpruty.",
    work: "Poprułam podszewkę od środka, zszyłam rękaw i ponownie zszyłam podszewkę.",
    result: "Marynarka jest naprawiona.",
    note: false,
    images: [
      {
        src: "/images/realizacje/marynarka-naprawa-przed.webp",
        alt: "Szara marynarka w jodełkę z dziurą na plecach przy rękawie przed naprawą",
        label: "Przed",
        width: 1125,
        height: 2000,
      },
      {
        src: "/images/realizacje/marynarka-naprawa-po.webp",
        alt: "Szara marynarka w jodełkę na plecach przy rękawie po naprawie",
        label: "Po",
        width: 1125,
        height: 2000,
      },
    ],
  },
  {
    id: "marynarka-skrocenie",
    category: "Marynarka · skracanie i zwężanie",
    title: "Skracanie i zwężanie rękawów marynarki",
    problem: "Rękawy marynarki były za długie i za szerokie.",
    work: "Zaznaczyłam długość na kliencie i upięłam szerokość. Wyprułam guziki i podszewkę, zwęziłam i skróciłam rękawy, a potem uformowałam rozporki. Na koniec ponownie przyszyłam podszewkę i guziki oraz odprasowałam marynarkę.",
    result: "Rękawy są skrócone z zachowaniem oryginalnego wykończenia.",
    note: false,
    images: [
      {
        src: "/images/realizacje/marynarka-skrocenie-przed.webp",
        alt: "Brązowa marynarka tweedowa w jodełkę na manekinie ze szpilkami zaznaczającymi nową długość rękawa",
        label: "Przed",
        width: 1500,
        height: 2000,
      },
      {
        src: "/images/realizacje/marynarka-skrocenie-po.webp",
        alt: "Brązowa marynarka tweedowa w jodełkę na manekinie po skróceniu rękawa",
        label: "Po",
        width: 1500,
        height: 2000,
      },
    ],
  },
  {
    id: "marynarka-zwezenie",
    category: "Marynarka · zwężanie",
    title: "Zwężenie marynarki wraz z ramionami",
    problem: "Marynarka była za szeroka w ramionach i na plecach.",
    work: "Upięłam marynarkę szpilkami na kliencie. Poprułam rękawy i tył pleców łącznie z podszewką, zwęziłam szwy na plecach i przycięłam za duże ramiona. Potem wszyłam rękawy, przyszyłam podszewkę i odprasowałam całość.",
    result:
      "Marynarka jest zwężona w ramionach i wytaliowana. Taką przeróbkę można zrobić maksymalnie o 2 rozmiary.",
    marks: false,
    images: [
      {
        src: "/images/realizacje/marynarka-zwezenie-przed.webp",
        alt: "Granatowa marynarka z tyłu na manekinie ze szpilkami zaznaczającymi zwężenie ramion i boków",
        label: "Przed",
        width: 900,
        height: 1200,
      },
      {
        src: "/images/realizacje/marynarka-zwezenie-po.webp",
        alt: "Granatowa marynarka z tyłu na manekinie po zwężeniu wraz z ramionami",
        label: "Po",
        width: 900,
        height: 1200,
      },
    ],
  },
  {
    id: "spodnie-zamek",
    category: "Spodnie · wymiana zamka",
    title: "Wymiana zamka w spodniach",
    problem: "Zamek w spodniach rozchodził się pod suwakiem.",
    work: "Wyprułam stary zamek i wszyłam mocniejszy.",
    result: "Spodnie mają nowy, mocniejszy zamek i znów się zapinają.",
    note: false,
    images: [
      {
        src: "/images/realizacje/spodnie-zamek-przed.webp",
        alt: "Czarne sztruksowe spodnie z rozchodzącym się zamkiem przed wymianą",
        label: "Przed",
        width: 1200,
        height: 1600,
      },
      {
        src: "/images/realizacje/spodnie-zamek-po.webp",
        alt: "Czarne sztruksowe spodnie z nowym, zapiętym zamkiem po wymianie",
        label: "Po",
        width: 1200,
        height: 1600,
      },
    ],
  },
  {
    id: "plaszcz-skrocenie",
    category: "Płaszcz · skracanie",
    title: "Skracanie rękawów płaszcza",
    problem: "Rękawy płaszcza były za długie.",
    work: "Podczas przymiarki zaznaczyłam na kliencie długość rękawa. Wyprułam podszewkę i guziki, wymierzyłam i skróciłam materiał, a patkę przesunęłam do góry. Potem zszyłam rękaw z podszewką, wymodelowałam go i przyszyłam guzik.",
    result:
      "Rękawy mają właściwą długość, a patka z guzikiem jest na swoim miejscu.",
    note: false,
    images: [
      {
        src: "/images/realizacje/plaszcz-skrocenie-przed.webp",
        alt: "Granatowy płaszcz na manekinie ze szpilkami zaznaczającymi nową długość rękawa",
        label: "Przed",
        width: 1200,
        height: 1600,
      },
      {
        src: "/images/realizacje/plaszcz-skrocenie-po.webp",
        alt: "Granatowy płaszcz na manekinie po skróceniu rękawów i przesunięciu patki z guzikiem",
        label: "Po",
        width: 1200,
        height: 1600,
      },
    ],
  },
];

useSeoMeta({
  title,
  description,
  ogTitle: title,
  ogDescription: description,
  ogType: "website",
  ogUrl: pageUrl,
  ogLocale: "pl_PL",
  ogImage: `${siteUrl}${realizations[0]!.images[1]!.src}`,
  ogImageAlt: realizations[0]!.images[1]!.alt,
  twitterCard: "summary_large_image",
  twitterTitle: title,
  twitterDescription: description,
  twitterImage: `${siteUrl}${realizations[0]!.images[1]!.src}`,
});

useHead({
  link: [{ rel: "canonical", href: pageUrl }],
  script: [
    {
      type: "application/ld+json",
      textContent: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "CollectionPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: title,
        description,
        inLanguage: "pl-PL",
        about: { "@id": `${siteUrl}/#localbusiness` },
        author: { "@type": "Person", name: "Magdalena Dekier" },
        mainEntity: {
          "@type": "ItemList",
          numberOfItems: realizations.length,
          itemListElement: realizations.map((realization, index) => ({
            "@type": "ListItem",
            position: index + 1,
            item: {
              "@type": "CreativeWork",
              "@id": `${pageUrl}#${realization.id}`,
              url: `${pageUrl}#${realization.id}`,
              name: realization.title,
              description:
                [realization.problem, realization.work, realization.result]
                  .filter(Boolean)
                  .join(" ") || realization.title,
              image: realization.images.map((photo) => ({
                "@type": "ImageObject",
                contentUrl: `${siteUrl}${photo.src}`,
                caption: photo.alt,
                width: photo.width,
                height: photo.height,
              })),
            },
          })),
        },
      }),
    },
  ],
});

const lightbox = ref<HTMLDialogElement | null>(null);
const selectedRealization = ref<(typeof realizations)[number] | null>(null);

useHead(() => ({
  htmlAttrs: {
    class: {
      "Realizations__scroll-locked": selectedRealization.value !== null,
    },
  },
}));

const openPhotos = async (realization: (typeof realizations)[number]) => {
  selectedRealization.value = realization;
  await nextTick();
  lightbox.value?.showModal();
};

const closePhotos = () => lightbox.value?.close();

const closeOnBackdrop = (event: MouseEvent) => {
  const dialog = lightbox.value;
  if (!dialog || event.target !== dialog) return;
  const bounds = dialog.getBoundingClientRect();
  if (
    event.clientX < bounds.left ||
    event.clientX > bounds.right ||
    event.clientY < bounds.top ||
    event.clientY > bounds.bottom
  )
    closePhotos();
};

onBeforeUnmount(closePhotos);
</script>

<template>
  <main id="top" class="Page__main-container">
    <TopNavbar />
    <section
      class="Realizations__page"
      aria-labelledby="realizations-page-title"
    >
      <div class="Realizations__page-inner">
        <header class="Realizations__page-header">
          <h1 id="realizations-page-title" class="Realizations__page-title">
            Realizacje
          </h1>
          <p class="Realizations__page-intro">
            Zdjęcia ubrań, które poprawiałam w mojej pracowni. Przy każdej
            realizacji opisuję, co dokładnie zrobiłam i jaki jest efekt.
          </p>
        </header>

        <article
          v-for="(realization, index) in realizations"
          :id="realization.id"
          :key="realization.id"
          class="Realizations__case"
          :aria-labelledby="`${realization.id}-title`"
        >
          <div
            class="Realizations__comparison"
            :class="`Realizations__comparison--${realization.id}`"
          >
            <figure
              v-for="photo in realization.images"
              :key="photo.src"
              class="Realizations__photo"
              :class="{ 'Realizations__photo--after': photo.label === 'Po' }"
            >
              <img
                class="Realizations__case-image"
                :src="photo.src"
                :alt="photo.alt"
                :width="photo.width"
                :height="photo.height"
                :loading="index === 0 ? 'eager' : 'lazy'"
                decoding="async"
              />
              <figcaption
                class="Realizations__photo-tag"
                :class="{
                  'Realizations__photo-tag--after': photo.label === 'Po',
                }"
              >
                {{ photo.label }}
              </figcaption>
              <span
                v-if="realization.marks !== false"
                class="Realizations__photo-mark"
                aria-hidden="true"
              />
              <span
                v-if="
                  photo.label === 'Po' &&
                  realization.marks !== false &&
                  realization.note !== false
                "
                class="Realizations__photo-note"
                aria-hidden="true"
                >{{
                  realization.id === "jeansy-skrocenie"
                    ? "Skrócone, równe nogawki"
                    : realization.id === "spodnie-skrocenie"
                      ? "Nowa długość nogawek"
                      : realization.id === "jeansy"
                        ? "Tu było przetarcie"
                        : "Tu było rozdarcie"
                }}</span
              >
            </figure>
          </div>

          <div class="Realizations__case-content">
            <p class="Realizations__case-category">
              {{ realization.category }}
            </p>
            <h2
              :id="`${realization.id}-title`"
              class="Realizations__case-title"
            >
              {{ realization.title }}
            </h2>
            <dl v-if="realization.problem" class="Realizations__details">
              <div class="Realizations__detail-row">
                <dt class="Realizations__detail-label">Problem</dt>
                <dd class="Realizations__detail-text">
                  {{ realization.problem }}
                </dd>
              </div>
              <div class="Realizations__detail-row">
                <dt class="Realizations__detail-label">Co zrobiłam</dt>
                <dd class="Realizations__detail-text">
                  {{ realization.work }}
                </dd>
              </div>
              <div class="Realizations__detail-row">
                <dt class="Realizations__detail-label">Efekt</dt>
                <dd class="Realizations__detail-text">
                  {{ realization.result }}
                </dd>
              </div>
            </dl>
            <button
              class="Realizations__zoom"
              type="button"
              :aria-label="`Powiększ zdjęcia: ${realization.title}`"
              @click="openPhotos(realization)"
            >
              <svg
                class="Realizations__zoom-icon"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <circle cx="10" cy="10" r="6" />
                <path d="m15 15 5 5M7 10h6M10 7v6" />
              </svg>
              Powiększ zdjęcia
            </button>
          </div>
        </article>
      </div>
    </section>

    <LazyContact />
    <OpeningStatus />

    <dialog
      ref="lightbox"
      class="Realizations__lightbox"
      aria-labelledby="realizations-lightbox-title"
      @click="closeOnBackdrop"
      @close="selectedRealization = null"
    >
      <template v-if="selectedRealization">
        <div class="Realizations__lightbox-header">
          <h2
            id="realizations-lightbox-title"
            class="Realizations__lightbox-title"
          >
            {{ selectedRealization.title }}
          </h2>
          <button
            class="Realizations__lightbox-close"
            type="button"
            aria-label="Zamknij galerię"
            autofocus
            @click="closePhotos"
          >
            <svg
              class="Realizations__lightbox-close-icon"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path d="m6 6 12 12M6 18 18 6" />
            </svg>
          </button>
        </div>
        <div class="Realizations__lightbox-photos">
          <figure
            v-for="photo in selectedRealization.images"
            :key="photo.src"
            class="Realizations__lightbox-photo"
          >
            <figcaption class="Realizations__lightbox-caption">
              {{ photo.label }}
            </figcaption>
            <img
              class="Realizations__lightbox-image"
              :src="photo.src"
              :alt="photo.alt"
              :width="photo.width"
              :height="photo.height"
            />
          </figure>
        </div>
      </template>
    </dialog>
  </main>
</template>

<style src="./index.scss" lang="scss"></style>
<style src="./realizacje.scss" lang="scss"></style>
