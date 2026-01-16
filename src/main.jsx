import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { createBrowserRouter, createRoutesFromElements, Route, RouterProvider } from 'react-router-dom'
import { HomePage, LoginPage, ProductsPage, RegisterPage } from "./pages/index.js";
import { AuthLayout, MainLayout } from './layout/index.js'

const router = createBrowserRouter(
    createRoutesFromElements(
        <>
            {/* Routes with header + footer */}
            <Route element={<MainLayout />}>
                <Route path='/' element={<HomePage />} />
                <Route path='/products' element={<ProductsPage />} />
            </Route>

            {/* Routes without header + footer */}
            <Route element={<AuthLayout />}>
                <Route path='/login' element={<LoginPage />} />
                <Route path='/register' element={<RegisterPage />} />
            </Route>
        </>
    )
);

createRoot(document.getElementById('root')).render(
    <StrictMode>
        <RouterProvider router={router}/>
    </StrictMode>,
)
