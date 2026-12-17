<template>
  <nav
    :class="[
      'absolute top-0 left-0 right-0 z-50',
      isHomePage ? 'bg-transparent' : 'bg-white border-b border-gray-100',
    ]"
  >
    <div :class="containerClass">
      <div
        class="grid grid-cols-[1fr_auto] md:grid-cols-[1fr_auto_1fr] items-center h-16 md:h-[72px]"
      >
        <!-- Logo -->
        <div class="justify-self-start">
          <NuxtLink to="/" class="block" aria-label="Banzab home">
            <img
              v-if="logoUrl"
              :src="logoUrl"
              alt="Banzab"
              class="h-7 md:h-8 w-auto"
            />
            <span
              v-else
              class="text-xl font-medium tracking-tight text-gray-900"
            >
              Banzab
            </span>
          </NuxtLink>
        </div>

        <!-- Desktop navigation, in the middle column so it is centred without overlapping -->
        <div class="hidden md:flex items-center gap-8 lg:gap-10">
          <NuxtLink
            v-for="item in navigation"
            :key="item.name"
            :to="item.href"
            class="text-sm font-medium text-gray-500 hover:text-gray-900 transition-colors duration-200"
            active-class="!text-gray-900"
          >
            {{ item.name }}
          </NuxtLink>
        </div>

        <!-- Get in touch Button - Desktop -->
        <div class="hidden md:block justify-self-end">
          <NuxtLink
            to="/contact"
            class="inline-flex items-center h-10 bg-brand-amber text-gray-900 px-5 text-sm font-medium hover:brightness-95 transition rounded-full"
          >
            Get in touch
          </NuxtLink>
        </div>

        <!-- Phone menu button -->
        <div class="md:hidden justify-self-end">
          <button
            type="button"
            class="focus:outline-none w-11 h-11 -mr-2.5 flex items-center justify-center text-gray-900"
            aria-label="Open menu"
            aria-controls="phone-menu"
            :aria-expanded="mobileMenuOpen"
            @click="mobileMenuOpen = true"
          >
            <span class="w-6 h-6 flex flex-col justify-center items-center space-y-1.5">
              <span class="block w-6 h-0.5 bg-current"></span>
              <span class="block w-6 h-0.5 bg-current"></span>
              <span class="block w-6 h-0.5 bg-current"></span>
            </span>
          </button>
        </div>
      </div>
    </div>

    <!-- Phone menu: a full-screen sheet, so it never sits on top of page content -->
    <Teleport to="body">
      <Transition name="phone-menu">
        <div
          v-if="mobileMenuOpen"
          id="phone-menu"
          class="md:hidden fixed inset-0 z-[100] bg-white flex flex-col overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          @keydown.esc="mobileMenuOpen = false"
        >
          <!-- Same top row as the page header: logo left, close right -->
          <div :class="[containerClass, 'flex-shrink-0']">
            <div
              class="flex justify-between items-center h-16 border-b border-gray-100"
            >
              <NuxtLink to="/" class="block" @click="mobileMenuOpen = false">
                <img
                  v-if="logoUrl"
                  :src="logoUrl"
                  alt="Banzab"
                  class="h-7 w-auto"
                />
                <span
                  v-else
                  class="text-xl font-medium tracking-tight text-gray-900"
                >
                  Banzab
                </span>
              </NuxtLink>
              <button
                ref="closeButton"
                type="button"
                class="focus:outline-none w-11 h-11 -mr-2.5 flex items-center justify-center text-gray-900"
                aria-label="Close menu"
                @click="mobileMenuOpen = false"
              >
                <span class="relative block w-6 h-6">
                  <span
                    class="absolute left-0 top-1/2 block w-6 h-0.5 -mt-px bg-current rotate-45"
                  ></span>
                  <span
                    class="absolute left-0 top-1/2 block w-6 h-0.5 -mt-px bg-current -rotate-45"
                  ></span>
                </span>
              </button>
            </div>
          </div>

          <!-- Pages -->
          <div :class="[containerClass, 'flex-1 pt-4']">
            <NuxtLink
              v-for="item in menuLinks"
              :key="item.name"
              :to="item.href"
              class="flex items-center justify-between py-5 border-b border-gray-100 text-3xl font-light tracking-tight text-gray-900"
              active-class="!text-gray-400"
              @click="mobileMenuOpen = false"
            >
              <span>{{ item.name }}</span>
              <svg
                class="w-5 h-5 text-gray-300"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="1.5"
                  d="M17 8l4 4m0 0l-4 4m4-4H3"
                />
              </svg>
            </NuxtLink>
          </div>

          <!-- Contact -->
          <div :class="[containerClass, 'flex-shrink-0 pt-10 pb-8']">
            <NuxtLink
              to="/contact"
              class="block text-center bg-brand-amber text-gray-900 px-6 py-4 text-sm font-medium hover:brightness-95 transition rounded-full"
              @click="mobileMenuOpen = false"
            >
              Get in touch
            </NuxtLink>
            <div
              class="mt-6 flex flex-col items-center gap-2 text-sm font-light text-gray-500"
            >
              <a
                href="https://wa.me/9647504005558"
                target="_blank"
                rel="noopener"
                class="hover:text-gray-900 transition-colors"
              >
                WhatsApp +964 750 400 5558
              </a>
              <a
                href="mailto:contact@banzab.com"
                class="hover:text-gray-900 transition-colors"
              >
                contact@banzab.com
              </a>
            </div>
          </div>
        </div>
      </Transition>
    </Teleport>
  </nav>
</template>

<script setup>
import { useSanityQuery } from "~/composables/useSanity";
import { urlFor } from "~/utils/sanity";

const mobileMenuOpen = ref(false);
const route = useRoute();

const navigation = [
  { name: "Brands", href: "/brands" },
  { name: "Franchising", href: "/franchising" },
  { name: "Newsroom", href: "/newsroom" },
  { name: "Our Story", href: "/about" },
];

// The phone menu also offers the home page, since the logo is its only other link.
const menuLinks = [{ name: "Home", href: "/" }, ...navigation];

const isHomePage = computed(() => route.path === "/");
const closeButton = ref(null);

// The header lines up with what is under it: the hero film on the home page
// (92% of the screen, at most 1280px), the page content everywhere else.
const containerClass = computed(() =>
  isHomePage.value
    ? "w-[92%] max-w-[1280px] mx-auto"
    : "max-w-6xl mx-auto px-6 md:px-8",
);

// While the menu is open the page behind it must not scroll.
watch(mobileMenuOpen, async (open) => {
  if (!import.meta.client) return;
  document.documentElement.style.overflow = open ? "hidden" : "";
  if (open) {
    await nextTick();
    closeButton.value?.focus();
  }
});

onBeforeUnmount(() => {
  if (import.meta.client) document.documentElement.style.overflow = "";
});

const { data: settings } = await useSanityQuery(
  "site-settings-header",
  `*[_type == "siteSettings"][0] {
    logoDark,
    logoLight
  }`,
);

const logoUrl = computed(() => {
  if (!settings.value) return null;
  const logo = settings.value.logoDark;
  if (!logo?.asset) return null;
  return urlFor(logo).height(64).auto("format").url();
});

watch(
  () => route.path,
  () => {
    mobileMenuOpen.value = false;
  },
);
</script>

<style>
.phone-menu-enter-active,
.phone-menu-leave-active {
  transition:
    opacity 0.2s ease,
    transform 0.2s ease;
}

.phone-menu-enter-from,
.phone-menu-leave-to {
  opacity: 0;
  transform: translateY(-8px);
}
</style>
