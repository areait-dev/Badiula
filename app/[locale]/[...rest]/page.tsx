import { notFound } from 'next/navigation';
import { setRequestLocale } from 'next-intl/server';

// Raccoglie gli indirizzi inesistenti sotto /it e /en, così compare la pagina
// not-found.tsx nella lingua giusta invece di quella predefinita di Next.
// Sta fuori dal gruppo (sito): sotto un loading.tsx la risposta partirebbe con
// stato 200 prima di sapere che la pagina non esiste.
export default function PaginaInesistente({ params }: { params: { locale: string } }) {
  setRequestLocale(params.locale);
  notFound();
}
