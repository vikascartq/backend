import nodemailer from "nodemailer";

interface GmailTransportOptions {
    host: string;
    port: number;
    secure: true;
    family: number;
    auth: {
        user?: string;
        pass?: string;
    };
}

export const sendOtpEmail = async (email: string, otp: string) => {
    const transporter = nodemailer.createTransport({
        host: "smtp.gmail.com",
        port: 465,
        secure: true,
        family: 4,
        auth: {
            user: process.env.EMAIL_USER,
            pass: process.env.EMAIL_PASS,
        },
    } as GmailTransportOptions);
    await transporter.sendMail({
        from: `"REQ King" <${process.env.EMAIL_USER}>`,
        to: email,
        subject: "Your OTP Code",
        html: `<h3>Your OTP is: ${otp}</h3>`,
    });
};