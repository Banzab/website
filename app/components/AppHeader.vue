<template>
  <nav
    :class="[
      'absolute top-0 left-0 right-0 z-50',
      isHomePage ? 'bg-transparent' : 'bg-white border-b border-gray-100',
    ]"
  >
    <div class="w-[92%] max-w-[1280px] mx-auto">
      <div class="flex justify-between items-center h-16">
        <!-- Logo -->
        <div class="flex-shrink-0">
          <NuxtLink to="/" class="block">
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
        </div>

        <!-- Desktop Navigation - Centered -->
        <div
          class="hidden md:flex items-center space-x-8 absolute left-1/2 transform -translate-x-1/2"
        >
          <NuxtLink
            v-for="item in navigation"
            :key="item.name"
            :to="item.href"
            class="text-sm font-medium tracking-tight transition-opacity duration-200 uppercase hover:opacity-70 text-gray-900"
            active-class="opacity-100"
          >
            {{ item.name }}
          </NuxtLink>
        </div>

        <!-- Get in touch Button - Desktop -->
        <div class="hidden md:block">
          <NuxtLink
            to="/contact"
            class="inline-block bg-brand-amber text-gray-900 px-5 py-2 text-sm font-medium hover:brightness-95 transition rounded-full"
          >
            Get in touch
          </NuxtLink>
        </div>

        <!-- Phone menu button -->
        <div class="md:hidden">
          <button
            type="button"
            class="focus:outline-none p-2 -mr-2 text-gray-900"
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
          <div class="w-[92%] max-w-[1280px] mx-auto flex-shrink-0">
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
                class="focus:outline-none p-2 -mr-2 text-gray-900"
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
          <div class="w-[92%] max-w-[1280px] mx-auto flex-1 pt-4">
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
          <div class="w-[92%] max-w-[1280px] mx-auto flex-shrink-0 pt-10 pb-8">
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
  return urlFor(logo).height(56).auto("format").url();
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
