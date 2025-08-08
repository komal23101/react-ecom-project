import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

function ProductDetail ()
{
    const {id}=useParams();
    const [product,setProduct]=useState({});

    const fetchProduct =()=>{

        fetch(`https://dummyjson.com/products/${id}`)
        .then(resp =>resp.json())
        .then(data=>setProduct(data));
    }

    useEffect(()=>{

        fetchProduct();
    },[id])

    return(
        <div className="container mt-4">
            <h2>{product.title}</h2>
            <img src={product.thumbnail} alt={product.title} className="img-fluid mb-3"/>
            <p>{product.description}</p>
            <h4>{product.price}</h4>
             <h4>{product.rating}</h4>
        </div>

    )
}
export default ProductDetail;