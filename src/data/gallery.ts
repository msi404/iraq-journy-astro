import type { ImageMetadata } from "astro";

import baghdadBronzeMonument from "../assets/images/gallery/baghdad-bronze-monument.jpg";
import bronzeMonumentSkyward from "../assets/images/gallery/bronze-monument-skyward.jpg";
import carvedStoneGateway from "../assets/images/gallery/carved-stone-gateway.jpg";
import ctesiphonArchSunset from "../assets/images/gallery/ctesiphon-arch-sunset.jpg";
import erbilCitadelStatue from "../assets/images/gallery/erbil-citadel-statue.jpg";
import excavationMoundSign from "../assets/images/gallery/excavation-mound-sign.jpg";
import goldenDomePlaza from "../assets/images/gallery/golden-dome-plaza.jpg";
import goldenShrineCourtyard from "../assets/images/gallery/golden-shrine-courtyard.jpg";
import hatraColonnadeGroup from "../assets/images/gallery/hatra-colonnade-group.jpg";
import heritageFacadeSteps from "../assets/images/gallery/heritage-facade-steps.jpg";
import heritageStreetAfterRain from "../assets/images/gallery/heritage-street-after-rain.jpg";
import ishtarGateGroup from "../assets/images/gallery/ishtar-gate-group.jpg";
import lalishTempleVisit from "../assets/images/gallery/lalish-temple-visit.jpg";
import liberationMonumentRelief from "../assets/images/gallery/liberation-monument-relief.jpg";
import malwiyaMinaretGroup from "../assets/images/gallery/malwiya-minaret-group.jpg";
import malwiyaMinaretSelfie from "../assets/images/gallery/malwiya-minaret-selfie.jpg";
import masgoufLunchTable from "../assets/images/gallery/masgouf-lunch-table.jpg";
import mountainViewpointSunset from "../assets/images/gallery/mountain-viewpoint-sunset.jpg";
import museumAssyrianGallery from "../assets/images/gallery/museum-assyrian-gallery.jpg";
import paintedCeilingHall from "../assets/images/gallery/painted-ceiling-hall.jpg";
import qishlaClockTower from "../assets/images/gallery/qishla-clock-tower.jpg";
import robedStatueSunset from "../assets/images/gallery/robed-statue-sunset.jpg";
import rooftopBreadBreakfast from "../assets/images/gallery/rooftop-bread-breakfast.jpg";
import shrineGatewayArcade from "../assets/images/gallery/shrine-gateway-arcade.jpg";
import shrineInteriorVisit from "../assets/images/gallery/shrine-interior-visit.jpg";
import shrinePlazaEvening from "../assets/images/gallery/shrine-plaza-evening.jpg";
import teaHousePortraitWall from "../assets/images/gallery/tea-house-portrait-wall.jpg";
import tigrisNightLights from "../assets/images/gallery/tigris-night-lights.jpg";
import waterfrontTurquoiseDome from "../assets/images/gallery/waterfront-turquoise-dome.jpg";

/**
 * The trip album — photographs taken on the operator's own tours, kept apart
 * from `images.ts` because they are a different kind of picture: snapshots with
 * guests in them rather than the establishing shots the page heroes need.
 *
 * Every frame shows identifiable people. See `assets/images/gallery/CREDITS.md`
 * before this goes to production.
 */
export const galleryImages = {
  baghdadBronzeMonument,
  bronzeMonumentSkyward,
  carvedStoneGateway,
  ctesiphonArchSunset,
  erbilCitadelStatue,
  excavationMoundSign,
  goldenDomePlaza,
  goldenShrineCourtyard,
  hatraColonnadeGroup,
  heritageFacadeSteps,
  heritageStreetAfterRain,
  ishtarGateGroup,
  lalishTempleVisit,
  liberationMonumentRelief,
  malwiyaMinaretGroup,
  malwiyaMinaretSelfie,
  masgoufLunchTable,
  mountainViewpointSunset,
  museumAssyrianGallery,
  paintedCeilingHall,
  qishlaClockTower,
  robedStatueSunset,
  rooftopBreadBreakfast,
  shrineGatewayArcade,
  shrineInteriorVisit,
  shrinePlazaEvening,
  teaHousePortraitWall,
  tigrisNightLights,
  waterfrontTurquoiseDome,
} satisfies Record<string, ImageMetadata>;

export type GalleryKey = keyof typeof galleryImages;

/**
 * Display order: a route through the country and its day — south to north,
 * ruins to cities to mountains — not the order the phone shot them in. It lives
 * here rather than in the content files because sequence is not copy, and
 * keeping it locale-neutral stops the two translations drifting apart.
 */
export const galleryOrder = [
  "ishtarGateGroup",
  "ctesiphonArchSunset",
  "malwiyaMinaretGroup",
  "hatraColonnadeGroup",
  "museumAssyrianGallery",
  "teaHousePortraitWall",
  "masgoufLunchTable",
  "qishlaClockTower",
  "liberationMonumentRelief",
  "baghdadBronzeMonument",
  "bronzeMonumentSkyward",
  "robedStatueSunset",
  "tigrisNightLights",
  "rooftopBreadBreakfast",
  "goldenDomePlaza",
  "goldenShrineCourtyard",
  "shrineGatewayArcade",
  "shrineInteriorVisit",
  "shrinePlazaEvening",
  "lalishTempleVisit",
  "erbilCitadelStatue",
  "mountainViewpointSunset",
  "heritageStreetAfterRain",
  "carvedStoneGateway",
  "excavationMoundSign",
  "paintedCeilingHall",
  "waterfrontTurquoiseDome",
  "heritageFacadeSteps",
  "malwiyaMinaretSelfie",
] as const satisfies readonly GalleryKey[];
