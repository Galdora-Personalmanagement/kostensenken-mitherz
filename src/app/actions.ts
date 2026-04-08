"use server"

export async function submitInquiry(prevState: any, formData: FormData) {
  const data = {
    firstName: formData.get("firstName"),
    lastName: formData.get("lastName"),
    email: formData.get("email"),
    zip: formData.get("zip"),
    consumption: formData.get("consumption"),
  };

  const webhookUrl = process.env.N8N_WEBHOOK_URL?.trim();
  if (!webhookUrl) {
    console.error("Missing N8N_WEBHOOK_URL environment variable.");
    return { error: "Webhook URL ist nicht konfiguriert." };
  }

  console.log(`Submitting to webhook: ${webhookUrl}`);
  console.log("Data:", data);

  try {
    const response = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      console.error(`Webhook returned status: ${response.status}`);
      return { error: "Die Anfrage konnte leider nicht gesendet werden." };
    }

    return { success: true };
  } catch (error) {
    console.error("Webhook error:", error);
    return { error: "Ein Netzwerkfehler ist aufgetreten." };
  }
}
