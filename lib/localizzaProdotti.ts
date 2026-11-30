import { getTranslations } from 'next-intl/server';
import type { Prodotto } from '@/lib/mock/prodotti';

/** Testi dei prodotti dello shop nella lingua richiesta (prezzi e immagini restano nei dati). */
export async function localizzaProdotti(prodotti: Prodotto[], locale: string): Promise<Prodotto[]> {
  const t = await getTranslations({ locale, namespace: 'shopCatalog' });
  return prodotti.map((p) => ({
    ...p,
    nome: t(`products.${p.id}.name`),
    sottotitolo: t(`products.${p.id}.subtitle`),
    descrizioneBreve: t(`products.${p.id}.description`),
    badge: p.badge && t(`badges.${p.badge}`),
    varianti: p.varianti.map((v) => ({ ...v, etichetta: t(`formats.${v.etichetta}`) })),
  }));
}
