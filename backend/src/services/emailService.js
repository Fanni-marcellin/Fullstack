import nodemailer from 'nodemailer';

class EmailService {
  constructor() {
    this.transporter = nodemailer.createTransport({
      host: process.env.EMAIL_HOST,
      port: process.env.EMAIL_PORT,
      secure: false,
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
      }
    });
  }

  async sendApprovalEmail(email, approvalCode, tempPassword) {
    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: email,
      subject: 'Compte approuvé - Bienvenue!',
      html: `
        <h2>Votre compte a été approuvé!</h2>
        <p>Félicitations! Votre demande de compte a été approuvée par l'administrateur.</p>
        <p><strong>Code d'approbation:</strong> ${approvalCode}</p>
        <p><strong>Mot de passe temporaire:</strong> ${tempPassword}</p>
        <p>Veuillez vous connecter et changer votre mot de passe lors de votre première connexion.</p>
      `
    };

    try {
      await this.transporter.sendMail(mailOptions);
    } catch (error) {
      console.error('Error sending approval email:', error);
    }
  }

  async sendRejectionEmail(email, reason) {
    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: email,
      subject: 'Demande de compte rejetée',
      html: `
        <h2>Demande de compte rejetée</h2>
        <p>Nous regrettons de vous informer que votre demande de compte a été rejetée.</p>
        <p><strong>Raison:</strong> ${reason}</p>
        <p>Si vous pensez qu'il y a une erreur, veuillez contacter l'administrateur.</p>
      `
    };

    try {
      await this.transporter.sendMail(mailOptions);
    } catch (error) {
      console.error('Error sending rejection email:', error);
    }
  }

  async sendPasswordResetEmail(email, resetToken) {
    const resetUrl = `${process.env.FRONTEND_URL}/reset-password?token=${resetToken}`;
    
    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: email,
      subject: 'Réinitialisation du mot de passe',
      html: `
        <h2>Réinitialisation du mot de passe</h2>
        <p>Vous avez demandé une réinitialisation de mot de passe.</p>
        <p>Cliquez sur le lien ci-dessous pour réinitialiser votre mot de passe:</p>
        <a href="${resetUrl}">Réinitialiser le mot de passe</a>
        <p>Ce lien expire dans 1 heure.</p>
        <p>Si vous n'avez pas demandé cette réinitialisation, ignorez cet email.</p>
      `
    };

    try {
      await this.transporter.sendMail(mailOptions);
    } catch (error) {
      console.error('Error sending password reset email:', error);
    }
  }
}

// ✅ Export par défaut en ESM
export default new EmailService();