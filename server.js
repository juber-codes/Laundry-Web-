const express = require("express");
const nodemailer = require("nodemailer");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static(__dirname));

app.post("/send-booking", async (req, res) => {
  const { name, email, phone, services, total } = req.body;

  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: "juber.atar.3009@gmail.com",
        pass: "juber1804"
      }
    });

    await transporter.sendMail({
      from: "juberattar75@gmail.com",
      to: email,
      subject: "Laundry Service Booking Confirmation",
      text: `
Booking Confirmed!

Name: ${name}
Email: ${email}
Phone: ${phone}

Services:
${services.join("\n")}

Total Amount: ₹${total}
      `
    });

    res.json({ success: true });
  } catch (error) {
    console.log(error);
    res.json({ success: false });
  }
});

app.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});
