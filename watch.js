


import { index } from "./watch-list.js";

let added = '';

index.forEach( (product) => {
    
   added += `
     <div class="watch-collection">
        <div class="watch-collection-img">
          <p class="used-like-new">used like new</p>
          <img
            class="watch-img"
            src="${product.image}"
            alt=""
          />
        </div>
        <div class="watch-collection-text">
          <p>${product.name}</p>
          <a href="wwatchdetails.html?id=${product.id}">
            <p class="view-details-js">Click to view details</p>
          </a>
        </div>
      </div>


    ` 
});

document.querySelector('.watch-collection-container-js')
.innerHTML = added;












