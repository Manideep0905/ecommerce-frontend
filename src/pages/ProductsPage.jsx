import axios from "axios";
import { API_BASE_URL } from "../util.js";
import { useState, useEffect } from "react";
import { Spinner } from "../components/index.js";

function ProductsPage() {

    const [productsArr, setProductsArr] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchProducts = async() => {
        try {
            const response = await axios.get(`${API_BASE_URL}/user/products`);
            setProductsArr(response.data);
        }
        catch (error) {
            console.error("Error while fetching products", error);
        }
    }

    useEffect(() => {
        fetchProducts();
        setLoading(false);
    }, []);

    if (loading) return <Spinner />

    return (
        <div className="bg-white dark:bg-gray-700">
            <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6 sm:py-24 lg:max-w-7xl lg:px-8">
                <h2 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
                    All products
                </h2>

                <div className="mt-6 grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4 xl:gap-x-8">

                    {
                        productsArr.map((product, index) => (
                            <div key={index} className="group relative">
                                <img
                                    src="https://placehold.co/200x300"
                                    alt="Front of men's Basic Tee in black."
                                    className="aspect-square w-full rounded-md bg-gray-200 object-cover group-hover:opacity-75 lg:aspect-auto lg:h-80"
                                />
                                <div className="mt-4 flex justify-between">
                                    <div>
                                        <h3 className="text-xl text-gray-700 dark:text-white">
                                            <a href="#">
                                                <span aria-hidden="true" className="absolute inset-0"></span>
                                                {product.product_name}
                                            </a>
                                        </h3>
                                        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">Black</p>
                                    </div>
                                    <p className="text-lg font-medium text-gray-900 dark:text-white">₹ {product.base_price}</p>
                                </div>
                            </div>
                        ))
                    }
                </div>
            </div>
        </div>
    );
}

export default ProductsPage;
