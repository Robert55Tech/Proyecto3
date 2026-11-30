import { romanceProducts } from '../../modules/mangaProducts'
import MangaCatalog from './MangaCatalog'

const Romance = () => (
    <MangaCatalog
        heading='Mangas de Romance'
        description='Kaoru Hana wa Rin to Saku'
        products={romanceProducts}
        borderColor='#FF73F2'
    />
)

export default Romance
