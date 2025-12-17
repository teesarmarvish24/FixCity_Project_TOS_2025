import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  en: { translation: { "app_name": "FixCity", "nav_home": "Home", "nav_track": "Track Issues", "nav_report": "Report Issue", "hero_title": "Building Better Cities Together", "hero_subtitle": "Empowering citizens with AI tools.", "btn_login": "Login", "btn_signup": "Sign Up", "theme_light": "Light", "theme_dark": "Dark" } },
  fr: { translation: { "app_name": "FixCity", "nav_home": "Accueil", "nav_track": "Suivi", "nav_report": "Signaler", "hero_title": "Bâtir de meilleures villes ensemble", "hero_subtitle": "Autonomiser les citoyens avec l'IA.", "btn_login": "Connexion", "btn_signup": "S'inscrire", "theme_light": "Clair", "theme_dark": "Sombre" } },
  yo: { translation: { "app_name": "FixCity", "nav_home": "Ile", "nav_track": "Tọju Awọn Iṣoro", "nav_report": "Jabo Iṣoro", "hero_title": "Kọ Awọn Ilu Dara Pọ", "hero_subtitle": "Fifi agbara fun awọn ara ilu.", "btn_login": "Wọle", "btn_signup": "Forukọsilẹ", "theme_light": "Imọlẹ", "theme_dark": "Okunkun" } },
  ha: { translation: { "app_name": "FixCity", "nav_home": "Gida", "nav_track": "Bibiyar Matsaloli", "nav_report": "Kai Rahoto", "hero_title": "Gina Ingantattun Birane Tare", "hero_subtitle": "Bawa 'yan kasa damar.", "btn_login": "Shiga", "btn_signup": "Yi Rajista", "theme_light": "Haske", "theme_dark": "Duhu" } },
  ig: { translation: { "app_name": "FixCity", "nav_home": "Ụlọ", "nav_track": "Soro Nsogbu", "nav_report": "Kpesa Nsogbu", "hero_title": "Iwulite Obodo Ka Mma", "hero_subtitle": "Inye ụmụ amaala ike.", "btn_login": "Banye", "btn_signup": "Debanye Aha", "theme_light": "Ìhè", "theme_dark": "Ọchịchịrị" } }
};

i18n.use(initReactI18next).init({
  resources,
  lng: "en", 
  fallbackLng: "en",
  interpolation: { escapeValue: false }
});

export default i18n;