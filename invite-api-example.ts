import nodemailer from 'nodemailer';

/**
 * BACKEND EXAMPLE: Invitation Logic
 * 
 * This file is a reference for your backend implementation.
 * To use this, you will need to install nodemailer:
 * npm install nodemailer
 * npm install --save-dev @types/nodemailer
 */

interface InviteRequestBody {
  email: string;
}

/**
 * Example function to send an invitation email.
 * You can integrate this into an Express route or an AWS Lambda/Google Cloud Function.
 */
export async function sendPlanterInvite(email: string) {
  try {
    // 1. Setup Transporter for Ethereal (Testing)
    // In a real app, you would use credentials from your .env file
    // For portfolio demos, you can generate a test account on the fly:
    const testAccount = await nodemailer.createTestAccount();

    const transporter = nodemailer.createTransport({
      host: "smtp.ethereal.email",
      port: 587,
      secure: false, // true for 465, false for other ports
      auth: {
        user: testAccount.user, // Replace with process.env.EMAIL_USER for production
        pass: testAccount.pass, // Replace with process.env.EMAIL_PASS for production
      },
    });

    // 2. Define the Frontend Registration Link
    // Ensure the URL matches your frontend's domain/port
    const frontendUrl = process.env.FRONTEND_URL || 'http://localhost:3000';
    const registerLink = `${frontendUrl}/signUp/registerPlanter?email=${encodeURIComponent(email)}`;

    // 3. Define the Email Content
    const mailOptions = {
      from: '"Thicket Operations" <noreply@thicket.com>',
      to: email,
      subject: "Invitation: Register as a Thicket Planter",
      text: `Welcome! Please register at: ${registerLink}`, // Plain text fallback
      html: `
        <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e0e0e0; border-radius: 8px;">
          <h2 style="color: #2e7d32;">Welcome to Thicket!</h2>
          <p>You have been invited by a manager to join the Thicket platform as a planter.</p>
          <p>To get started and set up your account, please click the button below:</p>
          <div style="text-align: center; margin: 30px 0;">
            <a href="${registerLink}" 
               style="background-color: #2e7d32; color: white; padding: 12px 24px; text-decoration: none; border-radius: 4px; font-weight: bold; display: inline-block;">
              Complete Registration
            </a>
          </div>
          <p style="font-size: 12px; color: #666;">
            If the button doesn't work, copy and paste this link into your browser:<br>
            <a href="${registerLink}">${registerLink}</a>
          </p>
          <hr style="border: 0; border-top: 1px solid #eeeeee; margin: 20px 0;">
          <p style="font-size: 12px; color: #999; text-align: center;">
            &copy; ${new Date().getFullYear()} Thicket Management System
          </p>
        </div>
      `,
    };

    // 4. Send the Email
    const info = await transporter.sendMail(mailOptions);

    // 5. Logging for Portfolio Demos
    // Ethereal gives you a URL to view the sent email in your browser
    console.log("-----------------------------------------");
    console.log("INVITE SENT TO:", email);
    console.log("Message ID:", info.messageId);
    console.log("Preview URL:", nodemailer.getTestMessageUrl(info));
    console.log("-----------------------------------------");

    return {
      success: true,
      previewUrl: nodemailer.getTestMessageUrl(info),
    };
  } catch (error) {
    console.error("Error sending invite:", error);
    throw new Error("Failed to send invitation email.");
  }
}

/* 
  EXPRESS ROUTE EXAMPLE:
  
  app.post('/api/planters/invite', async (req, res) => {
    try {
      const { email } = req.body;
      const result = await sendPlanterInvite(email);
      res.status(200).json(result);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  });
*/
