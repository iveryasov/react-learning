import { useState, createContext, useContext } from "react";

// Day 173
// Multilingual store (RU / EN)

const DICTIONARY = {
    ru: { title: "Магазин", price: "Цена:", buy: "Купить" },
    en: { title: "Store", price: "Price:", buy: "Buy" }
};

type Lang = "ru" | "en";

type LangContextType = {
    lang: Lang;
    toggleLang: () => void;
};

const LangContext = createContext<LangContextType | null>(null);

export const LangProvider = ({ children }: { children: React.ReactNode }) => {
    const [lang, setLang] = useState<Lang>("ru");

    const toggleLang = () => {
        setLang(lang === "ru" ? "en" : "ru");
    };

    return (
        <LangContext.Provider value={{ lang, toggleLang }}>
            {children}
        </LangContext.Provider>
    );
};

const useLang = () => {
    const context = useContext(LangContext);
    
    if (!context) throw new Error("Context is empty");
    
    return { texts: DICTIONARY[context.lang], toggleLang: context.toggleLang, lang: context.lang };
};

const Header = () => {
    const { texts, toggleLang, lang } = useLang();

    return (
        <div>
            <h2>
                {texts.title}
            </h2>
            <button onClick={toggleLang}>
                {lang === "en" ? "Язык: RU" : "Lang: EN"}
            </button>
        </div>
    );
};

type Product = {
    name: string;
    price: number;
};

type ProductCardProps = {
    product: Product;
};

const ProductCard = ({ product }: ProductCardProps) => {
    const { texts } = useLang();

    return (
        <div>
            <h3>
                {product.name}
            </h3>
            <p>
                {texts.price} ${product.price}
            </p>
            <button>
                {texts.buy}
            </button>
        </div>
    );
};

const Day173 = () => {
    const products = [
        { id: 1, name: "Laptop", price: 1000 }, 
        { id: 2, name: "Phone", price: 500 }
    ];

    return (
        <div>
            <h1>
                Multilingual store
            </h1>
            <LangProvider>
                <Header />
                {products.map(p => (
                    <ProductCard key={p.id} product={p} />
                ))}
            </LangProvider>
        </div>
    );
};

export default Day173;