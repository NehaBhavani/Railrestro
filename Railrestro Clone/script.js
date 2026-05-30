function showPNR(){

  document.getElementById("pnrSection").style.display = "block";

  document.getElementById("trainSection").style.display = "none";

  document.getElementById("pnrTab").classList.add("active");

  document.getElementById("trainTab").classList.remove("active");

}

function showTrain(){

  document.getElementById("pnrSection").style.display = "none";

  document.getElementById("trainSection").style.display = "block";

  document.getElementById("trainTab").classList.add("active");

  document.getElementById("pnrTab").classList.remove("active");

}

/* =========================
   PNR STATION LOADING
========================= */

function loadPNRStations(){

  let pnr =
  document.getElementById("pnr").value;

  let station =
  document.getElementById("pnrStation");

  station.innerHTML =
  `<option>Select Delivery Station</option>`;

  if(pnr == "6401254789"){

    station.innerHTML += `
      <option>Secunderabad Junction</option>
      <option>Vijayawada Junction</option>
      <option>Chennai Central</option>
    `;

  }

  else if(pnr == "8245619374"){

    station.innerHTML += `
      <option>Bangalore City Junction</option>
      <option>Nagpur Junction</option>
      <option>New Delhi</option>
    `;

  }

  else if(pnr == "7319456821"){

    station.innerHTML += `
      <option>Mumbai Central</option>
      <option>Vadodara Junction</option>
      <option>Kota Junction</option>
    `;

  }

  else if(pnr.length == 10){

    station.innerHTML += `
      <option>Hyderabad Junction</option>
      <option>Warangal Junction</option>
      <option>Delhi Junction</option>
    `;

  }

}

/* =========================
   TRAIN STATION LOADING
========================= */

function loadStations(){

  let train =
  document.getElementById("trainNumber").value;

  let station =
  document.getElementById("trainStation");

  station.innerHTML =
  `<option>Select Delivery Station</option>`;

  if(train == "12760"){

    station.innerHTML += `
      <option>Secunderabad Junction</option>
      <option>Kazipet Junction</option>
      <option>Vijayawada Junction</option>
      <option>Chennai Central</option>
    `;

  }

  else if(train == "12627"){

    station.innerHTML += `
      <option>Bangalore City Junction</option>
      <option>Nagpur Junction</option>
      <option>Jhansi Junction</option>
      <option>New Delhi</option>
    `;

  }

  else if(train == "12951"){

    station.innerHTML += `
      <option>Mumbai Central</option>
      <option>Vadodara Junction</option>
      <option>Kota Junction</option>
      <option>New Delhi</option>
    `;

  }

  else if(train.length >= 5){

    station.innerHTML += `
      <option>Hyderabad Junction</option>
      <option>Warangal Junction</option>
      <option>Delhi Junction</option>
    `;

  }

}

/* =========================
   PNR ORDER
========================= */

function placeOrder(){

  let pnr =
  document.getElementById("pnr").value;

  let station =
  document.getElementById("pnrStation").value;

  if(pnr.length != 10){

    alert("Please Enter Valid 10 Digit PNR");

    return;

  }

  if(station == "Select Delivery Station"){

    alert("Please Select Delivery Station");

    return;

  }

  if(pnr == "6401254789"){

    localStorage.setItem("trainNo","12760");

  }

  else if(pnr == "8245619374"){

    localStorage.setItem("trainNo","12627");

  }

  else if(pnr == "7319456821"){

    localStorage.setItem("trainNo","12951");

  }

  else{

    localStorage.setItem("trainNo","12049");

  }

  localStorage.setItem("station",station);

  localStorage.setItem("date","2026-05-12");

  window.location.href = "menu.html";

}

/* =========================
   TRAIN ORDER
========================= */

function searchTrain(){

  let train =
  document.getElementById("trainNumber").value;

  let station =
  document.getElementById("trainStation").value;

  let date =
  document.getElementById("boardingDate").value;

  if(train == ""){

    alert("Please Enter Train Number");

    return;

  }

  if(station == "Select Delivery Station"){

    alert("Please Select Delivery Station");

    return;

  }

  if(date == ""){

    alert("Please Select Boarding Date");

    return;

  }

  localStorage.setItem("trainNo",train);

  localStorage.setItem("station",station);

  localStorage.setItem("date",date);

  window.location.href = "menu.html";

}

/* =========================
   MENU PAGE
========================= */

window.onload = function(){

  let train =
  localStorage.getItem("trainNo");

  let station =
  localStorage.getItem("station");

  let date =
  localStorage.getItem("date");

  /* TRAIN DETAILS */

  if(document.getElementById("trainInfo")){

    if(train == "12760"){

      document.getElementById("trainInfo").innerHTML = `

        <p><b>Train:</b> 12760 - Charminar Express</p>

        <p><b>From:</b> Hyderabad</p>

        <p><b>To:</b> Chennai</p>

        <p><b>Current Station:</b> Vijayawada Junction</p>

        <p><b>Date:</b> ${date}</p>

      `;

    }

    else if(train == "12627"){

      document.getElementById("trainInfo").innerHTML = `

        <p><b>Train:</b> 12627 - Karnataka Express</p>

        <p><b>From:</b> Bangalore</p>

        <p><b>To:</b> Delhi</p>

        <p><b>Current Station:</b> Nagpur Junction</p>

        <p><b>Date:</b> ${date}</p>

      `;

    }

    else if(train == "12951"){

      document.getElementById("trainInfo").innerHTML = `

        <p><b>Train:</b> 12951 - Mumbai Rajdhani</p>

        <p><b>From:</b> Mumbai</p>

        <p><b>To:</b> Delhi</p>

        <p><b>Current Station:</b> Kota Junction</p>

        <p><b>Date:</b> ${date}</p>

      `;

    }

    else{

      document.getElementById("trainInfo").innerHTML = `

        <p><b>Train:</b> ${train}</p>

        <p><b>Train Name:</b> Superfast Express</p>

        <p><b>From:</b> Hyderabad</p>

        <p><b>To:</b> Delhi</p>

        <p><b>Date:</b> ${date}</p>

      `;

    }

  }

  /* PASSENGER DETAILS */

  if(document.getElementById("seatInfo")){

    let passengers = [
      "Neha",
      "Rahul",
      "Anjali",
      "Arjun",
      "Kiran",
      "Ravi"
    ];

    let coaches = [
      "S1",
      "S2",
      "S3",
      "B1",
      "B2",
      "A1"
    ];

    let randomPassenger =
    passengers[
      Math.floor(Math.random()*passengers.length)
    ];

    let randomCoach =
    coaches[
      Math.floor(Math.random()*coaches.length)
    ];

    let randomSeat =
    Math.floor(Math.random()*72)+1;

    document.getElementById("seatInfo").innerHTML = `

      <p><b>Passenger:</b> ${randomPassenger}</p>

      <p><b>Coach:</b> ${randomCoach}</p>

      <p><b>Seat Number:</b> ${randomSeat}</p>

      <p><b>Boarding Station:</b> ${station}</p>

    `;

  }

  /* DELIVERY STATION */

  if(document.getElementById("stationText")){

    document.getElementById("stationText").innerHTML =

    "📍 Food will be delivered at: <b>" +
    station +
    "</b>";

  }

}

/* =========================
   CART
========================= */

let total = 0;

function addToCart(item,price){

  let cart =
  document.getElementById("cartItems");

  cart.innerHTML +=

  `<p>${item} - ₹${price}</p>`;

  total += price;

  document.getElementById("total").innerHTML =

  "Total: ₹" + total;

}

function checkout(){

  if(total == 0){

    alert("Please Select Food Items");

    return;

  }

  alert(
    "Order Placed Successfully! 🎉\n\n" +
    "Total Amount: ₹" + total
  );

}