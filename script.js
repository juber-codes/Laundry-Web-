let cart = [];
let total = 0;


// =====================================
// ADD / REMOVE SERVICE
// =====================================

function toggleCart(button, service, price) {

    const index = cart.findIndex(
        item => item.service === service
    );


    // ADD SERVICE
    if (index === -1) {

        cart.push({
            service: service,
            price: price
        });

        total += price;

        button.innerText = "Remove";

        button.classList.add("remove-btn");

    }


    // REMOVE SERVICE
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


    if (!tbody) {
        return;
    }


    tbody.innerHTML = "";


    // EMPTY CART
    if (cart.length === 0) {

        tbody.innerHTML = `
            <tr>
                <td colspan="3">
                    No Items Added
                </td>
            </tr>
        `;

    }


    // CART ITEMS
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


    const totalAmount =
        document.getElementById("totalAmount");


    if (totalAmount) {

        totalAmount.innerText = total;

    }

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


    // =================================
    // CHECK CART
    // =================================

    if (cart.length === 0) {

        alert(
            "Please add at least one service before booking!"
        );

        return false;

    }


    // =================================
    // GET USER DATA
    // =================================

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


    // =================================
    // VALIDATION
    // =================================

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

        if (bookingButton) {

            bookingButton.disabled = true;

            bookingButton.innerText =
                "Sending Email...";

        }


        // =================================
        // SEND DATA TO VERCEL API
        // =================================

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


        // =================================
        // READ RESPONSE
        // =================================

        const result =
            await response.json();


        console.log(
            "Server Response:",
            result
        );


        // =================================
        // SUCCESS
        // =================================

        if (
            response.ok &&
            result.success
        ) {

            alert(
                "Booking Confirmed!\n\n" +
                "Confirmation email has been sent to:\n" +
                email
            );


            // RESET CART

            resetCart();


            // RESET FORM

            const form =
                document.getElementById(
                    "bookingForm"
                );


            if (form) {

                form.reset();

            }

        }


        // =================================
        // SERVER ERROR
        // =================================

        else {

            alert(
                result.message ||
                "Unable to send booking email."
            );

        }

    }


    // =================================
    // NETWORK ERROR
    // =================================

    catch (error) {

        console.error(
            "❌ Booking Error:",
            error
        );


        alert(
            "Something went wrong while booking."
        );

    }


    // =================================
    // ENABLE BUTTON
    // =================================

    finally {

        if (bookingButton) {

            bookingButton.disabled =
                false;

            bookingButton.innerText =
                "Book Service";

        }

    }


    return false;

}