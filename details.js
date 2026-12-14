import { index } from './watch-list.js';

const urlParam = new URLSearchParams(window.location.search);
const clickedId = urlParam.get('id');

const matchingWatch = index.find( (product) =>
    product.id === clickedId


)

let detailsHTML = '';
if (matchingWatch) {
   detailsHTML = `
    <div class="details-img-container">
        <div>
          <img class="img-1" src="${matchingWatch.image}" alt="" />
        </div>
        <div>
          <p class="details-text">${matchingWatch.name}</p>
      

           ${matchingWatch.condition ? `<p>${matchingWatch.condition}</p>` : ''}
        ${matchingWatch.CaseSize ? `<p>Case Size: ${matchingWatch.CaseSize}</p>` : ''}
        ${matchingWatch.size ? `<p>Size: ${matchingWatch.size}</p>` : ''}
        ${matchingWatch.caseDiameter ? `<p>Case Diameter: ${matchingWatch.caseDiameter}</p>` : ''}
        ${matchingWatch.thickness ? `<p>Thickness: ${matchingWatch.thickness}</p>` : ''}
        ${matchingWatch.movement ? `<p>Movement: ${matchingWatch.movement}</p>` : ''}
        ${matchingWatch.bandColour ? `<p>Band colour: ${matchingWatch.bandColour}</p>` : ''}
        ${matchingWatch.colour ? `<p>Colour: ${matchingWatch.colour}</p>` : ''}
        ${matchingWatch.caratWeight ? `<p>Carat weight: ${matchingWatch.caratWeight}</p>` : ''}
        ${matchingWatch.cyrstal ? `<p>Crystal: ${matchingWatch.cyrstal}</p>` : ''}
        ${matchingWatch.itemWeight ? `<p>Item Weight: ${matchingWatch.itemWeight}</p>` : ''}
        ${matchingWatch.modelNo ? `<p>Model No: ${matchingWatch.modelNo}</p>` : ''}
        ${matchingWatch.warantyCardYear ? `<p>Warranty Card Year: ${matchingWatch.warantyCardYear}</p>` : ''}
        ${matchingWatch.waterResistance ? `<p>Water Resistance: ${matchingWatch.waterResistance}</p>` : ''}
          <a href="soldto.html?id=${matchingWatch.id}"
            ><button class="sold-out">Sold out</button>
            <button class="sold-out">View Payment Details</button></a
          >
        </div>
      </div>

      <div class="shipping-details">
        <p class="shipping-details-text">Shipping details:</p>
        <p>Shipping and delivery times may vary depending on your location.</p>
        <p>If you are in benin, it only takes 12 hours for delivery</p>
        <p>
          If you are in any neigbouring country like Nigeria, it takes 48 hours
          for delivery
        </p>
      </div>
      <div class="buy">
        <p class="buy-text">Looking to buy</p>
        <p>Benin: +229 01 55 61 11;</p>
        <p>Nigeria: +234 91 16 15 33 65;</p>
        <p>Whatsapp only!</p>
      </div>

      <div class="details-bottom-container">
        <p class="heading-bottom">Sold by Bolinga Watches</p>
        <li>A trusted seller with 100% positive feedback</li>
        <li>Authenticity Guarantee</li>
        <li>Insured Shipment</li>
        <li>Available only on this website</li>
      </div>

      <div class="details-contact-container">
        <p class="questions">Have any questions?</p>
        <button class="btn">Contact us</button>
      </div>
   `
}

document.querySelector('.details-container-js')
.innerHTML = detailsHTML;