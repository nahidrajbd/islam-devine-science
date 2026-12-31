// Title and description for every route. Used in the browser by RouteSEO and
// at build time by scripts/prerender.mjs, so both always match.
export interface PageMeta {
  title: string;
  description: string;
}

export const PAGE_META: Record<string, PageMeta> = {
  "/": {
    title: "Islam & Sciences | Divine Science & The Islamic Golden Age",
    description:
      "Explore the harmony between Islam and Science. A resource for Tawheed-based knowledge, the scientific heritage of Islamic civilization, and Divine Laws.",
  },
  "/about": {
    title: "About Islam & Divine Science | Reconnecting Creation with the Creator",
    description:
      "Discover our vision of the universe as a Visible Book of Signs, bridging faith and science through Divine Science, Quranic reflections, and Islamic scholarship.",
  },
  "/discover-islam": {
    title: "Discover Islam | Islam & Sciences",
    description:
      "Explore the Holy Quran, the Sunnah and the 99 Names of Allah, with research papers by Prof. Zin Eddine Dadach.",
  },
  "/islam-science": {
    title: "Islam & Science | Islam & Sciences",
    description:
      "Exploring the harmony between Islamic wisdom and scientific inquiry: the Islamization of sciences, science in Islam and the Tawhidic paradigm, by Prof. Zin Eddine Dadach.",
  },
  "/prophet-muhammad": {
    title: "Prophet Muhammad (SAW) | Islam & Sciences",
    description:
      "Teachings, methods, and wisdom of the beloved Messenger, with research by Prof. Zin Eddine Dadach on his teaching methods, healthy habits and medicine.",
  },
  "/divine-forces": {
    title: "Divine Forces & Laws | Islam & Sciences",
    description:
      "Exploring the signs of Allah in nature and the laws governing creation, from the heavens and the mountains to the oceans, the wind and living creatures.",
  },
  "/sciences": {
    title: "Natural Sciences | Islam & Sciences",
    description:
      "Exploring scientific disciplines through the lens of Islamic scholarship, with research by Prof. Zin Eddine Dadach on botany, chemistry, earth sciences and mathematics.",
  },
  "/social-sciences": {
    title: "Social Sciences & Education | Islam & Sciences",
    description:
      "Islamic perspectives on society, education, and human development, with research papers by Prof. Zin Eddine Dadach.",
  },
  "/divine-love": {
    title: "Divine Love | AL-WADUD — My Journey With Divine Love",
    description:
      "AL-WADUD — My Journey With Divine Love, in nine chapters by Prof. Zin Eddine Dadach.",
  },
  "/blog": {
    title: "Blogs & Articles | Islam & Sciences",
    description:
      "Collection of published articles on Islam, science, and spirituality by Prof. Zin Eddine Dadach.",
  },
};

export const NOT_FOUND_META: PageMeta = {
  title: "Page Not Found | Islam & Sciences",
  description: "The page you are looking for does not exist or has moved.",
};
