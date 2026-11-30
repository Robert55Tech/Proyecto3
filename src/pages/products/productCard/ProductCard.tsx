import { Button, HStack, Image, Link, Text, VStack } from '@chakra-ui/react'
import { Link as RouterLink } from 'react-router-dom'
import { Paths } from '../../../router/paths'
import { useCartStore } from '../../../shared/store/useCartStore'
import { toast } from 'sonner'
import type { MangaProduct } from '../../../modules/mangaProducts'

interface ProductsCardProps {
    product: MangaProduct
}

const ProductsCard = ({ product }: ProductsCardProps) => {
    const { addItem } = useCartStore()
    const detailsPath = `${Paths.products}/${product.id}`

    const addProduct = () => {
        addItem(product)
        toast.success('Se agregó el producto')
    }

    return (
        <HStack justifyContent='center'>
            <VStack w={250} align='start' boxShadow='0 0 10px gray' borderRadius='20px' p='2em'>
                <Link as={RouterLink} to={detailsPath} alignSelf='center'>
                    <Image
                        w={200}
                        h={280}
                        objectFit='contain'
                        src={product.thumbnail}
                        alt={product.title}
                    />
                </Link>

                <Link as={RouterLink} to={detailsPath} fontSize='lg' color='gray.800' _hover={{ color: 'pink.600' }}>
                    {product.title}
                </Link>
                <Text fontSize='xl' fontWeight='bold'>$ {product.price.toFixed(2)} USD</Text>
                <Button w='100%' colorScheme='teal' variant='outline' onClick={addProduct}>Agregar al carrito</Button>
            </VStack>
        </HStack>
    )
}

export default ProductsCard