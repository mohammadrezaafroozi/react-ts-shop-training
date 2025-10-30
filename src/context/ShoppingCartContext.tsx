import { createContext, useContext, useState } from "react";
import { useLocalStorage } from "../hooks/useLocalStorage";

interface ShoppingCartProvider {
  children: React.ReactNode;
}
interface ICartItem {
  id: number;
  qty: number;
}
interface IShoppingCartContext {
  cartItems: ICartItem[];
  handleIncreaseQty: (id: number) => void;
  handleDecreaseQty: (id: number) => void;
  showQty: (id: number) => number;
  handleRemove: (id: number) => void;
  totalQty: number;
  isLogin: boolean;
  handleLogin: ()=> void,
  handleLogout: ()=> void,
}

export const ShoppingCartContext = createContext({} as IShoppingCartContext);

export const useShoppingCartContext = () => {
  return useContext(ShoppingCartContext);
};

export function ShoppingCartProvider({ children }: ShoppingCartProvider) {
  const [cartItems, setCartItems] = useLocalStorage<ICartItem[]>(
    "cartItems",
    []
  );

  const handleIncreaseQty = (id: number) => {
    setCartItems((currentItems) => {
      let selectedItem = currentItems.find((item) => item.id == id);
      if (selectedItem == null) {
        return [...currentItems, { id: id, qty: 1 }];
      } else {
        return currentItems.map((item) => {
          if (item.id == id) {
            return { ...item, qty: item.qty + 1 };
          } else {
            return item;
          }
        });
      }
    });
  };

  const handleDecreaseQty = (id: number) => {
    setCartItems((currentItems) => {
      let selectedItem = currentItems.find((item) => item.id == id);
      if (selectedItem?.qty == 1) {
        return currentItems.filter((item) => item.id !== id);
      } else {
        return currentItems.map((item) => {
          if (item.id == id) {
            return { ...item, qty: item.qty - 1 };
          } else {
            return item;
          }
        });
      }
    });
  };
  const showQty = (id: number): number => {
    return cartItems.find((item) => item.id == id)?.qty || 0;
  };

  const handleRemove = (id: number) => {
    setCartItems((currentItems) =>
      currentItems.filter((item) => item.id != id)
    );
  };

  const totalQty = cartItems.reduce((total, item) => total + item.qty, 0);

  const [isLogin, setisLogin] = useState(false);

  const handleLogin = ()=> {
    setisLogin(true)
  }

  const handleLogout = ()=> {
    setisLogin(false)
  }
  

  return (
    <ShoppingCartContext.Provider
      value={{
        cartItems,
        handleIncreaseQty,
        handleDecreaseQty,
        showQty,
        handleRemove,
        totalQty,
        isLogin,
        handleLogin,
        handleLogout
      }}
    >
      {children}
    </ShoppingCartContext.Provider>
  );
}
