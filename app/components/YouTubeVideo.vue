<template>
  <!-- A YouTube video behind the same one-button player as the videos kept on
       this site: our own opening picture and one button, press anywhere to
       play or pause. Nothing is fetched from YouTube's player until the first
       press. YouTube's own timeline and buttons are switched off; its title
       and logo still show briefly as a video starts, which YouTube requires. -->
  <div
    class="site-video relative aspect-video w-full cursor-pointer select-none overflow-hidden rounded-xl bg-[#0d1f17]"
    :class="{ 'is-playing': playing, 'is-waiting': waiting, 'is-direct': direct }"
    @click="toggle"
  >
    <iframe
      v-if="started"
      ref="frame"
      :src="source"
      :title="title"
      class="absolute inset-0 h-full w-full"
      allow="autoplay; encrypted-media; picture-in-picture"
      referrerpolicy="strict-origin-when-cross-origin"
      @load="listen"
    ></iframe>
    <!-- The opening picture. While the video plays it is see-through but still
         takes the press, so a press anywhere pauses. -->
    <img
      :src="picture"
      alt=""
      class="youtube-video-cover absolute inset-0 h-full w-full object-cover"
      draggable="false"
      @load="checkPicture"
    />
    <button
      type="button"
      class="site-video-button"
      :aria-label="playing ? pauseLabel : playLabel"
    >
      <svg v-if="playing" viewBox="0 0 24 24" aria-hidden="true">
        <path
          fill="currentColor"
          d="M6.5 4.5h3.2a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1H6.5a1 1 0 0 1-1-1v-13a1 1 0 0 1 1-1zm7.8 0h3.2a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-3.2a1 1 0 0 1-1-1v-13a1 1 0 0 1 1-1z"
        />
      </svg>
      <svg v-else viewBox="0 0 24 24" aria-hidden="true">
        <path
          fill="currentColor"
          d="M8 5.2v13.6a1 1 0 0 0 1.5.9l11-6.8a1 1 0 0 0 0-1.8l-11-6.8A1 1 0 0 0 8 5.2z"
        />
      </svg>
    </button>
  </div>
</template>

<script setup>
const props = defineProps({
  // The video's id on YouTube.
  id: { type: String, required: true },
  title: { type: String, default: "" },
  playLabel: { type: String, default: "Play video" },
  pauseLabel: { type: String, default: "Pause video" },
});

const PLAYER = "https://www.youtube-nocookie.com";
// How long to wait for a press to turn into playback before stepping aside.
const PATIENCE = 2600;

const frame = ref(null);
const started = ref(false); // the player has been asked for
const playing = ref(false);
const waiting = ref(false);
// Some phones only start a video from a press inside the player itself. When
// our press does not start it, the cover steps aside so the next press does.
const direct = ref(false);
const smallPicture = ref(false);

const origin = useRequestURL().origin;
const source = computed(() => {
  const settings = new URLSearchParams({
    autoplay: "1",
    controls: "0",
    rel: "0",
    playsinline: "1",
    enablejsapi: "1",
    iv_load_policy: "3",
    fs: "0",
    disablekb: "1",
    origin,
  });
  return `${PLAYER}/embed/${props.id}?${settings}`;
});
// The full-size opening picture; not every video has one.
const picture = computed(
  () => `https://i.ytimg.com/vi/${props.id}/${smallPicture.value ? "hqdefault" : "maxresdefault"}.jpg`,
);
function checkPicture(event) {
  if (!smallPicture.value && event.target.naturalWidth < 640) smallPicture.value = true;
}

let heard = false;
let knocking = null;
let patience = null;

function send(message) {
  try {
    frame.value?.contentWindow?.postMessage(JSON.stringify(message), PLAYER);
  } catch {
    // The player is not ready to receive messages yet.
  }
}
const ask = (func, args = []) => send({ event: "command", func, args, id: 1, channel: "widget" });

// Tell the player the page is listening, until it answers.
function listen() {
  heard = false;
  let tries = 0;
  window.clearInterval(knocking);
  knocking = window.setInterval(() => {
    tries += 1;
    if (heard || tries > 40) {
      window.clearInterval(knocking);
      return;
    }
    send({ event: "listening", id: 1, channel: "widget" });
    ask("addEventListener", ["onStateChange"]);
  }, 400);
}

function expectPlayback() {
  waiting.value = true;
  window.clearTimeout(patience);
  patience = window.setTimeout(() => {
    if (playing.value) return;
    waiting.value = false;
    direct.value = true;
  }, PATIENCE);
}

function onMessage(event) {
  if (event.origin !== PLAYER || event.source !== frame.value?.contentWindow) return;
  let data;
  try {
    data = typeof event.data === "string" ? JSON.parse(event.data) : event.data;
  } catch {
    return;
  }
  if (!data || typeof data !== "object") return;
  heard = true;
  const state =
    data.event === "onStateChange"
      ? data.info
      : data.event === "infoDelivery"
        ? data.info?.playerState
        : undefined;
  if (state === 1) {
    // Playing.
    window.clearTimeout(patience);
    playing.value = true;
    waiting.value = false;
    direct.value = false;
    captionsOff();
  } else if (state === 3) {
    // Fetching the next part: captions load as playback starts.
    captionsOff();
  } else if (state === 2) {
    playing.value = false;
    waiting.value = false;
  } else if (state === 0) {
    // At the end, back to the opening picture, ready to play again.
    reset();
  }
}

// YouTube has no setting for "captions off" and switches them on by itself for
// some viewers, so the page asks the player to unload them as a video starts.
function captionsOff() {
  ask("unloadModule", ["captions"]);
  ask("setOption", ["captions", "track", {}]);
}

function toggle() {
  if (direct.value) return; // the press belongs to the player itself
  if (!started.value) {
    started.value = true; // the player starts by itself once it has loaded
    expectPlayback();
  } else if (playing.value) {
    ask("pauseVideo");
  } else {
    ask("playVideo");
    expectPlayback();
  }
}

function reset() {
  window.clearTimeout(patience);
  window.clearInterval(knocking);
  playing.value = false;
  waiting.value = false;
  direct.value = false;
  started.value = false;
}

onMounted(() => window.addEventListener("message", onMessage));
onBeforeUnmount(() => {
  window.removeEventListener("message", onMessage);
  window.clearTimeout(patience);
  window.clearInterval(knocking);
});
watch(() => props.id, reset);
</script>

<style scoped>
/* A smaller button than on the short how-to videos: this one sits over a film's opening picture. */
.site-video-button {
  width: 60px;
  height: 60px;
}
.site-video-button svg {
  width: 24px;
  height: 24px;
}
@media (max-width: 560px) {
  .site-video-button {
    width: 52px;
    height: 52px;
  }
  .site-video-button svg {
    width: 21px;
    height: 21px;
  }
}
.youtube-video-cover {
  transition: opacity 0.3s ease;
}
.is-playing .youtube-video-cover {
  opacity: 0;
}
/* Stepping aside: the press goes to YouTube's own player. */
.is-direct .youtube-video-cover,
.is-direct .site-video-button {
  opacity: 0;
  pointer-events: none;
}
.is-direct {
  cursor: default;
}
</style>
