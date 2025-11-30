import nodemailer from "nodemailer";

const sendEmail = async (to, subject, message) => {
  try {
    // Email account using Gmail (or you can use Mailtrap)
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,  // Gmail
        pass: process.env.EMAIL_PASS   // App password
      }
    });

    const mailOptions = {
      from: `"Clothing Store" <${process.env.EMAIL_USER}>`,
      to,
      subject,
      html: message
    };

    await transporter.sendMail(mailOptions);
    console.log("📧 Email sent successfully!");
  } catch (error) {
    console.error("❌ Email Send Error:", error.message);
  }
};

export default sendEmail;
