import Button from "../../components/button/Button";
import CartItem from "../../components/cartItem/CartItem";
import Container from "../../components/container/Container";
import { useShoppingCartContext } from "../../context/ShoppingCartContext";

function Cart() {
  const { cartItems } = useShoppingCartContext();

  return (
    <div>
      <Container>
        <div>
          {cartItems.map( item=> (
            <CartItem {...item} />
          ))}
        </div>

        <div className="bg-gray-500 rounded p-6 ">
          <p> price: 1000</p>
          <p> discount: 200</p>
          <p> total price: 800</p>
        </div>
        <Button className="mt-2" variant="success">
          submit
        </Button>
      </Container>
      ;
    </div>
  );
}

export default Cart;
