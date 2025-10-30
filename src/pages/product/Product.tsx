import { useParams } from "react-router-dom";
import Button from "../../components/button/Button";
import { useEffect, useState } from "react";
import { getproduct } from "../../services/api";
import type { IProducts } from "../../types/sever";
import Container from "../../components/container/Container";
import { useShoppingCartContext } from "../../context/ShoppingCartContext";

function Product() {
  const params = useParams<{ id: string }>();
  const [product, setProduct] = useState<IProducts>();
  const { handleIncreaseQty, handleDecreaseQty, showQty,handleRemove, cartItems } =
    useShoppingCartContext();

  useEffect(() => {
    getproduct(params.id as string).then((res) => {
      setProduct(res);
    });
  }, []);

  console.log(cartItems);

  return (
    <div>
      <Container>
        <div className="h-110 shadow border grid grid-cols-12">
          <div className="bg-blue-200 col-span-2 p-4">
            <img src={product?.image} alt="product image is here" />
            {showQty(parseInt(params.id as string)) === 0 ? (
              <Button
                className="mt-2 !p-2 w-full"
                variant="success"
                onClick={() => handleIncreaseQty(parseInt(params.id as string))}
              >
                add to cart
              </Button>
            ) : (
            <>
                   <div className="grid grid-cols-3">
                    <Button
                className="mt-2  w-full"
                variant="success"
                onClick={() => handleIncreaseQty(parseInt(params.id as string))}
              >
                +
              </Button>


                <span className=" flex justify-center items-center">{showQty(parseInt(params.id as string))}</span>

                <Button
                  className="mt-2  w-full"
                  variant="success"
                  onClick={() =>
                    handleDecreaseQty(parseInt(params.id as string))
                  }
                >
                  -
                </Button>
              </div>
                    <Button
                  className="mt-2  w-full"
                  variant="danger"
                  onClick={() =>
                    handleRemove(parseInt(params.id as string))
                  }
                >
                  remove all
                </Button>
            </>
              
            )}
          </div>

          <div className=" col-span-10 p-4">
            <h1 className="text-4xl font-bold">{product?.title}</h1>
            <p>{product?.description}</p>
          </div>
        </div>
      </Container>
    </div>
  );
}

export default Product;
