const express = require("express");
const nodemailer = require("nodemailer");
const cors = require("cors");
<<<<<<< HEAD
const path = require("path");
require("dotenv").config();


const app = express();

const PORT = 3000;


/* ================= MIDDLEWARE ================= */

app.use(cors());

app.use(express.json());

app.use(express.urlencoded({
    extended: true
}));


/* ================= STATIC FILES ================= */

app.use(
    express.static(__dirname)
);


/* ================= EMAIL TRANSPORTER ================= */

const transporter = nodemailer.createTransport({

    service: "gmail",

    auth: {

        user: process.env.EMAIL_USER,

        pass: process.env.EMAIL_PASS

    }

});


/* ================= VERIFY EMAIL ================= */

transporter.verify(function(error, success) {

    if (error) {

        console.log(
            "Email configuration error:"
        );

        console.log(error.message);

    }

    else {

        console.log(
            "Email server is ready."
        );

    }

});


/* ================= BOOKING API ================= */

app.post("/send-booking", async (req, res) => {

    try {

        const {
            name,
            email,
            phone,
            services,
            total
        } = req.body;


        /* Validate data */

        if (
            !name ||
            !email ||
            !phone ||
            !services ||
            services.length === 0
        ) {

            return res.status(400).json({

                success: false,

                message:
                    "Please provide all booking details."

            });

        }


        /* Create service list */

        const serviceList =
            services
                .map(
                    (service, index) =>
                        `${index + 1}. ${service}`
                )
                .join("\n");


        /* Email */

        const mailOptions = {

            from: `"Laundry Service" <${process.env.EMAIL_USER}>`,

            to: email,

            subject:
                "Laundry Service - Booking Confirmation",

            text: `
Hello ${name},

Your laundry service booking has been confirmed successfully.

-----------------------------------
BOOKING DETAILS
-----------------------------------

Name: ${name}

Email: ${email}

Phone: ${phone}

Services:
${serviceList}

Total Amount: ₹${total}

-----------------------------------

Thank you for choosing our Laundry Service.

Your order will be processed shortly.

Regards,
Laundry Service Team
            `,

            html: `

                <div style="
                    font-family: Arial, sans-serif;
                    max-width: 600px;
                    margin: auto;
                    border: 1px solid #ddd;
                    border-radius: 10px;
                    padding: 25px;
                ">

                    <h2 style="
                        color: #2196f3;
                        text-align: center;
                    ">
                        Laundry Service
                    </h2>

                    <h3>
                        Booking Confirmed!
                    </h3>

                    <p>
                        Hello <strong>${name}</strong>,
                    </p>

                    <p>
                        Your laundry service booking
                        has been confirmed successfully.
                    </p>

                    <hr>

                    <h3>
                        Booking Details
                    </h3>

                    <p>
                        <strong>Name:</strong>
                        ${name}
                    </p>

                    <p>
                        <strong>Email:</strong>
                        ${email}
                    </p>

                    <p>
                        <strong>Phone:</strong>
                        ${phone}
                    </p>

                    <h4>
                        Selected Services
                    </h4>

                    <ul>

                        ${services
                            .map(
                                service =>
                                    `<li>${service}</li>`
                            )
                            .join("")}

                    </ul>

                    <h3 style="
                        color: #27ae60;
                    ">
                        Total Amount: ₹${total}
                    </h3>

                    <hr>

                    <p>
                        Thank you for choosing
                        our Laundry Service.
                    </p>

                    <p>
                        Regards,<br>
                        <strong>
                            Laundry Service Team
                        </strong>
                    </p>

                </div>

            `

        };


        /* SEND EMAIL */

        await transporter.sendMail(
            mailOptions
        );


        console.log(
            `Booking email sent to ${email}`
        );


        /* SUCCESS RESPONSE */

        res.status(200).json({

            success: true,

            message:
                "Booking confirmed and email sent successfully."

        });

    }


    catch (error) {

        console.error(
            "Email sending error:",
            error
        );


        res.status(500).json({

            success: false,

            message:
                "Email could not be sent. Please check your email configuration."

        });

    }

});


/* ================= HOME ================= */

app.get("/", (req, res) => {

    res.sendFile(
        path.join(
            __dirname,
            "index.html"
        )
    );

});


/* ================= SERVER ================= */

app.listen(
    PORT,
    () => {

        console.log(
            `Server running at http://localhost:${PORT}`
        );

    }
);
=======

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
>>>>>>> adbb1dc47c044d0b4e105e7c972873c0ffecdbdd
