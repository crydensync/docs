import { createMDX } from "fumadocs-mdx/next";

const withMDX = createMDX();

/** @type {import('next').NextConfig} */
const config = {
  reactStrictMode: true,
  // Next.js's client-side Router Cache holds on to a visited page's RSC
  // payload (5 minutes for static routes by default) and reuses it on
  // the next click instead of re-fetching. In this app that cache was
  // getting into a stuck state after the first sidebar navigation:
  // every doc route past the first one stopped responding to taps,
  // even though the correct href was there and the RSC payload for it
  // was being fetched successfully in the network tab. This is a known
  // upstream Next.js App Router issue, not specific to fumadocs or this
  // app's own code — see https://nextjs.org/docs/app/api-reference/config/next-config-js/staleTimes.
  // Setting both to 0 makes every navigation fetch fresh rather than
  // risk reusing a broken cached entry, which is the documented fix.
  experimental: {
    staleTimes: {
      dynamic: 0,
      static: 0,
    },
  },
};

export default withMDX(config);
