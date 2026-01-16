import { Outlet } from "react-router-dom";
import { Header, Footer } from "../components/index.js";

function MainLayout() {
    return (
        <div className="bg-black text-white min-h-screen flex flex-col">
            <Header />

            <main className="flex-1">
                <Outlet />
            </main>

            <Footer />
        </div>
    )
}

export default MainLayout;
