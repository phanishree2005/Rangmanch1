import type { ImageSourcePropType } from "react-native";

export const SYNCED_IMAGES: Record<string, ImageSourcePropType> = {
  logo: require("../assets/synced/logo.jpg"),
  heroCinemaSet: require("../assets/synced/hero_cinema_set.jpg"),
  authCinemaStudio: require("../assets/synced/auth_cinema_studio.jpg"),

  // Protected Performers & Talent
  shivam: require("../assets/synced/real_03.jpg"),
  ananya: require("../assets/synced/real_01.png"),
  rohan: require("../assets/synced/actor_rohan.jpg"),
  meera: require("../assets/synced/real_02.png"),

  // Casting Call Posters (exact matches to DEMO_CASTING_CALLS)
  antimPrahar: require("../assets/synced/project_antim_prahar.jpg"),
  unchartedWaters: require("../assets/synced/project_hollow_nights.jpg"),
  mantoKiDuniya: require("../assets/synced/project_manto.jpg"),
  voiceArtists: require("../assets/synced/voice_artists.jpg"),
  noorShortFilm: require("../assets/synced/noor_short_film.jpg"),
  kalKaKhiladi: require("../assets/synced/kal_ka_khiladi.jpg"),
};
