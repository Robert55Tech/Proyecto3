import { describe, expect, it } from 'vitest'
import { findMangaProduct, mangaProducts, romanceProducts, shonenProducts } from '../src/modules/mangaProducts'

describe('manga catalog data', () => {
    it('contains ten romance and five shonen volumes with unique IDs', () => {
        const ids = mangaProducts.map((product) => product.id)

        expect(romanceProducts).toHaveLength(10)
        expect(shonenProducts).toHaveLength(5)
        expect(new Set(ids).size).toBe(ids.length)
    })

    it('finds a manga by its catalog route ID', () => {
        expect(findMangaProduct('101')).toMatchObject({
            title: 'Kaoru Hana wa Rin to Saku - Volumen 1',
            category: 'romance',
            thumbnail: '/mangas/romance/volumen1.jpg'
        })
        expect(findMangaProduct('205')).toMatchObject({
            title: 'My Hero Academia - Volumen 5',
            category: 'shonen',
            thumbnail: '/mangas/shonen/volumen5-mha.jpg'
        })
    })

    it('returns no product for an invalid or unknown ID', () => {
        expect(findMangaProduct(undefined)).toBeUndefined()
        expect(findMangaProduct('abc')).toBeUndefined()
        expect(findMangaProduct('999')).toBeUndefined()
    })
})
