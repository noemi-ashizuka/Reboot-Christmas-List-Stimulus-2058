import { Controller } from "@hotwired/stimulus";

export default class extends Controller {
  static targets = ["list", "nameInput", "priceInput", "ideasInput", "ideasList"]

  connect() {
    console.log("Hello from our the gifts controller!");
    // console.log(this.nameInputTarget);
    // console.log(this.priceInputTarget);
    // console.log(this.listTarget);
  }

  addItem(event) {
    event.preventDefault();
    // get the inputs values
    const name = this.nameInputTarget.value;
    const price = this.priceInputTarget.value;
    // console.log(name, price);
    const listItem = `<li class="list-group-item" data-action="click->gifts#toggleStrike">${name} - $${price}</li>`;
    // console.log(listItem);
    // insert the user input into the list
    this.listTarget.insertAdjacentHTML("beforeend", listItem);
    event.currentTarget.reset();
  }

  toggleStrike(event) {
    event.currentTarget.classList.toggle("strike"); 
  }

  searchGifts(event) {
    event.preventDefault();
    // select input value
    const query = this.ideasInputTarget.value
    const url = `https://fakestoreapi.com/products/category/${query}`
    // call the API
    fetch(url)
      .then(response => response.json())
      .then((data) => {
        console.log(data);
        // change the DOM
        data.forEach((item) => {
          const listItem = `
            <div class="d-flex">
              <li class="list-group-item" data-action="click->gifts#toggleStrike">${item.title} - $${item.price}</li>
              <button class="btn btn-info btn-sm ms-2" data-action="click->gifts#moveItem">Add</button>
            </div>
          `;
          this.ideasListTarget.insertAdjacentHTML("beforeend", listItem);
        });
      });
  }

  moveItem(event) {
    const itemDiv = event.currentTarget.parentElement;
    // console.log(itemDiv);
    const li = itemDiv.querySelector("li");
    // console.log(li);
    this.listTarget.appendChild(li);
    itemDiv.remove(); 
  }
}


// Add items through the form

  // add targets to the inputs and to the list in the HTML
  // add a data-action to the form (listen to a submit)
  // create a function in the controller
  // get the inputs values
  // insert the user input into the list

// Strike the item in the list
  // add data action to the li
  // create a function to strike (add .strike class)

// Display items from an API
  // target the elements that we need (select input and the ideasList)
  // add data action to the form
  // select input value
  // call the API
  // change the DOM 

// Add item from the ideas list to my main list
  // add the button 'add' to the li
  // add data action to the button
  // inside the function we need to grab the data to put into mu

//`https://fakestoreapi.com/products/category/jewelery`
