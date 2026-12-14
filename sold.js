import {sold} from './sold-file.js';

const soldOut = new URLSearchParams(window.location.search);
const getId = soldOut.get('id');

const matchingPayment = sold.find((item) => 
    item.id === getId
);

let paymentDetails = '';

if (matchingPayment) {
    paymentDetails = `
 <p>Sold out!</p>
      <p>
        Thank you for your interest in our timepieces. This watch has been sold
        and is no longer available for purchase.
      </p>

      <div class="soldto">
        <p style="font-weight: bold">Payment Details</p>
        <hr />
        <p
          style="
            font-family:
              &quot;Lucida Sans&quot;, &quot;Lucida Sans Regular&quot;,
              &quot;Lucida Grande&quot;, &quot;Lucida Sans Unicode&quot;,
              Geneva, Verdana, sans-serif;
          "
        >
          <span style="font-weight: bold; font-size: 20px">Sold to </span>
          ${matchingPayment.name}
        </p>
        <div class="container">
          <p>${matchingPayment.watchName}</p>
          <p>Colour: ${matchingPayment.colour}</p>
          <p>Count: ${matchingPayment.count}</p>
          <p>Country: ${matchingPayment.country}</p>
          <p>Price: ${matchingPayment.price}</p>
          <p>Watch condition: ${matchingPayment.watchCondition}</p>
          <p>Payment method: ${matchingPayment.paymentMethod}</p>
          <p>Serial number: ${matchingPayment.serialNumber}</p>
        </div>
      </div>

`

};

document.querySelector('.container-js')
.innerHTML = paymentDetails;