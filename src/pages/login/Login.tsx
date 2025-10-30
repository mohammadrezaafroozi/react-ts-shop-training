import Button from "../../components/button/Button";
import Container from "../../components/container/Container";
import { useShoppingCartContext } from "../../context/ShoppingCartContext";



const Login = () => {
 const {handleLogin} =useShoppingCartContext()
  return (
    <>
    <Container>
        <div className="flex flex-col my-40 mx-auto bg-slate-900 w-[300px] justify-center items-center p-4 rounded-[15px]">
            <div className="flex flex-col justify-center p-2">
                <input className="p-2 rounded-xl bg-slate-400 text-white outline-none justify-center" type="text"  placeholder="name"/>
                <input className=" mt-2 p-2 rounded-xl bg-slate-400 text-white outline-none justify-center" type="password"  placeholder="password"/>
                
            </div>
            <div>
                <Button variant="success" onClick={handleLogin}>Log in</Button>
            </div>
        </div>
        
    </Container>
    </>
  )
};

export default Login;
