export default defineNuxtConfig({
  compatibilityDate: '2026-07-05',
  devtools: { enabled: true },
  runtimeConfig: {
    public: {
      apiBase: " http://localhost:3001" 
    }
  }
});