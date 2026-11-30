import { Badge, Box, Button, Container, Flex, Heading, Image, Text, VStack } from '@chakra-ui/react'
import { Link as RouterLink } from 'react-router-dom'
import { Paths } from '../../router/paths'
import BaseLayout from '../../shared/layout/BaseLayout'

const Home = () => {
    return (
        <BaseLayout>
            <Box bg='#fff7fa' minH='70vh'>
                <Container maxW='6xl' py={{ base: 8, md: 14 }}>
                    <Flex
                        bg='white'
                        borderRadius='2xl'
                        boxShadow='0 10px 30px rgba(214, 86, 138, 0.18)'
                        direction={{ base: 'column', md: 'row' }}
                        overflow='hidden'
                    >
                        <VStack
                            align='start'
                            flex='1'
                            justify='center'
                            p={{ base: 6, md: 12 }}
                            spacing={5}
                        >
                            <Badge colorScheme='pink' px={3} py={1} rounded='full'>
                                🔥 Lo más vendido
                            </Badge>
                            <Heading as='h1' size={{ base: 'xl', md: '2xl' }} color='gray.800'>
                                El manga que{' '}
                                <Box as='span' color='pink.400'>
                                    todos piden
                                </Box>
                            </Heading>
                            <Text color='gray.600' fontSize={{ base: 'md', md: 'lg' }}>
                                Kaoru Hana wa Rin to Saku es la serie más pedida de Hana Books. Empieza por el
                                Volumen 1 y llévatelo hoy.
                            </Text>
                            <Button
                                as={RouterLink}
                                colorScheme='pink'
                                size='lg'
                                to={Paths.romance}
                                boxShadow='md'
                                _hover={{ transform: 'translateY(-2px)', boxShadow: 'lg' }}
                                transition='all 0.2s'
                            >
                                Ver los 10 volúmenes →
                            </Button>
                        </VStack>

                        <Flex
                            align='center'
                            bgGradient='linear(to-br, pink.50, pink.200)'
                            flex='1'
                            justify='center'
                            minH={{ base: '360px', md: '560px' }}
                            p={8}
                        >
                            <Image
                                alt='Portada de La nobleza de las flores, volumen 1'
                                borderRadius='md'
                                width={{ base: '220px', md: '320px' }}
                                maxH={{ base: '320px', md: '500px' }}
                                objectFit='contain'
                                src='/mangas/romance/volumen1.jpg'
                                shadow='2xl'
                                transform='rotate(3deg)'
                                transition='transform 0.3s'
                                _hover={{ transform: 'rotate(0deg) scale(1.03)' }}
                            />
                        </Flex>
                    </Flex>
                </Container>
            </Box>
        </BaseLayout>
    )
}

export default Home
