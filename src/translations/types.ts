export type Platform = 'pc' | 'mobile' | 'emulator';

export const platformLabels: Record<Platform, string> = { pc: 'كمبيوتر', mobile: 'جوال', emulator: 'محاكي' };

/** A picture with its caption; the files are /media/<slug>/g-<id>.webp (pairs: p-<id>-en.png and p-<id>-ar.png). */
export interface Captioned {
  id: string;
  caption: string;
}

/** Text in which `code` spans (file names, buttons) are written between backticks. */
export type RichText = string;

/** An Arabic game translation. Its pages are Arabic only. */
export interface Translation {
  slug: string;
  name: string;
  latinName: string;
  platforms: Platform[];
  status: { done: true } | { done: false; percent: number };
  /** ISO date, for "newest first". */
  addedAt: string;
  /** The patch, served by this site only (under public/), its name carrying the version: /downloads/<Name>-v<version>.zip */
  download: { version: string; file: string };
  /** The game the patch works on; build is the store's update the patch was tested on. */
  edition: { store: string; name: string; build?: string };
  lead: string;
  /** File name under /media/<slug>/: a 3:4 picture with a dark lower part for the title. */
  poster: string;
  /** The big slider; set only with a real English capture of the same frame. */
  beforeAfter?: { en: string; ar: string; alt: string };
  pairs: Captioned[];
  gallery: Captioned[];
  covers: { icon: 'chat' | 'image' | 'lines' | 'doc'; title: string; body: string }[];
  install: { title: string; body: RichText }[];
  requires: RichText;
  uninstall: RichText;
  legal: string;
}
