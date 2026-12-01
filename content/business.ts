import config from '../site.config.json' with { type: 'json' };
import { parseOpeningHours, type OpeningHours } from '../lib/hours.ts';

export const studioName = config.name;
export const studioDescription = config.description;
export const headline: string = "Black ink. Steady hands. Open late.";
export const introduction: string =
  "Four artists, one long wall of flash, and a studio that keeps the lamps on until ten on weekends. Pick a piece off the wall or bring us an idea worth drawing.";
export const publicEmail = "ink@midnightneedletattoo.com";
export const publicPhone: string = "(206) 555-0143";
export const mapAddress: string = "1520 11th Ave, Seattle, WA 98122, US";
export const addressLandmark: string = "Across from Cal Anderson Park, upstairs above the record shop.";
export const addressDirections: string =
  "Two blocks north of the Capitol Hill Link light rail station. Look for the black door beside the record shop and head up the stairs.";
export const openingSchedule: string = "Tu-Th 12:00–20:00; Fr-Sa 12:00–22:00; Su 12:00–18:00";
export const openingHours: readonly OpeningHours[] = parseOpeningHours(openingSchedule);

export interface BusinessAddress {
  /** Full formatted street address for display and maps; blank hides the map and address block. */
  full: string;
  /** Optional neighbourhood landmark hint shown next to the address. */
  landmark: string;
  /** Optional transit and entrance directions. */
  directions: string;
}

export interface Business {
  /** Public display name; sourced from site.config.json's name. */
  name: string;
  /** Short headline for the home page and metadata. */
  tagline: string;
  /** Plain-text introduction used on the homepage and by fallback metadata/schema. */
  introduction: string;
  /** Public contact address, never a private notification destination. */
  email: string;
  /** Public phone number; blank hides it. */
  phone: string;
  /** Physical studio location and directions. */
  address: BusinessAddress;
  /** Weekly studio hours (seven weekdays, same-day intervals only; empty hides hours). */
  hours: readonly OpeningHours[];
  /** Walk-in flash schedule shown as static copy (not a live status). */
  walkInFlash: string;
  /** Contact copy; the hosted form supports name, email and message only. */
  enquiries: {
    /** Contact page heading. */
    title: string;
    /** No booking, payment or delivery promises. */
    introduction: string;
    /** Suggestions for the message, not additional form inputs. */
    usefulToInclude: readonly string[];
  };
}

export const business: Business = {
  name: studioName,
  tagline: headline,
  introduction,
  email: publicEmail,
  phone: publicPhone,
  address: {
    full: mapAddress,
    landmark: addressLandmark,
    directions: addressDirections,
  },
  hours: openingHours,
  walkInFlash:
    'Walk-in flash runs Friday and Saturday, 2 pm–9 pm — first come, first served, repeatable and available wall flash only.',
  enquiries: {
    title: 'Send a booking enquiry',
    introduction:
      "Tell us what you'd like and we'll pass it to the right artist. Nothing is booked until your artist replies with a date and your deposit is received — we'll explain how to pay it in that reply. This website does not take payments.",
    usefulToInclude: [
      'The artist you’d like, or “any”',
      'The flash ID (e.g. dagger-rose) or a description of your custom idea',
      'Placement and rough size in inches',
      'Black and grey or colour',
      'Whether it’s a cover-up (describe the existing tattoo)',
      'Days that suit you',
      'A link to reference images if you have them (attachments aren’t supported)',
      'Confirmation that you’re 18 or over',
    ],
  },
};
