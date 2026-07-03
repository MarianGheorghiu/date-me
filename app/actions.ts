"use server";

export async function sendContactForm(payload: Record<string, any>) {
    const formId = process.env.FORMSPREE_FORM_ID;

    if (!formId) {
        console.error("Formspree ID is missing in environment variables.");
        return { success: false, error: "Eroare de configurare pe server." };
    }

    try {
        const response = await fetch(`https://formspree.io/f/${formId}`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Accept: "application/json",
            },
            body: JSON.stringify(payload),
        });

        if (response.ok) {
            return { success: true };
        }

        return { success: false, error: "A apărut o problemă la trimitere." };
    } catch (err) {
        console.error("Formspree error:", err);
        return { success: false, error: "Eroare de rețea." };
    }
}
