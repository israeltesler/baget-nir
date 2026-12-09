import type { ChainId, Product } from '../types'
import { PRODUCTS } from './products'

/** Per-chain promo overrides (white-label catalog feel). */
const PROMO_BY_CHAIN: Record<
  ChainId,
  Partial<Record<string, string | undefined>>
> = {
  gefen: {
    p1: 'טרי מהשדה · 2 ב־20 ₪',
    p3: 'פירות העונה',
    p6: undefined,
  },
  kehulim: {
    p9: 'כחולים דיל · 6 ב־50 ₪',
    p10: '2+1 על משקאות',
    p8: 'מבצע השבוע',
    p1: undefined,
  },
  'sel-hazahav': {
    p4: 'אפייה טרייה כל בוקר',
    p5: 'מארז משפחתי',
    p14: 'סל הזהב · משלוח חינם מעל 150 ₪',
    p11: undefined,
  },
}

export const CHAIN_BANNER: Record<ChainId, { title: string; subtitle: string }> =
  {
    gefen: {
      title: 'ירקות ופירות מהטובים בארץ',
      subtitle: '10% על מחלקת פירות וירקות השבוע',
    },
    kehulim: {
      title: 'מבצעי כחולים — השבוע בלבד',
      subtitle: '2+1 על משקאות קלה · חיסכון עד 30%',
    },
    'sel-hazahav': {
      title: 'מאפייה ומוצרי בית במחיר משפחתי',
      subtitle: 'חלה + שוקולד במחיר מיוחד ללקוחות סל הזהב',
    },
  }

export function productsForChain(chainId: ChainId): Product[] {
  const overrides = PROMO_BY_CHAIN[chainId]
  return PRODUCTS.map((p) => {
    if (!(p.id in overrides)) return p
    const promo = overrides[p.id]
    if (promo === undefined) {
      const { promo: _removed, ...rest } = p
      return rest as Product
    }
    return { ...p, promo }
  })
}