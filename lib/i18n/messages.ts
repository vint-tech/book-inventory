export const LOCALES = ['pt', 'es', 'en'] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = 'pt';

const en = {
  publicationYear: 'Publication Year',
  minimumRating: 'Minimum Rating',
  stars: '{rating} stars',
  language: 'Language',
  selectLanguage: 'Select language',
  numberOfPages: 'Number of Pages',
  bookLists: 'Book Lists',
  listPopular: 'Popular',
  listClassics: 'Classics',
  listSciFi: 'Sci-Fi & Fantasy',
  clearAllFilters: 'Clear all filters',
  interfaceLanguage: 'Interface language',
  uiLangPt: 'Portuguese',
  uiLangEs: 'Spanish',
  uiLangEn: 'English',
  bookLangEn: 'English',
  bookLangSpa: 'Spanish',
  bookLangIta: 'Italian',
  bookLangAra: 'Arabic',
  bookLangFre: 'French',
  bookLangGer: 'German',
  bookLangInd: 'Indonesian',
  bookLangPor: 'Portuguese',
  search: 'Search',
  searchPlaceholder: 'Search books...',
  noBooksFound: 'No books found.',
  results: '{total} results ({page} of {pages})',
  backToBooks: 'Back to Books',
  ratings: '({count} ratings)',
  pages: '{count} pages',
  isbn: 'ISBN: {isbn}',
  isbnNone: 'ISBN: None',
  unknown: 'Unknown',
  welcomeTitle: '📚 Welcome to Next.js Books!',
  welcomeDescription:
    'This is a demo of searching, filtering, and paginating 50,000 books from Postgres.',
  deployYourOwn: 'Deploy your own',
  dbSetupRequired: 'Database Setup Required',
  dbMissingBefore: 'Your database does not have a',
  dbMissingMiddle: ' table. Please run the script',
  dbMissingAfter: 'to create the table and seed it with data.',
};

export type MessageKey = keyof typeof en;
type Messages = Record<MessageKey, string>;

const pt: Messages = {
  publicationYear: 'Ano de publicação',
  minimumRating: 'Avaliação mínima',
  stars: '{rating} estrelas',
  language: 'Idioma',
  selectLanguage: 'Selecione o idioma',
  numberOfPages: 'Número de páginas',
  bookLists: 'Listas de livros',
  listPopular: 'Populares',
  listClassics: 'Clássicos',
  listSciFi: 'Ficção científica e fantasia',
  clearAllFilters: 'Limpar todos os filtros',
  interfaceLanguage: 'Idioma da interface',
  uiLangPt: 'Português',
  uiLangEs: 'Espanhol',
  uiLangEn: 'Inglês',
  bookLangEn: 'Inglês',
  bookLangSpa: 'Espanhol',
  bookLangIta: 'Italiano',
  bookLangAra: 'Árabe',
  bookLangFre: 'Francês',
  bookLangGer: 'Alemão',
  bookLangInd: 'Indonésio',
  bookLangPor: 'Português',
  search: 'Buscar',
  searchPlaceholder: 'Buscar livros...',
  noBooksFound: 'Nenhum livro encontrado.',
  results: '{total} resultados ({page} de {pages})',
  backToBooks: 'Voltar aos livros',
  ratings: '({count} avaliações)',
  pages: '{count} páginas',
  isbn: 'ISBN: {isbn}',
  isbnNone: 'ISBN: Nenhum',
  unknown: 'Desconhecido',
  welcomeTitle: '📚 Bem-vindo ao Next.js Books!',
  welcomeDescription:
    'Esta é uma demonstração de busca, filtros e paginação de 50.000 livros a partir do Postgres.',
  deployYourOwn: 'Faça o seu deploy',
  dbSetupRequired: 'Configuração do banco de dados necessária',
  dbMissingBefore: 'Seu banco de dados não possui a tabela',
  dbMissingMiddle: '. Execute o script',
  dbMissingAfter: 'para criar a tabela e populá-la com dados.',
};

const es: Messages = {
  publicationYear: 'Año de publicación',
  minimumRating: 'Calificación mínima',
  stars: '{rating} estrellas',
  language: 'Idioma',
  selectLanguage: 'Seleccione el idioma',
  numberOfPages: 'Número de páginas',
  bookLists: 'Listas de libros',
  listPopular: 'Populares',
  listClassics: 'Clásicos',
  listSciFi: 'Ciencia ficción y fantasía',
  clearAllFilters: 'Borrar todos los filtros',
  interfaceLanguage: 'Idioma de la interfaz',
  uiLangPt: 'Portugués',
  uiLangEs: 'Español',
  uiLangEn: 'Inglés',
  bookLangEn: 'Inglés',
  bookLangSpa: 'Español',
  bookLangIta: 'Italiano',
  bookLangAra: 'Árabe',
  bookLangFre: 'Francés',
  bookLangGer: 'Alemán',
  bookLangInd: 'Indonesio',
  bookLangPor: 'Portugués',
  search: 'Buscar',
  searchPlaceholder: 'Buscar libros...',
  noBooksFound: 'No se encontraron libros.',
  results: '{total} resultados ({page} de {pages})',
  backToBooks: 'Volver a los libros',
  ratings: '({count} valoraciones)',
  pages: '{count} páginas',
  isbn: 'ISBN: {isbn}',
  isbnNone: 'ISBN: Ninguno',
  unknown: 'Desconocido',
  welcomeTitle: '📚 ¡Bienvenido a Next.js Books!',
  welcomeDescription:
    'Esta es una demostración de búsqueda, filtrado y paginación de 50.000 libros desde Postgres.',
  deployYourOwn: 'Despliega el tuyo',
  dbSetupRequired: 'Se requiere configurar la base de datos',
  dbMissingBefore: 'Su base de datos no tiene la tabla',
  dbMissingMiddle: '. Ejecute el script',
  dbMissingAfter: 'para crear la tabla y llenarla con datos.',
};

export const MESSAGES: Record<Locale, Messages> = { pt, es, en };

export function translate(
  locale: Locale,
  key: MessageKey,
  values?: Record<string, string | number>
): string {
  const template = MESSAGES[locale][key];
  if (!values) return template;
  return template.replace(/\{(\w+)\}/g, (match, name) =>
    name in values ? String(values[name]) : match
  );
}

export function bookLanguageKey(code: string): MessageKey | null {
  const key = `bookLang${code.charAt(0).toUpperCase()}${code.slice(1).toLowerCase()}`;
  return key in en ? (key as MessageKey) : null;
}
