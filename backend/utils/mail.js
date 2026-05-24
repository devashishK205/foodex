import nodemailer from "nodemailer";

export const sendOtpMail = async (email, otp) => {

  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.EMAIL,
      pass: process.env.EMAIL_PASS
    }
  });

  await transporter.sendMail({
    from: process.env.EMAIL,
    to: email,
    subject: "Foodex Password Reset OTP",
    html: `<h2>Your OTP is: ${otp}</h2>`
  });

};