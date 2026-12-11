import { useState, useEffect } from "react";
import { useDebounce } from "./hooks/useDebounce";

// Day 161
// Debounce of a complex object

interface FilterState {
    search: string;
    minPrice: number;
    maxPrice: number;
}

interface Product {
    id: number;
    title: string;
    price: number;
}

const DATABASE: Product[] = [
    { id: 1, title: "Laptop", price: 900 },
    { id: 2, title: "Smartphone", price: 400 },
    { id: 3, title: "Headphones", price: 150 },
    { id: 4, title: "Monitor", price: 300 },
    { id: 5, title: "Keyboard", price: 50 },
];

const fetchProducts = (filters: FilterState): Promise<Product[]> => {
    return new Promise((resolve) => {
        setTimeout(() => {
            const results = DATABASE.filter(item => {
                const matchSearch = item.title.toLowerCase().includes(filters.search.toLowerCase());
                const matchMin = item.price >= filters.minPrice;
                const matchMax = item.price <= filters.maxPrice;

                return matchSearch && matchMin && matchMax;
            });
            resolve(results);
        }, 1000);
    });
};

const Day161 = () => {
    const [filters, setFilters] = useState<FilterState>({ search: "", minPrice: 1, maxPrice: 1000 });
    const [results, setResults] = useState<Product[]>([]);
    const [isLoading, setIsLoading] = useState(false);

    const debouncedFilters = useDebounce<FilterState>(filters, 1000);

    useEffect(() => {
        const loadData = async () => {
            setIsLoading(true);

            const data = await fetchProducts(debouncedFilters);

            setResults(data);
            setIsLoading(false);
        };

        loadData();
    }, [debouncedFilters]);

    return (
        <div>
            <h1>
                Filter panel
            </h1>
            <div>
                <input 
                    type="text"
                    placeholder="Type title"
                    value={filters.search}
                    onChange={(e) => setFilters(prev => ({ ...prev, search: e.target.value }))}
                />
                <input 
                    type="number"
                    placeholder="Specify the min price"
                    value={filters.minPrice}
                    onChange={(e) => setFilters(prev => ({ ...prev, minPrice: Number(e.target.value) }))}
                />
                <input 
                    type="number"
                    placeholder="Specify the max price"
                    value={filters.maxPrice}
                    onChange={(e) => setFilters(prev => ({ ...prev, maxPrice: Number(e.target.value) }))}
                />
            </div>
            {isLoading ? (
                <p>Loading products...</p>
            ) : results.length === 0 ? (
                <p>Nothing found</p>
            ) : (
                <ul>
                    {results.map((item) => (
                        <li key={item.id}>
                            {item.id}. {item.title} - {item.price}
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
};

export default Day161;