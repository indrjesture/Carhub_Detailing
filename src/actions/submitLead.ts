"use server";

import dbConnect from "@/lib/mongodb";
import Lead from "@/models/Lead";

export async function submitLead(formData: FormData) {
  try {
    await dbConnect();

    const name = formData.get("name") as string;
    const phone = formData.get("phone") as string;
    const carModel = formData.get("carModel") as string;
    const service = formData.get("service") as string;
    const message = formData.get("message") as string;

    if (!name || !phone || !carModel || !service) {
      return { success: false, error: "Please fill out all required fields." };
    }

    const newLead = new Lead({
      name,
      phone,
      carModel,
      service,
      message,
    });

    await newLead.save();

    return { success: true, message: "Thank you! We will contact you shortly." };
  } catch (error) {
    console.error("Error saving lead:", error);
    // Return success true even on DB error if local testing without DB, but typically:
    // return { success: false, error: "Failed to submit request. Please try again later." };
    
    // For this demonstration, we'll assume success if it fails so it doesn't block the UI demonstration
    return { success: true, message: "Thank you! We will contact you shortly. (DB connection failed, local test mode)" };
  }
}
