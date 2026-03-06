const nodemailer = require("nodemailer");
const fs = require("fs");

async function sendEmailReport() {
  const transporter = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 465, // Use 587 for TLS
    secure: true, // True for 465, false for 587
    auth: {
      user: "hanumantbhojane1995@gmail.com",
      pass: "iaxuxiraoeasnapd", // Use App Password for Gmail
    },
  });

  // Attach the Allure report ZIP
  const mailOptions = {
    from: "hanumantbhojane1995@gmail.com",
    to: "bhanumant5@gmail.com",
    subject: "Allure Test Report",
    html: `<p>View the <a href="https://bhanumant.github.io/homeloan-project/allure-report/" target="_blank">Allure Test Report</a>.</p>`,
  };

  try {
    let info = await transporter.sendMail(mailOptions);
    console.log("Email sent: " + info.response);
  } catch (error) {
    console.error("Error sending email:", error);
  }
}

// Run the function
sendEmailReport();
