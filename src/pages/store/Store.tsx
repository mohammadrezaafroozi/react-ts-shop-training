import { Link } from "react-router-dom";
import Container from "../../components/container/Container";
import ProductsItem from "../../components/productsitem/ProductsItem";
import { useEffect, useState } from "react";
import { getproducts } from "../../services/api";
import type { IProducts } from "../../types/sever";

function Store() {
  const [products, setProducts]= useState<IProducts[]>([])
  useEffect(()=>{
    getproducts().then((res)=>{
      setProducts(res)
    });
  }, []);
  
  return (
    <Container>
       <h1> newest products</h1>
      <div className="grid grid-cols-4 gap-4 mt-4">
     {products.map((item)=>(
        <Link key={item.id} to={`/product/${item.id}`}>
        <ProductsItem {...item} />
       </Link>

     ))}
      </div>
    </Container>
  );
}

export default Store;
