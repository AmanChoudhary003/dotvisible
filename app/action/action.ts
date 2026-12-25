"use server";

export interface FormState {
  success: boolean;
  message: string;
}

export async function submitContactForm(
  prevState: FormState,
  formData: FormData,
): Promise<FormState> {
  const name = formData.get("name")?.toString().trim();
  const email = formData.get("email")?.toString().trim();
  const whatsapp = formData.get("whatsapp")?.toString().trim();
  const service = formData.get("service")?.toString().trim();
  const about = formData.get("about")?.toString().trim();

  if (!name || !email) {
    return {
      success: false,
      message: "Please fill out the required fields (Name and Email).",
    };
  }

  try {
    // TODO: Replace with your email service (e.g., Resend, Nodemailer)
    console.log("Form submission received:", {
      name,
      email,
      whatsapp,
      service,
      about,
    });

    await new Promise((resolve) => setTimeout(resolve, 1000));

    return {
      success: true,
      message: "Message sent! We will get back to you shortly.",
    };
  } catch (error) {
    console.error("Error submitting form:", error);
    return {
      success: false,
      message: "Something went wrong. Please try again later.",
    };
  }
}
