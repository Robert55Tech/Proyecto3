import { shonenProducts } from '../../modules/mangaProducts'
import MangaCatalog from './MangaCatalog'

const Shonen = () => (
    <MangaCatalog
        heading='Mangas Shonen'
        description='My Hero Academia'
        products={shonenProducts}
        borderColor='#369BE0'
    />
)

export default Shonen
