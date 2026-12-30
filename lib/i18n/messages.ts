export const LOCALES = ['pt', 'en', 'es'] as const;
export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = 'pt';

// Each language is listed under its own name so it is recognizable
// regardless of the current interface language.
export const LOCALE_NAMES: Record<Locale, string> = {
  pt: 'Português',
  en: 'English',
  es: 'Español',
};

export const HTML_LANG: Record<Locale, string> = {
  pt: 'pt-BR',
  en: 'en',
  es: 'es',
};

export function isLocale(value: string): value is Locale {
  return (LOCALES as readonly string[]).includes(value);
}

export type Messages = Record<string, string>;

const pt: Messages = {
  'filters.publicationYear': 'Ano de publicação',
  'filters.minimumRating': 'Avaliação mínima',
  'filters.stars': '{rating} estrelas',
  'filters.language': 'Idioma do livro',
  'filters.selectLanguage': 'Selecione o idioma',
  'filters.numberOfPages': 'Número de páginas',
  'filters.bookLists': 'Listas de livros',
  'filters.clearAll': 'Limpar todos os filtros',
  'list.Popular': 'Populares',
  'list.Classics': 'Clássicos',
  'list.Sci-Fi & Fantasy': 'Ficção científica e fantasia',
  'bookLanguage.en': 'Inglês',
  'bookLanguage.spa': 'Espanhol',
  'bookLanguage.ita': 'Italiano',
  'bookLanguage.ara': 'Árabe',
  'bookLanguage.fre': 'Francês',
  'bookLanguage.ger': 'Alemão',
  'bookLanguage.ind': 'Indonésio',
  'bookLanguage.por': 'Português',
  'bookLanguage.unknown': 'Desconhecido',
  'interfaceLanguage.label': 'Idioma da interface',
  'search.label': 'Buscar',
  'search.placeholder': 'Buscar livros...',
  'grid.noBooks': 'Nenhum livro encontrado.',
  'pagination.results': '{total} resultados ({page} de {pages})',
  'book.back': 'Voltar aos livros',
  'book.ratings': '({count} avaliações)',
  'book.pages': '{count} páginas',
  'book.isbn': 'ISBN: {isbn}',
  'book.isbnNone': 'ISBN: Nenhum',
  'error.title': 'Configuração do banco de dados necessária',
  'error.body':
    'Seu banco de dados não possui a tabela {table}. Execute o script {script} para criar a tabela e populá-la com dados.',
  'toast.title': '📚 Bem-vindo ao Next.js Books!',
  'toast.description':
    'Esta é uma demonstração de busca, filtros e paginação de 50.000 livros do Postgres.',
  'toast.deploy': 'Faça o deploy do seu',
};

const en: Messages = {
  'filters.publicationYear': 'Publication Year',
  'filters.minimumRating': 'Minimum Rating',
  'filters.stars': '{rating} stars',
  'filters.language': 'Language',
  'filters.selectLanguage': 'Select language',
  'filters.numberOfPages': 'Number of Pages',
  'filters.bookLists': 'Book Lists',
  'filters.clearAll': 'Clear all filters',
  'list.Popular': 'Popular',
  'list.Classics': 'Classics',
  'list.Sci-Fi & Fantasy': 'Sci-Fi & Fantasy',
  'bookLanguage.en': 'English',
  'bookLanguage.spa': 'Spanish',
  'bookLanguage.ita': 'Italian',
  'bookLanguage.ara': 'Arabic',
  'bookLanguage.fre': 'French',
  'bookLanguage.ger': 'German',
  'bookLanguage.ind': 'Indonesian',
  'bookLanguage.por': 'Portuguese',
  'bookLanguage.unknown': 'Unknown',
  'interfaceLanguage.label': 'Interface language',
  'search.label': 'Search',
  'search.placeholder': 'Search books...',
  'grid.noBooks': 'No books found.',
  'pagination.results': '{total} results ({page} of {pages})',
  'book.back': 'Back to Books',
  'book.ratings': '({count} ratings)',
  'book.pages': '{count} pages',
  'book.isbn': 'ISBN: {isbn}',
  'book.isbnNone': 'ISBN: None',
  'error.title': 'Database Setup Required',
  'error.body':
    'Your database does not have a {table} table. Please run the script {script} to create the table and seed it with data.',
  'toast.title': '📚 Welcome to Next.js Books!',
  'toast.description':
    'This is a demo of searching, filtering, and paginating 50,000 books from Postgres.',
  'toast.deploy': 'Deploy your own',
};

const es: Messages = {
  'filters.publicationYear': 'Año de publicación',
  'filters.minimumRating': 'Calificación mínima',
  'filters.stars': '{rating} estrellas',
  'filters.language': 'Idioma del libro',
  'filters.selectLanguage': 'Seleccione el idioma',
  'filters.numberOfPages': 'Número de páginas',
  'filters.bookLists': 'Listas de libros',
  'filters.clearAll': 'Borrar todos los filtros',
  'list.Popular': 'Populares',
  'list.Classics': 'Clásicos',
  'list.Sci-Fi & Fantasy': 'Ciencia ficción y fantasía',
  'bookLanguage.en': 'Inglés',
  'bookLanguage.spa': 'Español',
  'bookLanguage.ita': 'Italiano',
  'bookLanguage.ara': 'Árabe',
  'bookLanguage.fre': 'Francés',
  'bookLanguage.ger': 'Alemán',
  'bookLanguage.ind': 'Indonesio',
  'bookLanguage.por': 'Portugués',
  'bookLanguage.unknown': 'Desconocido',
  'interfaceLanguage.label': 'Idioma de la interfaz',
  'search.label': 'Buscar',
  'search.placeholder': 'Buscar libros...',
  'grid.noBooks': 'No se encontraron libros.',
  'pagination.results': '{total} resultados ({page} de {pages})',
  'book.back': 'Volver a los libros',
  'book.ratings': '({count} calificaciones)',
  'book.pages': '{count} páginas',
  'book.isbn': 'ISBN: {isbn}',
  'book.isbnNone': 'ISBN: Ninguno',
  'error.title': 'Se requiere configurar la base de datos',
  'error.body':
    'Su base de datos no tiene la tabla {table}. Ejecute el script {script} para crear la tabla y poblarla con datos.',
  'toast.title': '📚 ¡Bienvenido a Next.js Books!',
  'toast.description':
    'Esta es una demostración de búsqueda, filtrado y paginación de 50.000 libros desde Postgres.',
  'toast.deploy': 'Despliega el tuyo',
};

export const MESSAGES: Record<Locale, Messages> = { pt, en, es };
