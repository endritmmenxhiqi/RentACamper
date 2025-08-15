import sendEmail from "./email.js";

const sendWelcomeEmail = async (email, firstName) => {
  try {
    const subject = "Mirësevini në RentACamper! 🚐✨";

    const message = `
      <h2>Përshëndetje, ${firstName}! 👋</h2>
      <p>
        Faleminderit që u regjistruat në RentACamper – vendi ideal për t’u nisur në aventura të paharrueshme me kamperin tuaj të preferuar.
      </p>
      <p>
        Jemi shumë të lumtur që na zgjodhët!  
        Eksploroni, udhëtoni dhe krijoni kujtime të bukura duke shijuar lirinë dhe komoditetin që ofron kamperi.
      </p>
      <p>
        Nëse keni ndonjë pyetje apo nevojë për ndihmë, jemi gjithmonë këtu për ju.
      </p>
      <p>
        Udhëtim të mbarë dhe aventura të mrekullueshme!  
        <br/>
        🌟 Ekipi i RentACamper
      </p>
      <hr/>
      <small>Ky email është dërguar automatikisht. Ju lutemi mos përgjigjni direkt.</small>
    `;

    await sendEmail(email, subject, message);
  } catch (error) {
    console.error("Error sending welcome email:", error);
  }
};

export default sendWelcomeEmail;
