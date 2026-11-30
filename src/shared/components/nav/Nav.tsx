import { Link } from 'react-router-dom'
import './nav.css'
import { Paths } from '../../../router/paths'
import { Button, Menu, MenuButton, MenuItem, MenuList, useDisclosure } from '@chakra-ui/react'
import { useUser } from '../../hooks/useUser'
import { FiChevronDown, FiShoppingCart } from 'react-icons/fi'
import CartDrawer from '../cartDrawer/CartDrawer'

const Nav = () => {
    const { user, logout } = useUser()
    const logeado = Boolean(user)
    const { isOpen, onOpen, onClose } = useDisclosure()

    return (
        <nav>
            <div id='nav-container'>
                <Link to='/'>
                    <h3>Hana Books{user ? ` - ${user.username}` : ''}</h3>
                </Link>

                <div id='links'>
                    <Menu>
                        <MenuButton as={Button} variant='ghost' size='sm' rightIcon={<FiChevronDown />}>
                            Categorías
                        </MenuButton>
                        <MenuList>
                            <MenuItem as={Link} to={Paths.products}>Todo el catálogo</MenuItem>
                            <MenuItem as={Link} to={Paths.romance}>Romance</MenuItem>
                            <MenuItem as={Link} to={Paths.shonen}>Shonen</MenuItem>
                        </MenuList>
                    </Menu>
                    {!logeado && (
                        <>
                            <Button as={Link} to={Paths.register} size='sm' colorScheme='pink' variant='outline'>
                                Registro
                            </Button>
                            <Button as={Link} to={Paths.login} size='sm' colorScheme='pink'>
                                Login
                            </Button>
                        </>
                    )}

                    <Button
                        aria-label='Abrir carrito'
                        onClick={onOpen}
                        size='sm'
                        colorScheme='pink'
                        variant='ghost'
                    >
                        <FiShoppingCart />
                    </Button>

                    {
                        logeado && <Button onClick={logout} size='sm' colorScheme='pink' variant='outline'>Cerrar sesión</Button>
                    }

                    <CartDrawer isOpen={isOpen} onClose={onClose} />
                </div>
            </div>
        </nav>
    )
}

export default Nav