// backend/utils/mailer.js
import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

export const sendOrderStatusMail = async (to, orderId, status) => {
  try {
    await transporter.sendMail({
      from: `"Food Delivery" <${process.env.EMAIL_USER}>`,
      to,
      subject: `Your Order #${orderId} is now ${status}`,
      text: `Hello, your order (${orderId}) status has been updated to "${status}".`,
      html: `<p>Hello,</p>
             <p>Your order <b>#${orderId}</b> status has been updated to: <b>${status}</b>.</p>
             <p>Thank you for ordering with us 🚀</p>`,
    });
  } catch (err) {
    console.error("Error sending email:", err);
  }
};
