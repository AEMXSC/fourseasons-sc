/**
 * The page's own words (not the record's), in each of the site's locales. The record's fields
 * are translated in AEM; these belong to the app, as the Four Seasons site's chrome does.
 */
import type { Locale, Tier } from './offer';

export interface Labels {
  property: string;
  nav: string[];
  offers: string;
  ends: string;
  minimumStay: string;
  included: string;
  disclaimer: string;
  book: string;
  checkRates: string;
  missing: Record<Tier, string>; // no record on the tier asked for
  language: string;
  // the property, experience, campaign and guest-app pages
  overview: string;
  experiences: string;
  wellness: string;
  amenities: string;
  duration: string;
  schedule: string;
  hotel: string;
  reserve: string;
  participating: string;
  featuredOffers: string;
  campaignEnds: string;
  appStay: string;
  appToday: string;
  appNote: string;
  missingRecord: Record<Tier, string>;
  gallery: string;
  inThisOffer: string;
  moreAt: string; // followed by the hotel's name
}

export const LABELS: Record<Locale, Labels> = {
  en: {
    property: 'Four Seasons Hotel Toronto',
    nav: ['Hotel Overview', 'Accommodations', 'Offers', 'Dining', 'Spa', 'Experiences'],
    offers: 'Offers',
    ends: 'Offer Ends',
    minimumStay: 'Minimum Stay',
    included: 'Included',
    disclaimer: 'Offers are subject to availability at time of booking. Blackout dates and other restrictions may apply.',
    book: 'Book offer now',
    checkRates: 'Check Rates',
    missing: { preview: 'This offer has not been previewed yet.', live: 'This offer has not been published yet.' },
    language: 'English',
    overview: 'Hotel Overview',
    experiences: 'Experiences',
    wellness: 'Wellness Experiences',
    amenities: 'Amenities',
    duration: 'Duration',
    schedule: 'Schedule',
    hotel: 'Hotel',
    reserve: 'Reserve',
    participating: 'Participating Hotels and Resorts',
    featuredOffers: 'Featured Offers',
    campaignEnds: 'Through',
    appStay: 'Your Stay',
    appToday: 'Today',
    appNote: 'Guest app: web version of a native screen',
    missingRecord: { preview: 'This content has not been previewed yet.', live: 'This content has not been published yet.' },
    gallery: 'Gallery',
    inThisOffer: 'Experiences in This Offer',
    moreAt: 'More Experiences at',
  },
  fr: {
    property: 'Four Seasons Hotel Toronto',
    nav: ['Aperçu de l’hôtel', 'Hébergement', 'Offres', 'Restaurants', 'Spa', 'Expériences'],
    offers: 'Offres',
    ends: 'Fin de l’offre',
    minimumStay: 'Séjour minimum',
    included: 'Inclus',
    disclaimer: 'Les offres sont soumises à la disponibilité au moment de la réservation. Des dates d’exclusion et d’autres restrictions peuvent s’appliquer.',
    book: 'Réservez cette offre',
    checkRates: 'Vérifier les tarifs',
    missing: { preview: 'Cette offre n’a pas encore été prévisualisée.', live: 'Cette offre n’a pas encore été publiée.' },
    language: 'Français',
    overview: 'Aperçu de l’hôtel',
    experiences: 'Expériences',
    wellness: 'Expériences bien-être',
    amenities: 'Services et équipements',
    duration: 'Durée',
    schedule: 'Horaire',
    hotel: 'Hôtel',
    reserve: 'Réserver',
    participating: 'Hôtels et complexes participants',
    featuredOffers: 'Offres en vedette',
    campaignEnds: 'Jusqu’au',
    appStay: 'Votre séjour',
    appToday: 'Aujourd’hui',
    appNote: 'Application client : version web d’un écran natif',
    missingRecord: { preview: 'Ce contenu n’a pas encore été prévisualisé.', live: 'Ce contenu n’a pas encore été publié.' },
    gallery: 'Galerie',
    inThisOffer: 'Expériences incluses dans l’offre',
    moreAt: 'Autres expériences à',
  },
};
