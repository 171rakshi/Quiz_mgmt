import nodemailer from "nodemailer";

export const sendResultEmail = async (to, attemptId) => {
  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
      }
    });

    const resultLink = `http://localhost:5173/result/${attemptId}`;

    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to,
      subject: "Test Completed - View Your Result",
      html: `
        <div style="font-family: Arial; padding: 20px;">
          <h2> Test Submitted Successfully</h2>
          <p>You can view your result by clicking the button below:</p>

          <a href="${resultLink}" 
             style="
               display:inline-block;
               padding:10px 20px;
               background:#007bff;
               color:white;
               text-decoration:none;
               border-radius:5px;
               margin-top:10px;
             ">
            View Results
          </a>

          <p style="margin-top:20px;">All the best </p>
        </div>
      `
    });

    console.log(" Mail sent");

  } catch (err) {
    console.error("Mail error:", err);
  }
};
