const nodemailer = require("nodemailer");

async function sendLoginNotification(toEmail, name) {
  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: "bishupandit07@gmail.com",         // your Gmail
        pass: "kwewoumiphzwrdcn",            // your App Password (no spaces)
      },
    });

    const mailOptions = {
      from: '"Vaidik Vidhan" <yourgmail@gmail.com>',
      to: toEmail,
      subject: "🔔 Login Alert - Vaidik Vidhan",
      html: `<p>Hello <strong>${name}</strong>,</p>
             <p>You have successfully logged into <b>Vaidik Vidhan</b>.</p>
             <p>If this wasn’t you, please secure your account.</p>
             <br/>
             <p>🕉️ Thank you for using our platform.</p>`,
    };

    await transporter.sendMail(mailOptions);
    console.log("✅ Login notification sent to:", toEmail);
  } catch (error) {
    console.error("❌ Failed to send email:", error);
  }
}

module.exports = sendLoginNotification;
