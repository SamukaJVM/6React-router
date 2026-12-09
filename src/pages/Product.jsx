import { Link, useParams } from "react-router-dom";
import { useFetch } from "../hooks/useFetch";

const Product = () => {
    //4  - rota dinamica
    const { id } = useParams();

    //5 - carregamento de dados
    const url = "http://localhost:3000/products/" + id;

    const { data: product, loading, error } = useFetch(url);

    return (
        <>
            <p>ID do produto: {id}</p>
            {loading && <p>Carregando produto...</p>}
            {error && <p>Ocorreu um erro...</p>}
            {product && (
                <>
                    <h2>{product.name}</h2>
                    <p>R$: {product.price}</p>
                    {/* 6 - nested routes */}
                    <Link to={`/products/${product.id}/info`}>Mais informações</Link>
                </>
            )}
        </>
    );
};

export default Product;