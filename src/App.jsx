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
  const [warningMsg, setWarningMsg] = useState("")
  
  const handleAddToCart = (clickedItem) => {
    if (availableBalance > clickedItem.price){
      const remainingItems = availableItems.filter((item) => {
        return item !== clickedItem;
      });
      setAvailableBalance(availableBalance - clickedItem.price)
      setAvailableItems(remainingItems)
      setShoppingCart([...shoppingCart, clickedItem])
      setWarningMsg('')
    } else {
      setWarningMsg(`You don't have enough balance`)
    } 
  };

  const handleRemoveFromShoppingCart = (clickedItem)=>{
    const remainingCartItems = shoppingCart.filter((item)=>{
      return item !== clickedItem
    })
    setShoppingCart(remainingCartItems)
    setAvailableItems([...availableItems, clickedItem])
    setAvailableBalance(availableBalance + clickedItem.price)
  }
  return (
    <>
      <h1>Zaids Closet</h1>

      <h2>Your Balance: {availableBalance}</h2>
        <p className="warning">{warningMsg}</p>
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
      {/* loop shopping cart , display all the items */}
      {shoppingCart.map((item) => (
        <p key={item.id}>{item.name} ${item.price}</p>
      ))} 
    </>
  );
};

export default App;
