<template>
  <div class="pt-14 md:pt-16">
    <PageHeader
      eyebrow="Privacy"
      title="Privacy policy."
      intro="What this website collects, why, and how to reach us about it. Last updated 20 December 2026."
    />

    <PageSection
      v-for="section in sections"
      :key="section.title"
      :title="section.title"
    >
      <div class="space-y-5 max-w-2xl">
        <p
          v-for="paragraph in section.paragraphs"
          :key="paragraph"
          class="text-base text-gray-500 font-light leading-relaxed"
        >
          {{ paragraph }}
        </p>
      </div>
    </PageSection>

    <PageClosing
      text="Questions about this policy or about your details? Write to contact@banzab.com."
    />
  </div>
</template>

<script setup>
import { pageHead } from "~/utils/seo";

// Plain statements of what the site does today. Update this list whenever the
// site starts collecting anything new.
const sections = [
  {
    title: "Who we are.",
    paragraphs: [
      "This website is run by Banzab Co., Spanish Village No. 272, Erbil, Kurdistan Region, Iraq. Banzab is the company behind Smoothie Season, Gravaa and Pyarra.",
      "You can reach us at contact@banzab.com or on WhatsApp at +964 750 400 5558.",
    ],
  },
  {
    title: "What we collect.",
    paragraphs: [
      "When you send a message through the contact form or the franchise enquiry form, we receive what you type: your name, email address, phone number, company, and your message or enquiry details.",
      "If you write to us by email or WhatsApp, we receive your address or number and whatever you send.",
      "We do not ask you to create an account, and this website does not take payments.",
    ],
  },
  {
    title: "Visitor statistics.",
    paragraphs: [
      "We count visits to this website so that we can see which pages are read and how people find us. The counting is done by Vercel, the company that hosts the site.",
      "It records the page opened, the site or search that led to it, the country, and the kind of device and browser. It also records a few actions, such as sending an enquiry or opening a café in Google Maps.",
      "It sets no cookies, does not follow you across other websites, and is not used to build a profile of you.",
    ],
  },
  {
    title: "How we use it.",
    paragraphs: [
      "We use your details to reply to you and to follow up on what you asked about, such as a franchise enquiry, a supply request or a press question.",
      "We do not sell your details, and we do not add you to a mailing list unless you ask us to.",
    ],
  },
  {
    title: "Who handles it.",
    paragraphs: [
      "Form messages are delivered to our company email inbox. The companies that host this website and provide our email process that information on our behalf so the service can work.",
      "Some news posts include a video played from YouTube. If you play it, YouTube receives information about your visit under its own policy.",
    ],
  },
  {
    title: "How long we keep it.",
    paragraphs: [
      "We keep enquiries for as long as we need them to deal with your request and to keep a record of our correspondence.",
    ],
  },
  {
    title: "Your choices.",
    paragraphs: [
      "You can ask us what details we hold about you, ask us to correct them, or ask us to delete them. Write to contact@banzab.com and we will reply.",
    ],
  },
  {
    title: "Changes to this policy.",
    paragraphs: [
      "If we change what this website collects or how we use it, we will update this page and the date at the top.",
    ],
  },
];

useHead(
  pageHead({
    title: "Privacy Policy | Banzab Co.",
    description:
      "What the Banzab Co. website collects through its contact and franchise forms, how it is used, and how to ask about your details.",
    path: "/privacy",
  }),
);
</script>
