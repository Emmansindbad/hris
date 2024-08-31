import { type ClassValue, clsx } from "clsx";
import { Metadata } from "next";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const formatDate = (date: string) => {
  const d = date;
  d.replace("T", " ");
  d.replace("Z", "");
  const regex = new RegExp(/\.[0-9]{3}/);
  d.replace(regex, "");
  return d;
};

export const lastFirst = (name: string) => {
  const [first, last] = name.split(" ");
  if (!first) return "";
  if (!last) return first;
  return `${last}, ${first}`;
};

export const convertCurrency = (value: number, country: string) => {
  if (country === "Saudi Arabia") {
    return value * 3.75;
  }
  if (country === "Philippines") {
    return value * 56.53;
  }
};

export function constructMetadata({
  title = "Library System",
  description = "A library system for managing books and users.",
  image = "/thumbnail.png",
  icons = "/favicon.ico",
}: {
  title?: string;
  description?: string;
  image?: string;
  icons?: string;
} = {}): Metadata {
  return {
    title,
    description,
    openGraph: {
      title,
      description,
      images: [{ url: image }],
    },
    icons,
    metadataBase: new URL("..."),
  };
}
