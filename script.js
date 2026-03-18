let cart = [];
let total = 0;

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
