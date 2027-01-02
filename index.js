let bagItems;
onLoad();

function onLoad(){
    let bagItemsStr = localStorage.getItem("bagItems");
    bagItems = bagItemsStr ? JSON.parse(bagItemsStr) : [];
    displayBagCount();
    displayItemsOnHome();
   
           
}


function addToBag(itemId){
    bagItems.push(itemId);
    localStorage.setItem("bagItems", JSON.stringify(bagItems));
    displayBagCount();
}

function displayBagCount(){
    let bagCountElement = document.querySelector(".bag_count");
    if(bagItems.length > 0){
        bagCountElement.style.visibility = "visible";
        bagCountElement.textContent = bagItems.length;
    }else{
        bagCountElement.style.visibility = "hidden";
    }
}


function displayItemsOnHome(){
    let itemsContainerElement = document.querySelector(".items-container");
    if(!itemsContainerElement){
        return;
    }
    let innerHTML = "";
    items.forEach((item) => {
        innerHTML += `<div class="item-container">
                        <img class="item-image" src="${item.image}" alt="Item-image">
                        <div class="rating">
                            ${item.rating.stars}⭐ | ${item.rating.count} 
                        </div>
                        <div class="company-name">${item.company}</div>
                        <div class="item-name">${item.item_name}</div>
                        <div class="price">
                            <span class="current-price">Rs ${item.current_price}</span>
                            <span class="original-price">Rs ${item.original_price}</span>
                            <span class="discount">${item.discount}% OFF </span>
                        </div>
                        <button class="add-to-bag" onclick="addToBag(${item.id})">ADD TO BAG</button>
                </div>`

    });
    itemsContainerElement.innerHTML = innerHTML;
} 

