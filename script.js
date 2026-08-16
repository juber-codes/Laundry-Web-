let cart = [];
let total = 0;

<<<<<<< HEAD

// =====================================
// ADD / REMOVE SERVICE
// =====================================

function toggleCart(button, service, price) {

    const index = cart.findIndex(
        item => item.service === service
    );


    // ADD

    if (index === -1) {

        cart.push({
            service: service,
            price: price
        });

        total += price;

        button.innerText = "Remove";

        button.classList.add("remove-btn");

    }


    // REMOVE

    else {

        cart.splice(index, 1);

        total -= price;

        button.innerText = "Add Item";

        button.classList.remove("remove-btn");

    }


    renderCart();

}


// =====================================
// DISPLAY CART
// =====================================

function renderCart() {

    const tbody =
        document.querySelector("#cartTable tbody");


    tbody.innerHTML = "";


    if (cart.length === 0) {

        tbody.innerHTML = `
            <tr>
                <td colspan="3">
                    No Items Added
                </td>
            </tr>
        `;

    }

    else {

        cart.forEach((item, index) => {

            tbody.innerHTML += `
                <tr>

                    <td>
                        ${index + 1}
                    </td>

                    <td>
                        ${item.service}
                    </td>

                    <td>
                        ₹${item.price}
                    </td>

                </tr>
            `;

        });

    }


    document.getElementById(
        "totalAmount"
    ).innerText = total;

}


// =====================================
// RESET CART
// =====================================

function resetCart() {

    cart = [];

    total = 0;


    renderCart();


    document
        .querySelectorAll(".service-item button")
        .forEach(button => {

            button.innerText = "Add Item";

            button.classList.remove(
                "remove-btn"
            );

        });

}


// =====================================
// BOOK SERVICE
// =====================================

async function bookNow(event) {

    event.preventDefault();


    // =============================
    // CHECK CART
    // =============================

    if (cart.length === 0) {

        alert(
            "Please add at least one service before booking!"
        );

        return false;

    }


    // =============================
    // GET FORM DATA
    // =============================

    const name =
        document
            .getElementById("fullname")
            .value
            .trim();


    const email =
        document
            .getElementById("email")
            .value
            .trim();


    const phone =
        document
            .getElementById("phone")
            .value
            .trim();


    // =============================
    // VALIDATION
    // =============================

    if (!name || !email || !phone) {

        alert(
            "Please fill in all booking details!"
        );

        return false;

    }


    const bookingButton =
        document.getElementById(
            "bookingButton"
        );


    try {

        bookingButton.disabled = true;

        bookingButton.innerText =
            "Sending Email...";


        // =============================
        // SEND TO VERCEL API
        // =============================

        const response = await fetch(
            "/api/send-booking",
            {

                method: "POST",

                headers: {
                    "Content-Type":
                        "application/json"
                },

                body: JSON.stringify({

                    name: name,

                    email: email,

                    phone: phone,

                    services:
                        cart.map(
                            item => item.service
                        ),

                    total: total

                })

            }
        );


        const result =
            await response.json();


        // =============================
        // SUCCESS
        // =============================

        if (
            response.ok &&
            result.success
        ) {

            alert(
                "Booking Confirmed!\n\n" +
                "Confirmation email has been sent to:\n" +
                email
            );


            // CLEAR CART

            resetCart();


            // CLEAR FORM

            document
                .getElementById(
                    "bookingForm"
                )
                .reset();


        }


        // =============================
        // ERROR
        // =============================

        else {

            alert(
                result.message ||
                "Unable to send booking email."
            );

        }

    }


    catch (error) {

        console.error(
            "Booking Error:",
            error
        );


        alert(
            "Something went wrong while booking."
        );

    }


    finally {

        bookingButton.disabled =
            false;

        bookingButton.innerText =
            "Book Service";

    }


    return false;

}
=======
function toggleCart(button, service, price) {
  const index = cart.findIndex(item => item.service === service);

  if (index === -1) {
    cart.push({ service, price });
    total += price;
    button.innerText = "Remove";
    button.classList.add("remove-btn");
  } else {
    cart.splice(index, 1);
    total -= price;
    button.innerText = "Add Item";
    button.classList.remove("remove-btn");
  }

  renderCart();
}

function renderCart() {
  let tbody = document.querySelector("#cartTable tbody");
  tbody.innerHTML = "";

  if (cart.length === 0) {
    tbody.innerHTML = '<tr><td colspan="3">No Items Added</td></tr>';
  } else {
    cart.forEach((item, index) => {
      tbody.innerHTML += `
        <tr>
          <td>${index + 1}</td>
          <td>${item.service}</td>
          <td>₹${item.price}</td>
        </tr>
      `;
    });
  }

  document.getElementById("totalAmount").innerText = total;
}

async function bookNow() {
  if (cart.length === 0) {
    alert("Please add at least one service before booking!");
    return false;
  }

  const name = document.getElementById("fullname").value;
  const email = document.getElementById("email").value;
  const phone = document.getElementById("phone").value;

  if (!name || !email || !phone) {
    alert("Please fill in all booking details!");
    return false;
  }

  try {
    const response = await fetch("/send-booking", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        name,
        email,
        phone,
        services: cart.map(item => item.service),
        total
      })
    });

    const result = await response.json();

    if (result.success) {
      alert("Booking Confirmed! Email Sent Successfully.");

      cart = [];
      total = 0;
      renderCart();

      document.querySelectorAll(".service-item button").forEach(btn => {
        btn.innerText = "Add Item";
        btn.classList.remove("remove-btn");
      });

      document.querySelector(".booking-form").reset();
    } else {
      alert("Error sending email.");
    }
  } catch (err) {
    alert("Server not running.");
  }

  return false;
}
>>>>>>> adbb1dc47c044d0b4e105e7c972873c0ffecdbdd
