import { Outlet } from "react-router-dom"

// components
import Navbar from '../components/Navbar'

function MainLayout() {
    return (
        <>
            {/* HEADER */}
            <Navbar />
            {/* Main */}
            <main>
                <Outlet />
            </main>
            {/* FOOTER */}
        </>
    )
}

export default MainLayout