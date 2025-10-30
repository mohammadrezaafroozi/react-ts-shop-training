import type { IProducts } from "../../types/sever";

type ProductItem = IProducts
function ProductsItem({title, price, description, image}:ProductItem) {
return(
    <div className="shadow border-gray-600 rounded mx-4 mt-2 ">
    <img
    className="rounded-t w-[200px] h-[200px] ml-10 "
        src={image}
        alt="A person smiling warmly"
    />
    <div className="flex justify-between p-4">
        <h3 className="font-bold line-clamp-1 w-52">{title}</h3>
        <span className="font-bold">{price}$</span>
    </div>
    <div className="line-clamp-3 px-3 text-gray-600">
      {description}
    </div> 
</div>
)
}

export default ProductsItem;
