import { Link } from "react-router-dom";

function ProductCard({product}) {
  return (
    
      
        <div className="card  mb-3" style={{width:'18rem'}}>
          <img src={product.thumbnail} className="card-img-top" alt="{product.title}" />
          <div className="card-body">
            <h5 className="card-title">{product.title}</h5>
            <p className="card-text fs-2"> Price {product.price}/-</p>
             <p className="card-text "> Rating {product.rating}</p>
            <Link to={`/product/${product.id}`} className="btn btn-primary">
              View
            </Link>
          </div>
        </div>
      
    
  );
}
export default ProductCard;
