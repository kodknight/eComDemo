import i18next from 'i18next'
import Backend from 'i18next-fs-backend'
import middleware from 'i18next-http-middleware'
import path from 'path'
const __dirname = path.resolve(path.dirname(decodeURI(new URL(import.meta.url).pathname)),"..");

i18next
  .use(Backend)
  .use(middleware.LanguageDetector)
  .init({
    fallbackLng: 'en',
    preload: ['en'],
    backend: {
      loadPath: path.join(__dirname, 'i18n/translations/{{lng}}.json'),
    },
    detection: {
      order: ['header', 'querystring'],
      caches: false,
    },
  });
const i18nextMiddleware= middleware.handle(i18next)
export { i18next,i18nextMiddleware  };
