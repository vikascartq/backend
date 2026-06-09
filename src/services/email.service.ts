import nodemailer from "nodemailer";
console.log("Email service initialized with user:", process.env.EMAIL_USER);
console.log("Email service initialized with host:", "gmail.com");
const transporter = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 465,
    secure: true, // true for 465, false for 587
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
    },
});

export const verifySmtpConnection = async () => {
    try {
        console.log("Verifying SMTP connection...");
        await transporter.verify();
        console.log("SMTP connection verified successfully");
        console.log("SMTP connection is ready");
    } catch (error) {
        console.error("SMTP connection failed:", error);
        throw error;
    }
};

export const sendOtpEmail = async (email: string, otp: string) => {
    console.log("Sending OTP email to:", email);

    await transporter.sendMail({
        from: `"REQ King" <${process.env.EMAIL_USER}>`,
        to: email,
        subject: "Your OTP Code",
        html: `<h3>Your OTP is: ${otp}</h3>`,
    });
};