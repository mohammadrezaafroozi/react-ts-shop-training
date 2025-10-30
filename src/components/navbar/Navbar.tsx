import { Link } from "react-router-dom";
import Container from "../container/Container";
import { useShoppingCartContext } from "../../context/ShoppingCartContext";
import Button from "../button/Button";

function Navbar() {
  const {totalQty,handleLogout} = useShoppingCartContext()
  return (
    <div className="h-14 border-b shadow-md flex items-center ">
      <Container>
        <div className="flex justify-between">
          <ul className="flex *:mx-3 ">
            <li>
              <Link to="/">home</Link>
            </li>
            <li>
              <Link to="/store">store</Link>
            </li>
          </ul>

          <div className="mx-3 relative">
            <Button className="mx-3" variant="danger" onClick={handleLogout}> logout</Button>

            <Link to="/cart">
            <button>basket</button>
            <span className="text-white text-xs font-bold absolute -right-3 -top-2 bg-red-600 w-4 h-4 rounded-full flex justify-center items-center">{totalQty !==0 ? totalQty:""}</span>
            </Link>
            
          </div>
        </div>
      </Container>
    </div>
  );
}

export default Navbar;
