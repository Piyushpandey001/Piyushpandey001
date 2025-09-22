var button = document.getElementsByTagName("button");

for (but of button) {
  but.addEventListener("click", (e) => {
    var parent = e.target.parentNode.parentNode;
    addToCart(parent);
    count();
  });
}

// add product to cart
function addToCart(parent) {
  var items = getCartItems();

  var singleItem = {
    id: parent.id,
    image: parent.querySelector("img").src,
    name: parent.querySelector(".side").querySelector("p").innerText,
    price: parent.querySelector(".side").querySelector("h6").innerText,
    quantity: 1,
  };

  items.forEach((element) => {
    if (parent.id == element.id) {
      singleItem.quantity = element.quantity + 1;
      const filteredItem = items.filter((item) => item.id !== parent.id);
      items = filteredItem;
    }
  });

  items.push(singleItem);

  localStorage.setItem("items", JSON.stringify(items));
}

// get all cart items
function getCartItems() {
  return JSON.parse(localStorage.getItem("items")) || [];
}

// remove an item from cart
function removeCartItem(id) {
  var items = getCartItems();
  const filteredItem = items.filter((item) => item.id != id);
  localStorage.removeItem("items");

  if (filteredItem.length > 0) {
    localStorage.setItem("items", JSON.stringify(filteredItem));
  }
  displayCartItem();
}

// count the items added to cart and diplay on menu
function count() {
  const items = getCartItems();
  document.querySelector(".count").innerText = items.length;
}

// list down the all cart items
function displayCartItem() {
  var items = getCartItems();

  var display = document.querySelector(".items");
  var html = "";

  items.forEach((element) => {
    html += `
                <div styles="display:flex">
                    <img src="${element.image}" width="100px"/>
                    <h1>Name: ${element.name}</h1>
                    <span>Price: $ ${element.price}</span>
                    <h6>Quantity: ${element.quantity}</h6>
                    <p>Total: $ ${element.price * element.quantity} </p>
                    <button onclick="removeCartItem(${
                      element.id
                    })"> remove </button>
                    <br/>
                    <br/>
                    <div>
                    <button>Buy Now</button>
                    </div>
                </div>
            `;
  });

  if (items.length == 0) {
    html +=
      "<h1 styles='text-align:center'>Please <a href='index.html'>click here</a> to add some item to cart.</h1>";
  }

  display.innerHTML = html;
}

var inCartPage = document.querySelector(".items");
var inHomePage = document.querySelector(".count");

if (inCartPage) {
  displayCartItem();
}

if (inHomePage) {
  count();
}
