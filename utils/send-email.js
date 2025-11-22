import { emailTemplates } from "./email-template.js"
import dayjs from "dayjs";
import transporter,{ accountEmail } from "../config/nodemailer.js";

export const sendReminderEmail = async ({ to, type, subscription }) => {
    if(!to || !type || !subscription) {
        throw new Error("Missing required parameters: to, type, and subscription are required");
    }

    console.log(`Preparing to send email to: ${to}, type: ${type}`);

    const template=emailTemplates.find((t)=>t.label === type);

    if(!template){
        throw new Error(`Invalid email type: ${type}. Available types: ${emailTemplates.map(t => t.label).join(', ')}`);
    }

    const mailInfo={
        userName:subscription.user.name,
        subscriptionName:subscription.name,
        renewalDate:dayjs(subscription.renewalDate).format('MMM D, YYYY'),
        planName:subscription.name,
        price: `${subscription.currency} ${subscription.price} (${subscription.frequency})`,
        paymentMethod:subscription.paymentMethod,
    }

    const message=template.generateBody(mailInfo);
    const subject=template.generateSubject(mailInfo);

    const mailOptions={
        from:accountEmail,
        to:to,
        subject:subject,
        html:message,
    }
    
    try {
        const info = await transporter.sendMail(mailOptions);
        console.log('Email sent:', info.response);
        return info;
    } catch (error) {
        console.error('Error sending email:', error);
        throw error;
    }
}