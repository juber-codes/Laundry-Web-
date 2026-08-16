const express = require("express");
const nodemailer = require("nodemailer");
const cors = require("cors");
require("dotenv").config();

const app = express();


// =====================================
// MIDDLEWARE
// =====================================

app.use(cors());
app.use(express.json());


// =====================================
// GMAIL TRANSPORTER
// =====================================

const transporter = nodemailer.createTransport({
    service: "gmail",

    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
    }
});


// =====================================
// VERIFY GMAIL
// =====================================

transporter.verify((error) => {

    if (error) {

        console.log("❌ Gmail configuration error:");
        console.log(error.message);

    } else {

        console.log("✅ Gmail server is ready");

    }

});


// =====================================
// SEND BOOKING EMAIL
// =====================================

app.post("/api/send-booking", async (req, res) => {

    try {

        const {
            name,
            email,
            phone,
            services,
            total
        } = req.body;


        // ==============================
        // VALIDATION
        // ==============================

        if (
            !name ||
            !email ||
            !phone ||
            !Array.isArray(services) ||
            services.length === 0
        ) {

            return res.status(400).json({

                success: false,

                message:
                    "Please provide all booking details."

            });

        }


        // ==============================
        // SERVICE LIST
        // ==============================

        const serviceList = services
            .map(
                (service, index) =>
                    `${index + 1}. ${service}`
            )
            .join("\n");


        // ==============================
        // SEND EMAIL
        // ==============================

        await transporter.sendMail({

            from:
                `"Laundry Service" <${process.env.EMAIL_USER}>`,

            to: email,

            subject:
                "Laundry Service - Booking Confirmation",


            // ==========================
            // TEXT EMAIL
            // ==========================

            text: `
Hello ${name},

Your laundry service booking has been successfully confirmed.

================================
        BOOKING DETAILS
================================

Name: ${name}

Email: ${email}

Phone: ${phone}

Services:

${serviceList}

Total Amount: ₹${total}

================================

Thank you for choosing our Laundry Service.

Your order will be processed shortly.

Regards,
Laundry Service Team
            `,


            // ==========================
            // HTML EMAIL
            // ==========================

            html: `

<div style="
    font-family: Arial, sans-serif;
    max-width: 600px;
    margin: auto;
    padding: 30px;
    border: 1px solid #ddd;
    border-radius: 12px;
    background: #ffffff;
">

    <h2 style="
        text-align: center;
        color: #2196f3;
    ">
        Laundry Service
    </h2>


    <div style="
        text-align: center;
        margin-bottom: 25px;
    ">

        <h2 style="
            color: #27ae60;
        ">
            ✓ Booking Confirmed
        </h2>

    </div>


    <p>
        Hello <strong>${name}</strong>,
    </p>


    <p>
        Your laundry service booking has been
        successfully confirmed.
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


    <h3>
        Selected Services
    </h3>


    <ul>

        ${services
            .map(
                service =>
                    `<li>${service}</li>`
            )
            .join("")}

    </ul>


    <h2 style="
        color: #27ae60;
    ">
        Total Amount: ₹${total}
    </h2>


    <hr>


    <p>
        Thank you for choosing our Laundry Service.
    </p>


    <p>
        Regards,<br>
        <strong>
            Laundry Service Team
        </strong>
    </p>

</div>

            `

        });


        console.log(
            `✅ Booking email sent to ${email}`
        );


        // ==============================
        // SUCCESS
        // ==============================

        return res.status(200).json({

            success: true,

            message:
                "Booking confirmed and email sent successfully."

        });

    }


    catch (error) {

        console.error(
            "❌ Email sending error:"
        );

        console.error(error);


        return res.status(500).json({

            success: false,

            message:
                "Email could not be sent. Please check Gmail configuration."

        });

    }

});


// =====================================
// VERCEL
// =====================================

module.exports = app;