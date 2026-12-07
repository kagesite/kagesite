import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export default async function handler(req, res) {
    if (req.method !== "POST") {
        return res
            .status(405)
            .json({ success: false, error: "Method not allowed " });
    }

    const { name, contact, business, message, botcheck } = req.body || {}

    if (botcheck) {
        return res.status(200).json({success: true})
    }

    if (!name || !contact || !message ) {
        return res.status(400).json({ success: false, error: "Missing required fields"});
    }

    try {
        await resend.emails.send({
            from:"Kagesite Leads <onboarding@resend.dev>",
            to: process.env.CONTACT_EMAIL,
            subject: `New Kagesite Lead: ${name}${business ? ` (${busienss})` : ""}`,
            text: [
                `Name: ${name}`,
                `Phone: / Email: ${contact}`,
                `Business / Trade: ${business || "N/A"}`,
                ``,
                `Message:`,
                message
            ].join('\n')
        });

        return res.status(200).json({ success: true });
    } catch (error) {
        console.error("Resend error: ", error)
        return res.status(500).json({ success: false, error: "Faield to send email" });
    }
    
    
}
