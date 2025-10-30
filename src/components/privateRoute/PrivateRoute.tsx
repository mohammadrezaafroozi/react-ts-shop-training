import { useShoppingCartContext } from "../../context/ShoppingCartContext";
import { Navigate, Outlet } from "react-router-dom";

const PrivateRoute = () => {

const{isLogin} = useShoppingCartContext()    

  return (
  <>
  {isLogin? <Outlet/> : <Navigate to="/login" />}
  </>
  );
};

export default PrivateRoute;
