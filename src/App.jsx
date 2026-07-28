import { useState } from "react";
// import "./App.css";

const App = () => {
  const initialItems = [
    {
      id: 1,
      name: "Black T shirt",
      price: 5,
    },
    {
      id: 2,
      name: "Hanger Set",
      price: 8,
    },
    {
      id: 3,
      name: "Thoub",
      price: 12,
    },
    {
      id: 4,
      name: "Computer Bag",
      price: 20,
    },
    {
      id: 5,
      name: "Couch",
      price: 50,
    },
    {
      id: 6,
      name: "Gaming Chair",
      price: 70,
    }];

    // The states
  const [availableItems, setAvailableItems] = useState(initialItems);
  const [availableBalance, setAvailableBalance] = useState(100);
  const [shoppingCart, setShoppingCart] = useState([]) 
  const [warning, setCheck] = useState()
  
  const handleAddToCart = (clickedItem) => {
    const remainingItems = availableItems.filter((item) => {
      return item !== clickedItem;
    });

    setAvailableBalance(availableBalance - clickedItem.price)
    setAvailableItems(remainingItems)
    setShoppingCart([...shoppingCart, clickedItem])
    console.log(shoppingCart);
    
  };

  return (
    <>
      <h1>Zaids Closet</h1>

      <h2>Your Balance: {availableBalance}</h2>

      <div>
        <h2>Available Items</h2>
        {availableItems.map((item) => (
          <div key={item.id}>
            <p>{item.name}</p>
            <p>{item.price}</p>
            <button onClick={() => handleAddToCart(item)}>Add to cart</button>
            <hr />
          </div>
        ))}
      </div>

      <h2>Shopping Cart</h2>
      {shoppingCart.map((item) => (
        <p key={item.id}>{item.name} ${item.price}</p>
      ))} 
      {/* loop shopping cart , display all the items */}
    </>
  );
};

export default App;
