import type { PropsWithChildren } from 'react'
import Nav from '../components/nav/Nav'

const BaseLayout = ({ children }: PropsWithChildren) => {
    return (
        <>
            <Nav />
            {children}
        </>
    )
}

export default BaseLayout