import nodemailer from "nodemailer";
import dotenv from "dotenv";
dotenv.config();

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

const sendEmail = async (toEmail, subject, htmlMessage) => {
  try {
    const info = await transporter.sendMail({
      from: `RentACamper <${process.env.EMAIL_USER}>`,
      to: toEmail,
      subject: subject,
      html: htmlMessage,
    });
    console.log("Email sent:", info.messageId);
  } catch (error) {
    console.log("Email error:", error);
    throw error;
  }
};

export default sendEmail;
