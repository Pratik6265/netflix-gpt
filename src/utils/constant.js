export const LOGO =
  'https://help.nflxext.com/helpcenter/OneTrust/oneTrust_production_2026-05-14/consent/87b6a5c0-0104-4e96-a291-092c11350111/019ae4b5-d8fb-7693-90ba-7a61d24a8837/logos/dd6b162f-1a32-456a-9cfe-897231c7763c/4345ea78-053c-46d2-b11e-09adaef973dc/Netflix_Logo_PMS.png';
export const MOVIES_POSTER =
  'https://assets.nflxext.com/ffe/siteui/vlv3/435e8bb8-7f1b-49cb-8da8-bff997124294/web/IN-en-20260511-TRIFECTA-perspective_ec39852e-0b48-4e8a-b415-dd8376cd83ce_large.jpg';
export const USER_ICON =
  'https://wallpapers.com/images/hd/netflix-profile-pictures-1000-x-1000-88wkdmjrorckekha.jpg';

export const API_CALL = {
  method: 'GET',
  headers: {
    accept: 'application/json',
    Authorization:
      'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJiMTExMDJkNzYxNTQxOTM0M2MwYmM3ZDU1MzM2MTY2OSIsIm5iZiI6MTc3OTI3NzgwNS41NTcsInN1YiI6IjZhMGQ5ZmVkMmUwOTFiZmRjNTViZGJmNiIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.pStK7GyHa8l0XBM2k3ofFw-qDWn4fgrDpj9_nuR_drI',
  },
};
export const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p/w500';
export const LANGUAGES = [{identifier: 'en', name: 'English',}, { identifier: 'hi', name: 'Hindi',},{identifier: 'es',name: 'Spanish',},];

export const LANG = {
  en: {
    searchPlaceholder: 'What would you like to watch today?',
    search: 'Search',
    suggestions: 'Movie Suggestions',
    title: 'GPT Search',
  },

  hi: {
    searchPlaceholder: 'आज आप क्या देखना चाहेंगे?',
    search: 'खोजें',
    suggestions: 'फिल्म सुझाव',
    title: 'GPT खोज',
  },

  es: {
    searchPlaceholder: '¿Qué te gustaría ver hoy?',
    search: 'Buscar',
    suggestions: 'Sugerencias de películas',
    title: 'Búsqueda GPT',
  },
};
