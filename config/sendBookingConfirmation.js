import sendEmail from "../email.js";

const sendBookingConfirmation = async (email, firstName, camperName, startDate, endDate, totalPrice) => {
  const subject = "🚐 Booking juaj u krijua me sukses!";

  const message = `
    <div style="font-family: Arial, sans-serif; color: #333;">
      <h2>👋 Përshëndetje ${firstName},</h2>
      
      <p>
        Jemi të lumtur të ju njoftojmë se booking juaj për kamperin <strong>${camperName}</strong> është pranuar me sukses!
      </p>

      <div style="margin: 20px 0; padding: 15px; background-color: #f8f8f8; border-radius: 8px;">
        <h3 style="margin-top: 0;">📋 Detajet e Booking-ut:</h3>
        <ul style="list-style: none; padding-left: 0;">
          <li>🛏️ Kamper: <strong>${camperName}</strong></li>
          <li>📅 Data e nisjes: <strong>${startDate}</strong></li>
          <li>📅 Data e kthimit: <strong>${endDate}</strong></li>
          <li>💰 Çmimi total: <strong>€${totalPrice}</strong></li>
          <li>⏳ Statusi: <strong>pending</strong></li>
        </ul>
      </div>

      <p>
        📌 Ju lutemi prisni konfirmimin nga ekipi ynë për të vazhduar me pagesën.
      </p>

      <p>
        🚀 Jemi shumë të entuziazmuar që po filloni një aventurë me RentACamper. 
        Nëse keni ndonjë pyetje, mos hezitoni të na kontaktoni.
      </p>

      <p>
        Udhëtim të mbarë dhe përplot kujtime të bukura! 🌄
        <br/>
        <strong>Ekipi i RentACamper</strong> 🚐
      </p>

      <hr style="margin-top: 40px;" />
      <p style="font-size: 12px; color: #888;">
        Ky email është dërguar automatikisht. Ju lutemi, mos e ktheni përgjigjen.
      </p>
    </div>
  `;

  await sendEmail(email, subject, message);
};

export default sendBookingConfirmation;
