
import type { Metadata } from "next";
import { nriElderCareImage } from "@/lib/assets";
import OldAgeHomeContent from "../components/services/OldAgeHome";

export const metadata: Metadata = {
  title: "Old Age Home Services in India | CuroAid",

  description:
    "Find a comfortable and caring old age home with CuroAid. Enjoy paid residential accommodation with daily food, housekeeping, room maintenance and support for senior citizens.",

  keywords: [
    "old age home in India",
    "paid old age home",
    "old age home services",
    "senior citizen care home",
    "elderly residential care",
    "old age home for parents",
    "senior living services",
    "elder care accommodation",
    "old age home with food",
    "CuroAid",
  ],

  openGraph: {
    title: "Old Age Home Services in India | CuroAid",

    description:
      "Comfortable paid residential accommodation for senior citizens with daily food, housekeeping, maintenance and elderly care support.",

    images: [
      {
        url: nriElderCareImage,
        width: 1200,
        height: 630,
        alt: "CuroAid Old Age Home Services in India",
      },
    ],
  },
};

export default function OldAgeHomePage() {
  return <OldAgeHomeContent/>
}
