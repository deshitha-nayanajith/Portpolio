import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

// English Translations
const translationEN = {
  // Navbar
  "nav.about": "About",
  "nav.skills": "Skills",
  "nav.experience": "Experience",
  "nav.projects": "Projects",
  "nav.contact": "Contact",

  // Hero
  "hero.greeting": "Hi, my name is",
  "hero.subtitle": "Building scalable web applications.",
  "hero.description": "I'm a software engineer specializing in building (and occasionally designing) exceptional digital experiences. Currently, I'm focused on building accessible, human-centered products.",
  "hero.viewWork": "View My Work",
  "hero.downloadCV": "Download CV",

  // Filter Projects
  "projects.filter.all": "All",
  "projects.filter.web": "Web",
  "projects.filter.mobile": "Mobile",
};

// German Translations
const translationDE = {
  // Navbar
  "nav.about": "Über mich",
  "nav.skills": "Fähigkeiten",
  "nav.experience": "Erfahrung",
  "nav.projects": "Projekte",
  "nav.contact": "Kontakt",

  // Hero
  "hero.greeting": "Hallo, mein Name ist",
  "hero.subtitle": "Erstelle skalierbare Webanwendungen.",
  "hero.description": "Ich bin ein Softwareentwickler, der sich auf den Aufbau (und gelegentlich das Design) von außergewöhnlichen digitalen Erlebnissen spezialisiert hat. Derzeit konzentriere ich mich auf den Aufbau barrierefreier, menschenzentrierter Produkte.",
  "hero.viewWork": "Meine Arbeit",
  "hero.downloadCV": "Lebenslauf Herunterladen",

  // Filter Projects
  "projects.filter.all": "Alle",
  "projects.filter.web": "Web",
  "projects.filter.mobile": "Mobil",
};

const resources = {
  en: { translation: translationEN },
  de: { translation: translationDE }
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: "en", // Default language
    fallbackLng: "en",
    interpolation: {
      escapeValue: false 
    }
  });

export default i18n;
