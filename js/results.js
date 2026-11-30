window.addEventListener('load', () => {
    const params = (new URL(document.location)).searchParams;
    const transfer=  params.get('TransferType');
    const location = params.get('Destination');
    const number = params.get('number of passengers');

    document.getElementById("location").value = location;


    // Passenger count from the quote form; the "+10" option means more than 10.
    const passengers = number === '+10' ? 11 : (parseInt(number, 10) || 1);

    // One-way price per vehicle by group size (owner-confirmed 2026-11-21).
    // "price" already includes the €5 first-transfer discount; the normal rate is €5 more.
    const vehicles = [
      { maxPassengers: 2,        image: "images/standard-car.webp",      price: 35 },
      { maxPassengers: 4,        image: "images/suv-estate-car.webp",    price: 50 },
      { maxPassengers: 6,        image: "images/family-minivan.webp",    price: 55 },
      { maxPassengers: 8,        image: "images/standard-minivan.webp",  price: 60 },
      { maxPassengers: 10,       image: "images/executive-minivan.webp", price: 65 },
      { maxPassengers: Infinity, image: "images/coaster-bus.webp",       price: 150 }
    ];
    const vehicle = vehicles.find(v => passengers <= v.maxPassengers);

    const a = vehicle.image;
    const b = "Discounted Price: €" + vehicle.price;
    const c = "€" + (vehicle.price + 5);



    var elem = document.createElement("img");
        elem.setAttribute("src", a);
        elem.setAttribute("alt", "vehicle type");
        elem.classList. add('img-fluid');
        document.getElementById("placehere").appendChild(elem);

    document.getElementById('transfer_type').innerHTML = transfer;
    document.getElementById('location-name').innerHTML = location;
    

    document.getElementById('passenger-number').innerHTML = number;
    document.getElementById('price').innerHTML = b;
    document.getElementById('fixed-price').innerHTML = c;


})


// window.addEventListener('click', () => {


//   document.getElementById("quote-form").classList.add("hideQuote");
//   document.getElementById("info-form").classList.remove("info_form");


// })

function clickMe() {
  document.getElementById("quote-form").classList.add("hideQuote");
 document.getElementById("info-form").classList.remove("info_form");
}