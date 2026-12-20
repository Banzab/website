<template>
  <div v-if="article" class="pt-14 md:pt-16">
    <!-- Back -->
    <div class="max-w-3xl mx-auto px-6 md:px-8 mb-8">
      <NuxtLink
        :to="$lp('/newsroom')"
        class="inline-flex items-center gap-2 text-sm text-gray-400 font-light hover:text-gray-900 transition-colors"
      >
        <svg
          class="w-4 h-4 rtl:rotate-180"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="1.5"
            d="M7 17l-4-4m0 0l4-4m-4 4h18"
          />
        </svg>
        <span>{{ words.title ?? "Newsroom" }}</span>
      </NuxtLink>
    </div>

    <!-- Article Header - Centered -->
    <div class="max-w-3xl mx-auto px-6 md:px-8 text-center mb-12 md:mb-16">
      <div class="flex items-center justify-center gap-3 mb-6">
        <time
          :datetime="article.date"
          class="text-[11px] uppercase tracking-[0.12em] text-gray-400 font-medium"
        >
          {{ formatNewsDate(article.date, words.months) }}
        </time>
        <span
          v-if="article.category"
          class="w-1 h-1 rounded-full bg-gray-300"
        ></span>
        <span
          v-if="article.category"
          class="text-[11px] uppercase tracking-[0.12em] text-gray-400 font-medium"
        >
          {{ words.categories?.[article.category] ?? article.category }}
        </span>
      </div>

      <h1
        class="text-3xl md:text-4xl lg:text-5xl font-light text-gray-900 tracking-tight leading-tight mb-6"
      >
        {{ post.title }}
      </h1>

      <p
        v-if="post.description"
        class="text-base md:text-lg text-gray-500 font-light leading-relaxed max-w-xl mx-auto mb-6"
      >
        {{ post.description }}
      </p>

      <p v-if="article.author" class="text-xs text-gray-400 font-light">
        {{ words.authors?.[article.author] ?? `By ${article.author}` }}
      </p>

      <ShareButtons
        class="mt-7"
        :url="shareUrl"
        :title="plainText(post.title)"
        :labels="shareLabels"
        centered
      />
    </div>

    <!-- Divider -->
    <div class="max-w-3xl mx-auto px-6 md:px-8">
      <div class="w-full h-px bg-gray-200 mb-12 md:mb-14"></div>
    </div>

    <!-- Article Body -->
    <div class="max-w-2xl mx-auto px-6 md:px-8 mb-20 md:mb-28">
      <div class="article-content">
        <template v-for="block in post.content" :key="block._key">
          <!-- Headings -->
          <h2 v-if="block._type === 'block' && block.style === 'h2'">
            {{ extractText(block) }}
          </h2>
          <h3 v-else-if="block._type === 'block' && block.style === 'h3'">
            {{ extractText(block) }}
          </h3>
          <!-- Blockquote -->
          <blockquote
            v-else-if="block._type === 'block' && block.style === 'blockquote'"
          >
            {{ extractText(block) }}
          </blockquote>
          <!-- Image -->
          <figure
            v-else-if="block._type === 'image' && block.asset"
            class="my-8"
          >
            <img
              :src="urlFor(block).width(800).auto('format').url()"
              :alt="block.alt || ''"
              class="w-full rounded-xl"
            />
            <figcaption
              v-if="block.caption"
              class="text-xs text-gray-400 font-light mt-3 text-center"
            >
              {{ block.caption }}
            </figcaption>
          </figure>
          <!-- YouTube video: a paragraph that is only a YouTube link plays in the page -->
          <figure v-else-if="youtubeId(block)" class="my-10">
            <div class="aspect-video w-full overflow-hidden rounded-xl bg-gray-100">
              <iframe
                :src="youtubeEmbedUrl(youtubeId(block))"
                :title="extractText(block)"
                class="w-full h-full"
                data-youtube-player
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerpolicy="strict-origin-when-cross-origin"
                allowfullscreen
              ></iframe>
            </div>
            <figcaption class="text-xs text-gray-400 font-light mt-3 text-center">
              <a
                :href="`https://www.youtube.com/watch?v=${youtubeId(block)}`"
                target="_blank"
                rel="noopener"
              >
                {{ extractText(block) }}
              </a>
            </figcaption>
          </figure>
          <!-- A video kept on this site: a paragraph that is only a link to its file plays in the page -->
          <figure v-else-if="siteVideo(block)" class="my-10">
            <SiteVideo
              :video="siteVideo(block)"
              :title="extractText(block)"
              :play-label="words.play ?? 'Play video'"
              :pause-label="words.pause ?? 'Pause video'"
            />
            <figcaption class="text-xs text-gray-400 font-light mt-3 text-center">
              {{ extractText(block) }}
            </figcaption>
          </figure>
          <!-- Normal paragraph -->
          <p
            v-else-if="block._type === 'block'"
            v-html="renderBlock(block)"
          ></p>
        </template>
      </div>

      <!-- Share, again at the end of the post -->
      <div class="mt-12 border-t border-gray-200 pt-8">
        <ShareButtons
          :url="shareUrl"
          :title="plainText(post.title)"
          :labels="shareLabels"
        />
      </div>
    </div>

    <!-- Related Articles -->
    <div
      v-if="relatedArticles && relatedArticles.length > 0"
      class="max-w-4xl mx-auto px-6 md:px-8 mb-16 md:mb-20"
    >
      <div class="border-t border-gray-200 pt-12 md:pt-14">
        <p
          class="text-xs uppercase tracking-[0.15em] text-gray-400 font-medium text-center mb-10"
        >
          {{ words.more ?? "More from the newsroom" }}
        </p>
        <div
          class="grid grid-cols-1 gap-8"
          :class="relatedArticles.length > 1 ? 'md:grid-cols-2' : 'max-w-xl mx-auto'"
        >
          <NewsCard
            v-for="related in relatedArticles"
            :key="related._id"
            :article="related"
          />
        </div>
      </div>
    </div>
  </div>

  <!-- 404 -->
  <div v-else-if="article === null" class="pt-14 md:pt-16">
    <div class="max-w-3xl mx-auto px-6 md:px-8 py-20 text-center">
      <h1
        class="text-3xl md:text-4xl font-light text-gray-900 tracking-tight mb-5"
      >
        Article not found
      </h1>
      <p class="text-base text-gray-500 font-light mb-8">
        The article you're looking for doesn't exist or has been moved.
      </p>
      <NuxtLink
        :to="$lp('/newsroom')"
        class="inline-block bg-gray-900 text-white px-8 py-3.5 text-sm font-medium hover:bg-gray-800 transition-colors rounded-full"
      >
        Browse Newsroom
      </NuxtLink>
    </div>
  </div>
</template>

<script setup>
import { useSanityQuery } from "~/composables/useSanity";
import {
  NEWS_CARD_FIELDS,
  youtubeIdFromUrl,
  siteVideoFromUrl,
  newsCover,
  formatNewsDate,
  localizeArticle,
  plainText,
} from "~/utils/news";
import { isNewsPostInAllLanguages } from "~/utils/locales";
import { SITE_URL, ORGANIZATION_ID, pageHead, missingPageHead, jsonLd, breadcrumbLd } from "~/utils/seo";
import { urlFor } from "~/utils/sanity";

const route = useRoute();
const slug = Array.isArray(route.params.slug)
  ? route.params.slug.join("/")
  : route.params.slug;

const { data: article, error: loadError } = await useSanityQuery(
  `newsroom-${slug}`,
  `*[_type == "newsroomArticle" && slug.current == $slug][0] {
    _id,
    title,
    slug,
    description,
    date,
    category,
    author,
    content,
    "coverImage": content[_type == "image"][0]{ _key, asset, crop, hotspot, alt },
    "links": content[_type == "block"].markDefs[_type == "link"].href
  }`,
  { slug },
);

const { data: relatedArticles } = await useSanityQuery(
  `newsroom-related-${slug}`,
  `*[_type == "newsroomArticle" && slug.current != $slug] | order(date desc) [0...2] { ${NEWS_CARD_FIELDS} }`,
  { slug },
);

// The post in the page's language. A post with no Kurdish or Arabic version
// yet is shown in English, under the note the layout adds.
const { locale, text, lp, localizedHead } = useLocale();
const words = text("newsroom");
const post = computed(() => localizeArticle(article.value, locale.value.code));

// The post's own address in the page's language, for the share buttons.
const shareUrl = computed(() => {
  const path = `/newsroom/${slug}`;
  return SITE_URL + (isNewsPostInAllLanguages(slug) ? lp(path) : path);
});
const shareLabels = computed(() => ({
  share: words.value.share ?? "Share",
  shareOn: words.value.shareOn ?? "Share on",
  copy: words.value.copyLink ?? "Copy link",
  copied: words.value.copied ?? "Link copied",
  more: words.value.shareMore ?? "More ways to share",
}));

function extractText(block) {
  if (!block.children) return "";
  return block.children.map((child) => child.text).join("");
}

// The YouTube player is embedded directly, so one press plays the video.
// enablejsapi lets the page ask the player to switch captions off (below).
const YOUTUBE_ORIGIN = "https://www.youtube-nocookie.com";
const siteOrigin = useRequestURL().origin;

function youtubeEmbedUrl(id) {
  const params = new URLSearchParams({
    rel: "0",
    playsinline: "1",
    enablejsapi: "1",
    origin: siteOrigin,
  });
  return `${YOUTUBE_ORIGIN}/embed/${id}?${params}`;
}

// YouTube has no embed setting for "captions off", and switches them on by
// itself for some viewers. So the page listens to the player and, whenever a
// video starts, asks it to unload captions. Viewers can still turn them on
// with the CC button. If YouTube ignores the request, nothing else changes.
let youtubeHandshake = null;

function postToPlayer(frame, message) {
  try {
    frame.contentWindow?.postMessage(JSON.stringify(message), YOUTUBE_ORIGIN);
  } catch {
    // The player is not ready to receive messages yet.
  }
}

function captionsOff(frame) {
  const command = (func, args) =>
    postToPlayer(frame, { event: "command", func, args, id: 1, channel: "widget" });
  command("unloadModule", ["captions"]);
  command("setOption", ["captions", "track", {}]);
}

function onYoutubeMessage(event) {
  if (event.origin !== YOUTUBE_ORIGIN) return;
  const frame = [...document.querySelectorAll("iframe[data-youtube-player]")].find(
    (el) => el.contentWindow === event.source,
  );
  if (!frame) return;
  let data;
  try {
    data = typeof event.data === "string" ? JSON.parse(event.data) : event.data;
  } catch {
    return;
  }
  if (!data || typeof data !== "object") return;
  frame.dataset.youtubeReady = "1";
  const state =
    data.event === "onStateChange"
      ? data.info
      : data.event === "infoDelivery"
        ? data.info?.playerState
        : undefined;
  // 1 = playing, 3 = buffering: captions load as playback starts.
  if (state === 1 || state === 3) captionsOff(frame);
}

onMounted(() => {
  window.addEventListener("message", onYoutubeMessage);
  // Tell each player the page is listening, until it answers (about 20s at most).
  let tries = 0;
  youtubeHandshake = window.setInterval(() => {
    const waiting = [
      ...document.querySelectorAll("iframe[data-youtube-player]"),
    ].filter((frame) => !frame.dataset.youtubeReady);
    tries += 1;
    if (!waiting.length || tries > 40) {
      window.clearInterval(youtubeHandshake);
      youtubeHandshake = null;
      return;
    }
    waiting.forEach((frame) =>
      postToPlayer(frame, { event: "listening", id: 1, channel: "widget" }),
    );
  }, 500);
});

onBeforeUnmount(() => {
  window.removeEventListener("message", onYoutubeMessage);
  if (youtubeHandshake) window.clearInterval(youtubeHandshake);
});

// Returns the YouTube video id when a paragraph is nothing but a link to a
// YouTube video, so the article can show a player instead of a text link.
function youtubeId(block) {
  return youtubeIdFromUrl(onlyLink(block));
}

// The same for a video kept on this site: returns its files, or null.
function siteVideo(block) {
  return siteVideoFromUrl(onlyLink(block));
}

// The address a paragraph links to when the whole paragraph is that one link.
function onlyLink(block) {
  if (block._type !== "block" || !block.children) return null;
  if (block.style && block.style !== "normal") return null;
  if (block.listItem) return null;
  const spans = block.children.filter((child) => (child.text || "").trim());
  if (!spans.length) return null;
  const link = (block.markDefs || []).find(
    (def) =>
      def._type === "link" &&
      spans.every((child) => child.marks && child.marks.includes(def._key)),
  );
  return link ? link.href : null;
}

function renderBlock(block) {
  if (!block.children) return "";
  return block.children
    .map((child) => {
      let text = child.text || "";
      // Escape HTML
      text = text
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;");
      if (child.marks && child.marks.includes("strong")) {
        text = `<strong>${text}</strong>`;
      }
      if (child.marks && child.marks.includes("em")) {
        text = `<em>${text}</em>`;
      }
      // Handle link annotations
      if (child.marks) {
        child.marks.forEach((mark) => {
          const markDef = block.markDefs?.find((m) => m._key === mark);
          if (markDef && markDef._type === "link") {
            text = `<a href="${markDef.href}" target="_blank" rel="noopener">${text}</a>`;
          }
        });
      }
      return text;
    })
    .join("");
}

// Search and sharing tags, and the article described as a news article.
usePageStatus({ missing: !article.value, failed: Boolean(loadError.value) });

useHead(() => {
  if (!article.value) return missingPageHead();
  const path = `/newsroom/${slug}`;
  const cover = newsCover(article.value);
  const image =
    cover.kind === "image"
      ? urlFor(cover.image).width(1200).height(630).fit("crop").url()
      : cover.kind === "video"
        ? cover.shareSrc
        : undefined;
  const title = plainText(post.value.title);
  const description = plainText(post.value.description);
  // A video kept on this site is described to search engines with the post.
  const ownVideo = (article.value.links || []).map(siteVideoFromUrl).find(Boolean);
  const tags = {
    title: `${title} | Banzab Co. Newsroom`,
    description,
    path,
    type: "article",
    ...(image ? { image } : {}),
  };
  // A post published in all three languages names its other versions and has
  // its own address in each. Any other post has one address: the English one.
  const inAllLanguages = isNewsPostInAllLanguages(slug);
  const pagePath = inAllLanguages ? lp(path) : path;
  return {
    ...(inAllLanguages ? localizedHead(tags) : pageHead(tags)),
    script: [
      jsonLd({
        "@type": "NewsArticle",
        headline: title,
        description,
        datePublished: article.value.date,
        inLanguage: inAllLanguages ? locale.value.hreflang : "en",
        mainEntityOfPage: `${SITE_URL}${pagePath}`,
        ...(image ? { image: [image] } : {}),
        ...(ownVideo
          ? {
              video: {
                "@type": "VideoObject",
                name: title,
                description,
                thumbnailUrl: [SITE_URL + ownVideo.cover],
                uploadDate: article.value.date,
                contentUrl: SITE_URL + ownVideo.hd,
              },
            }
          : {}),
        author: { "@type": "Organization", name: "Banzab Co.", url: `${SITE_URL}/` },
        publisher: { "@type": "Organization", "@id": ORGANIZATION_ID, name: "Banzab Co." },
      }),
      breadcrumbLd([
        { name: "Banzab Co.", path: lp("/") },
        { name: "Newsroom", path: lp("/newsroom") },
        { name: title, path: pagePath },
      ]),
    ],
  };
});
</script>

<style>
.article-content h2 {
  font-size: 1.5rem;
  font-weight: 300;
  color: #111827;
  letter-spacing: -0.025em;
  margin-top: 2.5rem;
  margin-bottom: 1rem;
}

.article-content h3 {
  font-size: 1.25rem;
  font-weight: 300;
  color: #111827;
  letter-spacing: -0.025em;
  margin-top: 2rem;
  margin-bottom: 0.75rem;
}

.article-content p {
  font-size: 1.05rem;
  font-weight: 300;
  color: #6b7280;
  line-height: 1.85;
  margin-bottom: 1.25rem;
}

.article-content strong {
  font-weight: 500;
  color: #111827;
}

.article-content em {
  font-style: italic;
}

.article-content blockquote {
  border-inline-start: 2px solid #e5e7eb;
  padding-inline-start: 1.5rem;
  margin: 2rem 0;
  font-style: italic;
  color: #9ca3af;
  font-size: 1.05rem;
  line-height: 1.85;
}

.article-content a {
  color: #111827;
  text-decoration: underline;
  text-underline-offset: 2px;
}

.article-content a:hover {
  color: #6b7280;
}
</style>
