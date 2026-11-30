import { Box, Heading, HStack, Text } from '@chakra-ui/react'
import type { MangaProduct } from '../../modules/mangaProducts'
import BaseLayout from '../../shared/layout/BaseLayout'
import ProductsCard from './productCard/ProductCard'

interface MangaCatalogProps {
    heading: string
    description: string
    products: MangaProduct[]
    borderColor?: string
}

const MangaCatalog = ({ heading, description, products, borderColor = '#D446C8' }: MangaCatalogProps) => {
    return (
        <BaseLayout>
            <Box as='header' px={{ base: 4, md: 8 }} pt={6} pb={2}>
                <Heading
                    as='h1'
                    fontSize={{ base: '2xl', md: '3xl' }}
                    fontWeight='bold'
                    borderLeft='4px solid'
                    borderColor={borderColor}
                    pl={3}
                >
                    {heading}
                </Heading>
                <Text color='#b1b1b1' mt={1} pl={4}>
                    {description} · {products.length} volúmenes
                </Text>
            </Box>

            <HStack flexWrap='wrap' gap='2em' px={{ base: 4, md: 8 }} py={4}>
                {products.map((product) => <ProductsCard key={product.id} product={product} />)}
            </HStack>
        </BaseLayout>
    )
}

export default MangaCatalog
