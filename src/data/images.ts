import type { ImageMetadata } from "astro";

import ahwarMarshes from "../assets/images/photos/marshes-water-buffalo.jpg";
import ahwarSunrise from "../assets/images/photos/marshes-boat-passengers.jpg";
import babylonGate from "../assets/images/photos/babylon-ishtar-gate-frontal.jpg";
import babylonWalls from "../assets/images/photos/babylon-city-walls.jpg";
import baghdadMonument from "../assets/images/photos/baghdad-martyr-monument-flag.jpg";
import baghdadSkyline from "../assets/images/photos/baghdad-tigris-seagulls.jpg";
import baghdadStreet from "../assets/images/photos/baghdad-mutanabbi-street.jpg";
import basraMarshes from "../assets/images/photos/marshes-mashoof-boat.jpg";
import basraWaterway from "../assets/images/photos/marshes-mashoof-boat.jpg";
import conservation from "../assets/images/photos/cuneiform-tablet-in-hand.jpg";
import destinationsHero from "../assets/images/photos/erbil-citadel-hero.jpg";
import erbilCitadel from "../assets/images/photos/erbil-citadel-hero.jpg";
import guidePortrait from "../assets/images/Guide-Profile-Picture.jpeg";
import erbilPortrait from "../assets/images/photos/hawler-castle-aerial.jpg";
import hatraIwans from "../assets/images/photos/hatra-temple-facade.jpg";
import hatraRuins from "../assets/images/photos/hatra-temple-maren.jpg";
import heritageHero from "../assets/images/photos/hatra-temple-golden.jpg";
import homeHero from "../assets/images/photos/ziggurat-of-ur-hero.jpg";
import iraqMuseum from "../assets/images/photos/iraq-museum-lamassu-gallery.jpg";
import iraqiTeaHouse from "../assets/images/photos/baghdad-shabandar-tea-house.jpg";
import historicCourtyard from "../assets/images/photos/baghdad-mustansiriya-courtyard.jpg";
import kurdistanMountains from "../assets/images/gallery/mountain-viewpoint-sunset.jpg";
import kadhimiyaShrine from "../assets/images/photos/kadhimiya-shrine-minarets.jpg";
import kurdistanShrine from "../assets/images/photos/kurdistan-hilltop-shrine.jpg";
import masgoufCuisine from "../assets/images/photos/masgouf-grilled-fish.jpg";
import mesopotamianMarshes from "../assets/images/photos/marshes-mudhif-meal.jpg";
import mosulAlNuri from "../assets/images/photos/mosul-leaning-minaret-street.jpg";
import mosulReconstruction from "../assets/images/photos/mosul-old-city-alley.jpg";
import mudhifVillage from "../assets/images/photos/marshes-mudhif-meal.jpg";
import najafCemetery from "../assets/images/photos/najaf-wadi-al-salam.jpg";
import najafShrine from "../assets/images/photos/najaf-wadi-al-salam.jpg";
import samarraMalwiya from "../assets/images/photos/samarra-malwiya-minaret.jpg";
import samarraMalwiyaArch from "../assets/images/photos/samarra-malwiya-through-arch.jpg";
import samarraSpiral from "../assets/images/photos/samarra-malwiya-minaret.jpg";
import urZiggurat from "../assets/images/photos/ziggurat-of-ur-staircase.jpg";

/**
 * Imagery is locale-independent, so it lives here and the per-locale content
 * files reference it by key. Alt text stays in the content files — it is copy.
 *
 * Everything here is photography — `photos/` and `gallery/` are the client's
 * own sets (see the CREDITS.md in each; provenance and likeness permission are
 * unverified for the private frames). The AI-rendered set that shipped with the
 * Stitch export was removed in the authenticity pass; nothing may reference a
 * render again. Where two keys share a file (Erbil), the page contexts never
 * meet on screen.
 */
export const images = {
  ahwarMarshes,
  ahwarSunrise,
  babylonGate,
  babylonWalls,
  baghdadMonument,
  baghdadSkyline,
  baghdadStreet,
  basraMarshes,
  basraWaterway,
  conservation,
  destinationsHero,
  erbilCitadel,
  erbilPortrait,
  guidePortrait,
  hatraIwans,
  hatraRuins,
  heritageHero,
  historicCourtyard,
  homeHero,
  iraqMuseum,
  iraqiTeaHouse,
  kurdistanMountains,
  kadhimiyaShrine,
  kurdistanShrine,
  masgoufCuisine,
  mesopotamianMarshes,
  mosulAlNuri,
  mosulReconstruction,
  mudhifVillage,
  najafCemetery,
  najafShrine,
  samarraMalwiya,
  samarraMalwiyaArch,
  samarraSpiral,
  urZiggurat,
} satisfies Record<string, ImageMetadata>;

export type ImageKey = keyof typeof images;
