import sendEmail from "./email.js";  // supozon që ke këtë modul për dërgimin e email-it

const sendBookingStatusEmail = async (email, firstName, status) => {
  const capitalizedStatus = status.charAt(0).toUpperCase() + status.slice(1);
  const subject = `🚐 Statusi i Rezervimit Tuaj: ${capitalizedStatus} 🎉`;

  const statusMessages = {
    pending: "Rezervimi juaj është në pritje për konfirmim. Ju lutemi prisni konfirmimin nga ekipi ynë.",
    confirmed: "Rezervimi juaj është konfirmuar! 🎉 Ju jeni gati për aventurën tuaj me RentACamper.",
    paid: "Faleminderit! Pagesa juaj u pranua dhe rezervimi është i konfirmuar. Udhëtim të mbarë! 💳✅",
    cancelled: "Na vjen keq që rezervimi juaj u anulua. Nëse dëshironi ndihmë, na kontaktoni. 🙁"
  };

  const message = `
    <h2>Përshëndetje, ${firstName}! 👋</h2>
    <p>${statusMessages[status] || "Statusi i rezervimit tuaj është përditësuar."}</p>
    <p>📅 <strong>Statusi aktual:</strong> ${capitalizedStatus}</p>
    <hr/>
    <p>
      Nëse keni ndonjë pyetje ose nevojë për ndihmë, mos hezitoni të na kontaktoni.<br/>
      🌟 Faleminderit që zgjodhët RentACamper – aventura juaj fillon këtu!
    </p>
    <small style="color:gray;">Ky është një email automatik, ju lutemi mos përgjigjuni direkt.</small>
  `;

  try {
    await sendEmail(email, subject, message);
  } catch (error) {
    console.error("Error sending booking status email:", error);
  }
};

export default sendBookingStatusEmail;
