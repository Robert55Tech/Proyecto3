export type MangaCategory = 'romance' | 'shonen'

export interface MangaProduct {
    id: number
    title: string
    price: number
    thumbnail: string
    category: MangaCategory
    series: string
    volume: number
}

export const romanceProducts: MangaProduct[] = Array.from({ length: 10 }, (_, index) => {
    const volume = index + 1

    return {
        id: 100 + volume,
        title: `Kaoru Hana wa Rin to Saku - Volumen ${volume}`,
        price: 16,
        thumbnail: `/mangas/romance/volumen${volume}.jpg`,
        category: 'romance',
        series: 'Kaoru Hana wa Rin to Saku',
        volume
    }
})

export const shonenProducts: MangaProduct[] = Array.from({ length: 5 }, (_, index) => {
    const volume = index + 1

    return {
        id: 200 + volume,
        title: `My Hero Academia - Volumen ${volume}`,
        price: 15,
        thumbnail: `/mangas/shonen/volumen${volume}-mha.jpg`,
        category: 'shonen',
        series: 'My Hero Academia',
        volume
    }
})

export const mangaProducts = [...romanceProducts, ...shonenProducts]

export const findMangaProduct = (id: string | undefined): MangaProduct | undefined => {
    if (!id || !/^\d+$/.test(id)) return undefined

    const productId = Number(id)
    return mangaProducts.find((product) => product.id === productId)
}
