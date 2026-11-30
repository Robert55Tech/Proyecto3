import {
    Alert,
    AlertIcon,
    Box,
    Button,
    FormControl,
    FormLabel,
    Heading,
    IconButton,
    Input,
    InputGroup,
    InputRightElement,
    Link as ChakraLink,
    Text,
    VStack
} from '@chakra-ui/react'
import { useState, type SyntheticEvent } from 'react'
import { FiEye, FiEyeOff } from 'react-icons/fi'
import { Link as RouterLink, useLocation, useNavigate } from 'react-router-dom'
import type { AppUser } from '../../modules/user'
import { Paths } from '../../router/paths'
import { useUser } from '../../shared/hooks/useUser'

const isAppUser = (value: unknown): value is AppUser =>
    typeof value === 'object'
    && value !== null
    && 'id' in value
    && typeof value.id === 'string'
    && 'username' in value
    && typeof value.username === 'string'

const inputStyles = {
    borderWidth: '2px',
    borderColor: 'blue.100',
    bg: 'white',
    _hover: { borderColor: 'blue.200' },
    _focusVisible: {
        borderColor: 'blue.400',
        boxShadow: '0 0 0 1px var(--chakra-colors-blue-400)'
    }
}

const Register = () => {
    const { setUser } = useUser()
    const { pathname } = useLocation()
    const navigate = useNavigate()
    const isRegistering = pathname === Paths.register
    const [error, setError] = useState('')
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [showPassword, setShowPassword] = useState(false)

    const handleSubmit = async (e: SyntheticEvent<HTMLFormElement>) => {
        e.preventDefault()
        setError('')

        const formData = new FormData(e.currentTarget)
        const username = String(formData.get('username') ?? '').trim()
        const password = String(formData.get('password') ?? '')
        const confirmPassword = String(formData.get('confirmPassword') ?? '')

        if (!username || !password || (isRegistering && !confirmPassword)) {
            setError(!username
                ? 'Ingresa tu usuario.'
                : !password
                    ? 'Ingresa tu contraseña.'
                    : 'Confirma tu contraseña.')
            return
        }

        if (isRegistering && password.length < 8) {
            setError('La contraseña debe tener al menos 8 caracteres.')
            return
        }

        if (isRegistering && password !== confirmPassword) {
            setError('Las contraseñas no coinciden.')
            return
        }

        setIsSubmitting(true)

        try {
            const response = await fetch(`/api/auth/${isRegistering ? 'register' : 'login'}`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ username, password })
            })
            const result: unknown = await response.json()

            if (!response.ok) {
                const message = typeof result === 'object'
                    && result !== null
                    && 'message' in result
                    && typeof result.message === 'string'
                    ? result.message
                    : isRegistering ? 'No se pudo crear la cuenta.' : 'No se pudo iniciar sesión.'
                setError(message)
                return
            }

            if (!isAppUser(result)) {
                setError('El servidor devolvió una respuesta inválida.')
                return
            }

            setUser(result)
            navigate(Paths.home)
        } catch {
            setError(isRegistering
                ? 'No se pudo conectar con el servicio de registro.'
                : 'No se pudo conectar con el servicio de inicio de sesión.')
        } finally {
            setIsSubmitting(false)
        }
    }

    const passwordToggle = (
        <InputRightElement>
            <IconButton
                aria-label={showPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'}
                icon={showPassword ? <FiEyeOff /> : <FiEye />}
                onClick={() => setShowPassword((prev) => !prev)}
                size='sm'
                variant='ghost'
                color='blue.600'
            />
        </InputRightElement>
    )

    return (
        <Box
            minH='100dvh'
            display='flex'
            flexDirection='column'
            alignItems='center'
            justifyContent='center'
            gap={4}
            px={4}
            py={8}
            bgImage="url('/assets/wallpaper-login.jpg')"
            bgPosition='center'
            bgRepeat='no-repeat'
            bgSize='cover'
        >
            <Box
                w='full'
                maxW='380px'
                bg='whiteAlpha.900'
                backdropFilter='blur(8px)'
                border='1px solid'
                borderColor='whiteAlpha.800'
                borderRadius='2xl'
                boxShadow='0 16px 48px rgba(5, 20, 60, 0.45)'
                overflow='hidden'
            >
                {/* Franja de acento: azul Roxy -> rojo Eris */}
                <Box h='6px' bgGradient='linear(to-r, blue.300, blue.500, red.400)' />

                <VStack align='stretch' spacing={6} p={{ base: 6, md: 8 }}>
                    <VStack spacing={1}>
                        <Text
                            fontSize='sm'
                            fontWeight='bold'
                            letterSpacing='0.12em'
                            textTransform='uppercase'
                            color='blue.600'
                        >
                            Hana <Box as='span' color='red.500'>Books</Box>
                        </Text>
                        <Heading as='h1' size='lg' textAlign='center' color='gray.800'>
                            {isRegistering ? 'Crea tu cuenta' : 'Bienvenido de vuelta'}
                        </Heading>
                        <Text color='gray.600' fontSize='sm' textAlign='center'>
                            {isRegistering
                                ? 'Únete y empieza tu colección.'
                                : 'Inicia sesión para continuar tu compra.'}
                        </Text>
                    </VStack>

                    {error && (
                        <Alert status='error' borderRadius='lg' fontSize='sm' role='alert'>
                            <AlertIcon />
                            {error}
                        </Alert>
                    )}

                    <form onSubmit={handleSubmit}>
                        <VStack align='stretch' spacing={5}>
                            <FormControl>
                                <FormLabel fontWeight='semibold' color='gray.700'>Usuario</FormLabel>
                                <Input
                                    name='username'
                                    type='text'
                                    autoComplete='username'
                                    {...inputStyles}
                                />
                            </FormControl>

                            <FormControl>
                                <FormLabel fontWeight='semibold' color='gray.700'>Contraseña</FormLabel>
                                <InputGroup>
                                    <Input
                                        name='password'
                                        type={showPassword ? 'text' : 'password'}
                                        autoComplete={isRegistering ? 'new-password' : 'current-password'}
                                        {...inputStyles}
                                    />
                                    {passwordToggle}
                                </InputGroup>
                            </FormControl>

                            {isRegistering && (
                                <FormControl>
                                    <FormLabel fontWeight='semibold' color='gray.700'>Confirmar contraseña</FormLabel>
                                    <InputGroup>
                                        <Input
                                            name='confirmPassword'
                                            type={showPassword ? 'text' : 'password'}
                                            autoComplete='new-password'
                                            {...inputStyles}
                                        />
                                        {passwordToggle}
                                    </InputGroup>
                                </FormControl>
                            )}

                            <Button
                                w='full'
                                colorScheme='blue'
                                borderRadius='full'
                                type='submit'
                                boxShadow='md'
                                _hover={{ transform: 'translateY(-2px)', boxShadow: 'lg' }}
                                transition='all 0.2s'
                                isLoading={isSubmitting}
                                loadingText={isRegistering ? 'Creando cuenta' : 'Ingresando'}
                            >
                                {isRegistering ? 'Registrarme' : 'Ingresar'}
                            </Button>
                        </VStack>
                    </form>

                    <Text fontSize='sm' textAlign='center' color='gray.600'>
                        {isRegistering ? '¿Ya tienes cuenta? ' : '¿No tienes cuenta? '}
                        <ChakraLink
                            as={RouterLink}
                            to={isRegistering ? Paths.login : Paths.register}
                            color='red.500'
                            fontWeight='bold'
                            _hover={{ color: 'red.600', textDecoration: 'underline' }}
                        >
                            {isRegistering ? 'Inicia sesión' : 'Regístrate'}
                        </ChakraLink>
                    </Text>
                </VStack>
            </Box>

            <ChakraLink
                as={RouterLink}
                to={Paths.home}
                color='white'
                fontSize='sm'
                fontWeight='semibold'
                textShadow='0 1px 6px rgba(0, 0, 0, 0.7)'
                _hover={{ textDecoration: 'underline' }}
            >
                ← Volver a la tienda
            </ChakraLink>
        </Box>
    )
}

export default Register