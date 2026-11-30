import { Badge, Breadcrumb, BreadcrumbItem, BreadcrumbLink, Button, Container, Heading, HStack, Image, Text, VStack } from '@chakra-ui/react'
import { Link as RouterLink, useParams } from 'react-router-dom'
import { toast } from 'sonner'
import { findMangaProduct } from '../../modules/mangaProducts'
import BaseLayout from '../../shared/layout/BaseLayout'
import { IoIosArrowForward } from 'react-icons/io'
import { Paths } from '../../router/paths'
import { useCartStore } from '../../shared/store/useCartStore'

const SingleProduct = () => {
    const { id } = useParams()
    const product = findMangaProduct(id)
    const { addItem } = useCartStore()

    if (!product) {
        return (
            <BaseLayout>
                <Container maxW='5xl' py={12}>
                    <VStack align='start' spacing={4}>
                        <Heading as='h1'>Manga no encontrado</Heading>
                        <Text color='gray.600'>El volumen solicitado no está disponible en el catálogo.</Text>
                        <Button as={RouterLink} to={Paths.products} colorScheme='pink'>
                            Volver al catálogo
                        </Button>
                    </VStack>
                </Container>
            </BaseLayout>
        )
    }

    return (
        <BaseLayout>
            <Container maxW='6xl' py={10}>
                <Breadcrumb spacing='8px' separator={<IoIosArrowForward />}>
                    <BreadcrumbItem>
                        <BreadcrumbLink as={RouterLink} to={Paths.home}>Inicio</BreadcrumbLink>
                    </BreadcrumbItem>
                    <BreadcrumbItem>
                        <BreadcrumbLink as={RouterLink} to={Paths.products}>Catálogo</BreadcrumbLink>
                    </BreadcrumbItem>
                    <BreadcrumbItem>
                        <BreadcrumbLink as={RouterLink} to={Paths[product.category]}>
                            {product.category === 'romance' ? 'Romance' : 'Shonen'}
                        </BreadcrumbLink>
                    </BreadcrumbItem>
                    <BreadcrumbItem isCurrentPage>
                        <BreadcrumbLink>{product.title}</BreadcrumbLink>
                    </BreadcrumbItem>
                </Breadcrumb>

                <HStack align='start' spacing={12} mt={8}>
                    <Image
                        src={product.thumbnail}
                        alt={product.title}
                        w={360}
                        h={500}
                        objectFit='contain'
                        borderRadius='lg'
                        boxShadow='lg'
                    />
                    <VStack align='start' spacing={5} pt={4}>
                        <Badge colorScheme={product.category === 'romance' ? 'pink' : 'blue'}>
                            {product.category === 'romance' ? 'Romance' : 'Shonen'}
                        </Badge>
                        <Heading as='h1' size='xl'>{product.title}</Heading>
                        <Text color='gray.600'>{product.series} · Volumen {product.volume}</Text>
                        <Text fontSize='3xl' fontWeight='bold'>
                            $ {product.price.toFixed(2)} USD
                        </Text>
                        <Button
                            colorScheme='pink'
                            onClick={() => {
                                addItem(product)
                                toast.success('Se agregó el producto al carrito.')
                            }}
                        >
                            Agregar al carrito
                        </Button>
                    </VStack>
                </HStack>
            </Container>
        </BaseLayout>
    )
}

export default SingleProduct