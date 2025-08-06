import { useDispatch, useSelector } from "react-redux";
import { addItem, increaseCount } from "../../Features/itemSlice";
import { addPrice } from "../../Features/priceSlice";

function ShoesItem({ shoes }) {
  const dispatch = useDispatch();
  const items = useSelector((state) => state.itemReducer?.items || []);
  
  const handleAddToCart = (shoe) => {
    // Check if shoe already exists in cart by comparing shoesName
    const existingItem = items.find(item => item.name === shoe.shoesName);
    
    if (existingItem) {
      // If shoe exists, increase its count
      dispatch(increaseCount(existingItem.id));
    } else {
      // If shoe does not exist, add it to the cart
      dispatch(addItem(shoe));
    }
    
    dispatch(addPrice(shoe.price));
  };

  return (
    <div className="w-[60%] flex flex-col items-center gap-3">
      <h1 className="text-2xl font-serif w-full text-center rounded-lg py-1"> Select Shoes </h1>
      <div className="w-full grid grid-cols-2 gap-4">
        {shoes.map((el, index) => (
          <div
            key={index}
            className="p-4 rounded-xl flex flex-col gap-1 hover:scale-105 shadow-lg"
          >
            <img src={el.image} alt="Shoes Image" className="w-full h-48 object-cover rounded-lg" />
            <div className="w-full h-32 flex flex-col items-center justify-evenly">
              <h3 className="text-2xl font-serif">{el.shoesName}</h3>
              <p className="text-xl">Price: ${el.price}</p>
              <button 
                className="border py-2 px-4 rounded-md text-black text-lg active:scale-95"
                onClick={() => handleAddToCart(el)}
              > 
                Add To Cart 
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ShoesItem;
