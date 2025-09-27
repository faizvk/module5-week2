window.addEventListener("load", runRestaurantFlow);

async function getMenu() {
  try {
    const response = await fetch(
      "https://raw.githubusercontent.com/saksham-accio/f2_contest_3/main/food.json"
    );
    const data = await response.json();

    const itemsContainer = document.querySelector(".items");
    itemsContainer.innerHTML = "";

    data.forEach((food) => {
      const card = document.createElement("div");
      card.className = "card";

      card.innerHTML = `
        <img src="${food.imgSrc}" alt="${food.name}" class="card-img">
        <div class="detail">
        <div>
        <h3>${food.name}</h3>
        <p>$${food.price}/-</p>
        </div>
         <img src="./images/add.png" class="add-img">
        </div>
      `;
      itemsContainer.appendChild(card);
    });
    return data;
  } catch (error) {
    console.error("Error fetching menu:", error);
    alert("Failed to load the menu. Please try again later.");
    return [];
  }
}

function takeOrder(menuItems) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const shuffled = [...menuItems].sort(() => 0.5 - Math.random());
      const selectedItems = shuffled.slice(0, 3);

      const order = {};
      selectedItems.forEach((item, index) => {
        order[`item${index + 1}`] = item;
      });

      resolve(order);
    }, 2500);
  });
}

function orderPrep() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve({ order_status: true, paid: false });
    }, 1500);
  });
}

function payOrder() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve({ order_status: true, paid: true });
    }, 1000);
  });
}

function thankyouFnc() {
  alert("Thank you for eating with us today!");
}

async function runRestaurantFlow() {
  try {
    const menuItems = await getMenu();
    console.log("Menu loaded.");

    if (menuItems.length < 3) {
      throw new Error("Not enough items on the menu to place an order.");
    }

    const order = await takeOrder(menuItems);
    console.log("Order taken successfully:", order);

    const prepStatus = await orderPrep();
    console.log("Order prepared:", prepStatus);

    const paymentStatus = await payOrder();
    console.log("Order paid:", paymentStatus);

    if (paymentStatus.paid) {
      thankyouFnc();
    }
  } catch (error) {
    console.error("An error occurred in the restaurant flow:", error);
    alert("Oops! Something went wrong with your order: " + error.message);
  }
}
