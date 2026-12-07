const { Resend } = require("resend");

const resend = new Resend(process.env.RESEND_API_KEY);

module.exports = async function handler(req, res) {
    if (req.method !== "POST") {
        return res
            .status(405)
            .json({ success: false, error: "Method not allowed" });
    }

    const { name, contact, business, message, botcheck } = req.body || {};

    if (botcheck) {
        return res.status(200).json({ success: true });
    }

    if (!name || !contact || !message) {
        return res
            .status(400)
            .json({ success: false, error: "Missing required fields" });
    }

    try {
        const { error } = await resend.emails.send({
            from: "Kagesite Leads <onboarding@resend.dev>",
            to: process.env.CONTACT_EMAIL,
            subject: `New Kagesite Lead: ${name}${business ? ` (${business})` : ""}`,
            text: [
                `Name: ${name}`,
                `Phone / Email: ${contact}`,
                `Business / Trade: ${business || "N/A"}`,
                ``,
                `Message:`,
                message,
            ].join("\n"),
        });

        if (error) {
            console.error("Resend API error:", error);
            return res
                .status(500)
                .json({ success: false, error: error.message });
        }

        return res.status(200).json({ success: true });
    } catch (err) {
        console.error("Server error:", err);
        return res
            .status(500)
            .json({ success: false, error: "Failed to send email" });
    }
};
