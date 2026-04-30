"use server";

import nodemailer from "nodemailer";

export async function submitLead(formData: FormData) {
  try {
    const name = formData.get("name") as string;
    const phone = formData.get("phone") as string;
    const carModel = formData.get("carModel") as string;
    const service = formData.get("service") as string;
    const message = formData.get("message") as string;

    if (!name || !phone || !carModel || !service) {
      return { success: false, error: "Please fill out all required fields." };
    }

    // Configure the SMTP transporter
    // These environment variables should be set in .env.local
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT) || 587,
      secure: process.env.SMTP_SECURE === "true", // true for port 465, false for other ports
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    // Email content
    const mailOptions = {
      from: `"Carhub Detailing Leads" <${process.env.SMTP_USER}>`,
      to: process.env.CONTACT_EMAIL || process.env.SMTP_USER,
      subject: `New Lead: ${name} - ${service}`,
      text: `
        New Lead Details:
        -----------------
        Name: ${name}
        Phone: ${phone}
        Car Model: ${carModel}
        Service: ${service}
        Message: ${message || "N/A"}
      `,
      html: `
        <h3>New Lead Details</h3>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Phone:</strong> ${phone}</p>
        <p><strong>Car Model:</strong> ${carModel}</p>
        <p><strong>Service:</strong> ${service}</p>
        <p><strong>Message:</strong> ${message || "N/A"}</p>
      `,
    };

    // Send the email
    await transporter.sendMail(mailOptions);

    return { success: true, message: "Thank you! Your inquiry has been sent." };
  } catch (error) {
    console.error("Error sending email:", error);
    
    // For local testing/demo if env vars are missing
    if (!process.env.SMTP_USER) {
        return { success: true, message: "Demo Mode: Form submitted successfully (SMTP not configured)." };
    }

    return { success: false, error: "Failed to send inquiry. Please try again later." };
  }
}
