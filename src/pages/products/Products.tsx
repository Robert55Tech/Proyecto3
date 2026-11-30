import { Box, Button, Container, Heading, HStack, Image, SimpleGrid, Text, VStack } from '@chakra-ui/react'
import { Link as RouterLink } from 'react-router-dom'
import { Paths } from '../../router/paths'
import BaseLayout from '../../shared/layout/BaseLayout'

interface CategoryCardProps {
    to: string
    title: string
    subtitle: string
    covers: string[]
    bg: string
    color: string
    hoverBg: string
    overlay: string
    hoverImage: string
}

const CategoryCard = ({ to, title, subtitle, covers, bg, color, hoverBg, overlay, hoverImage }: CategoryCardProps) => (
    <Button
        as={RouterLink}
        to={to}
        h={{ base: '180px', md: '240px' }}
        whiteSpace='normal'
        bg={bg}
        color={color}
        borderRadius='2xl'
        boxShadow='md'
        transition='all 0.2s'
        _hover={{
            bg: hoverBg,
            bgImage: `linear-gradient(${overlay}, ${overlay}), url("${hoverImage}")`,
            bgPosition: 'center',
            bgSize: 'cover',
            transform: 'translateY(-4px)',
            boxShadow: 'xl'
        }}
    >
        <HStack spacing={{ base: 4, md: 8 }} px={{ base: 2, md: 6 }}>
            {/* Portadas apiladas */}
            <Box position='relative' w={{ base: '90px', md: '130px' }} h={{ base: '130px', md: '180px' }} flexShrink={0}>
                {covers.map((src, i) => (
                    <Image
                        key={src}
                        src={src}
                        alt=''
                        position='absolute'
                        top={0}
                        left={`${i * 22}%`}
                        w='70%'
                        h='100%'
                        objectFit='cover'
                        borderRadius='md'
                        boxShadow='lg'
                        transform={`rotate(${(i - 1) * 7}deg)`}
                        zIndex={i}
                    />
                ))}
            </Box>

            <VStack align='start' spacing={2}>
                <Text fontSize={{ base: '2xl', md: '4xl' }} fontWeight='bold'>{title}</Text>
                <Text fontSize={{ base: 'sm', md: 'lg' }} fontWeight='normal' textAlign='left'>{subtitle}</Text>
                <Text fontSize='sm' fontWeight='bold' mt={1}>Ver volúmenes →</Text>
            </VStack>
        </HStack>
    </Button>
)

const Products = () => {
    return (
        <BaseLayout>
            <Container maxW='5xl' px={{ base: 4, md: 8 }}>
                <Box as='header' pt={6} pb={2}>
                    <Heading
                        as='h1'
                        fontSize={{ base: '2xl', md: '3xl' }}
                        fontWeight='bold'
                        borderLeft='4px solid'
                        borderColor='#D446C8'
                        pl={3}
                    >
                        Explora nuestros mangas
                    </Heading>
                    <Text color='#b1b1b1' mt={1} pl={4}>
                        Elige una categoría para ver los volúmenes disponibles.
                    </Text>
                </Box>

                <SimpleGrid columns={{ base: 1, md: 2 }} spacing={6} py={8}>
                    <CategoryCard
                        to={Paths.romance}
                        title='Romance'
                        subtitle='Kaoru Hana wa Rin to Saku · 10 volúmenes'
                        covers={['/mangas/romance/volumen1.jpg', '/mangas/romance/volumen2.jpg', '/mangas/romance/volumen3.jpg']}
                        bg='pink.50'
                        color='pink.900'
                        hoverBg='pink.100'
                        overlay='rgba(255, 238, 246, 0.78)'
                        hoverImage='/mangas/catg/romance.jpg'
                    />
                    <CategoryCard
                        to={Paths.shonen}
                        title='Shonen'
                        subtitle='My Hero Academia · 5 volúmenes'
                        covers={['/mangas/shonen/volumen1-mha.jpg', '/mangas/shonen/volumen2-mha.jpg', '/mangas/shonen/volumen3-mha.jpg']}
                        bg='blue.50'
                        color='blue.900'
                        hoverBg='blue.100'
                        overlay='rgba(235, 246, 255, 0.78)'
                        hoverImage='/mangas/catg/shonen.jpg'
                    />
                </SimpleGrid>
            </Container>
        </BaseLayout>
    )
}

export default Products