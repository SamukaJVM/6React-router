import "./Home.css";
import { useFetch } from "../hooks/useFetch";

const Home = () => {
    // - carregamento de dados
    const url = "http://localhost:3000/products";

    const { data: items, loading, error } = useFetch(url);

    return (
        <>
            <h1>Produtos</h1>
            {loading && <p>Carregando dados...</p>}
            {error && <p>{error}</p>}
            <ul className="products">
                {items &&
                    items.map((product) => (
                        <li key={product.id}>
                            <h2>{product.name}</h2>
                            <p>R$: {product.price}</p>
                        </li>
                    ))}
            </ul>
        </>
    );
};

export default Home;