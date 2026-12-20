<template>
  <!-- A video kept on this site, with one button: press anywhere to play or
       pause. No timeline, no settings, nothing from another service. -->
  <div
    class="site-video relative aspect-video w-full cursor-pointer select-none overflow-hidden rounded-xl bg-[#0d1f17]"
    :class="{ 'is-playing': playing, 'is-waiting': waiting }"
    @click="toggle"
  >
    <video
      ref="player"
      class="block h-full w-full object-cover"
      :poster="video.poster"
      :aria-label="title"
      playsinline
      preload="none"
      disablepictureinpicture
      disableremoteplayback
      @play="sync"
      @playing="onPlaying"
      @pause="onPause"
      @emptied="sync"
      @waiting="waiting = true"
      @canplay="waiting = false"
      @error="waiting = false"
      @ended="reset"
      @contextmenu.prevent
    ></video>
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
  // { hd, light, poster }: the Full HD file, the lighter file and the opening picture.
  video: { type: Object, required: true },
  title: { type: String, default: "" },
  playLabel: { type: String, default: "Play video" },
  pauseLabel: { type: String, default: "Pause video" },
});

const player = ref(null);
const playing = ref(false);
const waiting = ref(false);

function sync() {
  const element = player.value;
  playing.value = Boolean(element && !element.paused && !element.ended);
}
function onPlaying() {
  waiting.value = false;
  sync();
}
function onPause() {
  waiting.value = false;
  sync();
}

function toggle() {
  const element = player.value;
  if (!element) return;
  // Nothing is downloaded until the first press. Small screens and phones
  // that ask to save data get the lighter file.
  if (!element.getAttribute("src")) {
    const sharp = element.clientWidth * (window.devicePixelRatio || 1) > 1300;
    const saving = navigator.connection?.saveData;
    element.src = sharp && !saving ? props.video.hd : props.video.light;
  }
  if (element.paused || element.ended) {
    if (element.readyState < 3) waiting.value = true;
    element.play()?.catch(() => {
      waiting.value = false;
    });
  } else {
    element.pause();
  }
}

// At the end, back to the opening picture, ready to play again.
function reset() {
  const element = player.value;
  if (!element) return;
  element.removeAttribute("src");
  element.load();
}
</script>

<style>
.site-video {
  -webkit-tap-highlight-color: transparent;
}
.site-video-button {
  position: absolute;
  inset: 0;
  margin: auto;
  width: 84px;
  height: 84px;
  display: grid;
  place-items: center;
  border-radius: 9999px;
  background: #f9f1de;
  color: #173f36;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.4);
  cursor: pointer;
  transition: opacity 0.2s, transform 0.2s;
}
.site-video-button svg {
  width: 34px;
  height: 34px;
}
.site-video-button:hover {
  transform: scale(1.06);
}
.site-video-button:focus-visible {
  outline: 3px solid #f2b632;
  outline-offset: 4px;
}
.site-video.is-playing .site-video-button {
  opacity: 0;
}
.site-video.is-playing .site-video-button:focus-visible {
  opacity: 1;
}
@media (hover: hover) {
  .site-video.is-playing:hover .site-video-button {
    opacity: 0.9;
  }
}
.site-video.is-waiting .site-video-button {
  opacity: 0;
}
.site-video.is-waiting::after {
  content: "";
  position: absolute;
  inset: 0;
  margin: auto;
  width: 54px;
  height: 54px;
  border-radius: 9999px;
  border: 5px solid rgba(249, 241, 222, 0.35);
  border-top-color: #f9f1de;
  animation: site-video-spin 0.9s linear infinite;
  pointer-events: none;
}
@keyframes site-video-spin {
  to {
    transform: rotate(360deg);
  }
}
@media (max-width: 560px) {
  .site-video-button {
    width: 68px;
    height: 68px;
  }
  .site-video-button svg {
    width: 28px;
    height: 28px;
  }
}
</style>
