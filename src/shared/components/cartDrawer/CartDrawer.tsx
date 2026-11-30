import { Button, ButtonGroup, Drawer, DrawerBody, DrawerCloseButton, DrawerContent, DrawerFooter, DrawerHeader, DrawerOverlay, HStack, Image, Text, VStack } from '@chakra-ui/react'
import { useCartStore } from '../../store/useCartStore'
import { MdOutlineRemoveShoppingCart } from 'react-icons/md'
import { FiTrash } from 'react-icons/fi'
import { toast } from 'sonner'

interface CartDrawerProps {
    isOpen: boolean
    onClose: () => void
}

const CartDrawer = ({ isOpen, onClose }: CartDrawerProps) => {
    const { items, removeItem, clear, increase, decrease } = useCartStore()

    const completePurchase = () => {
        clear()
        onClose()
        toast.success('¡Compra exitosa! El carrito quedó vacío.')
    }

    return (
        <Drawer size='sm'
            isOpen={isOpen}
            placement='right'
            onClose={onClose}
        >
            <DrawerOverlay />
            <DrawerContent bgGradient='linear(to-b, pink.100, white 75%)'>
                <DrawerCloseButton />
                <DrawerHeader>Lista de productos</DrawerHeader>

                <DrawerBody>
                    {
                        items.length == 0 ? <VStack h='100%' justifyContent='center'>
                            <MdOutlineRemoveShoppingCart fontSize={160} />
                            <Text fontSize='3xl'>Lista vacía</Text>
                        </VStack> :

                            <VStack gap='2em'>
                                {
                                    items.map((i) => <HStack key={i.id} w='100%' justifyContent='space-between' p='10px' borderRadius={10} boxShadow='0 0 40px -30px black'>
                                        <HStack>
                                            <Image src={i.thumbnail} w={100} />
                                            <VStack align='start'>
                                                <Text>{i.title}</Text>
                                                <VStack align='start' gap={0}>
                                                    <Text fontSize='small' color='gray.500'>Precio x Unidad: $ {i.price}</Text>
                                                    <Text fontSize='small' fontWeight='bold' color='#5DB090'>Precio Total: $ {(i.price * i.quantity).toFixed(2)}</Text>
                                                </VStack>
                                                <HStack>
                                                    <Button size='sm' onClick={() => decrease(i.id)}>-</Button>
                                                    <Text>{i.quantity}</Text>
                                                    <Button size='sm' onClick={() => increase(i.id)}>+</Button>
                                                </HStack>
                                            </VStack>
                                        </HStack>
                                        <Button colorScheme='red' variant='outline' onClick={() => removeItem(i.id)}>
                                            <FiTrash />
                                        </Button>
                                    </HStack>)
                                }
                            </VStack>
                    }
                </DrawerBody>

                <DrawerFooter justifyContent='center'>
                    <ButtonGroup>
                        {
                            items.length != 0 && <Button size='sm' variant='outline' onClick={clear}>
                                Vaciar
                            </Button>
                        }
                        <Button size='sm' variant='outline' onClick={onClose}>
                            Cancel
                        </Button>
                        {
                            items.length != 0 && <Button size='sm' colorScheme='green' onClick={completePurchase}>Comprar</Button>
                        }
                    </ButtonGroup>
                </DrawerFooter>
            </DrawerContent>
        </Drawer>
    )
}

export default CartDrawer