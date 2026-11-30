import { beforeEach, describe, expect, it } from 'vitest'
import { useCartStore } from '../src/shared/store/useCartStore'

const product = {
    id: 101,
    title: 'Kaoru Hana wa Rin to Saku - Volumen 1',
    price: 16,
    thumbnail: '/mangas/romance/volumen1.jpg'
}

describe('cart store', () => {
    beforeEach(() => {
        useCartStore.setState({ items: [] })
    })

    it('adds products and increments the quantity when added again', () => {
        const { addItem } = useCartStore.getState()

        addItem(product)
        addItem(product)

        expect(useCartStore.getState().items).toEqual([{ ...product, quantity: 2 }])
    })

    it('decreases quantity and removes an item when it reaches zero', () => {
        const { addItem, decrease } = useCartStore.getState()

        addItem(product)
        decrease(product.id)

        expect(useCartStore.getState().items).toEqual([])
    })

    it('removes a selected product and clears the cart', () => {
        const { addItem, removeItem, clear } = useCartStore.getState()
        addItem(product)
        addItem({ ...product, id: 201, title: 'My Hero Academia - Volumen 1', price: 15 })

        removeItem(product.id)
        expect(useCartStore.getState().items).toHaveLength(1)

        clear()
        expect(useCartStore.getState().items).toEqual([])
    })
})
