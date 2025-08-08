import { useEffect, useState } from "react";
import ProductCard from "../component/ProductCard";
import CategoryFilter from "../component/CategoryFilter";
import SearchBar from "../component/SearchBar";

function Home()
{
  const [products,setProducts]= useState([]);

  const [category,setCategory] = useState('');

  const [search,setSearch] = useState('');

  let query = 'https://dummyjson.com/products'

  if(category)
  {
   query = `https://dummyjson.com/products/category/${category}`;
  }
  else if(search)
  {
    query = `https://dummyjson.com/products/search?q=${search}`;
  }

  
  
  const fetchProducts = async ()=>{
    const res = await fetch(query);
    const data = await res.json()

    setProducts(data.products);
    // console.log(data);
    // console.log(res)
  }
  useEffect(()=>{
    fetchProducts();
  },[category,search])
  
    return(
        <>
        <div className="container mt-4">

          <SearchBar setSearch={setSearch}/>

          <CategoryFilter setCategory={setCategory}/>
          

            <div className="row my-4 justify-content-around">
                {products.map(product=>(

                    <ProductCard product={product} key={product.id}/>
                ))}


            </div>

        </div>
        </>

    )
}
export default Home;