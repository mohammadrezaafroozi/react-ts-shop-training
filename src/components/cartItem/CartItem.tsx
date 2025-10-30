import { useEffect, useState } from "react";
import Button from "../button/Button";
import { getproduct } from "../../services/api";
import type { IProducts } from "../../types/sever";
import { useShoppingCartContext } from "../../context/ShoppingCartContext";
import { Link } from "react-router-dom";

 interface ICartItem {
  id: number;
  qty: number;
 }

function CartItem({id, qty} : ICartItem) {

const [product, setProduct] = useState<IProducts>();
const {handleIncreaseQty, handleDecreaseQty,handleRemove} = useShoppingCartContext()

 useEffect(() => {
    getproduct(id).then((res) => {
      setProduct(res);
    });
  }, []);
  return (
    <div className="flex mt-4 border-b pb-2">
    <Link to={`/product/${id}`}>
      <img src={product?.image} alt="cartphoto" className="w-28 rounded" />
    </Link>
      <div className="ml-4">
        <h3>{product?.title}</h3>

        <div className="mt-2">
          <Button onClick={()=> handleRemove(id)} className="mr-2" variant="danger">
            remove
          </Button>
          <Button onClick={()=> handleIncreaseQty(id)} variant="success">+</Button>
          <span className="mx-2">{qty}</span>
          <Button onClick={()=>handleDecreaseQty(id)} variant="success">-</Button>
        </div>
      </div>
    </div>
  );
}

export default CartItem;
