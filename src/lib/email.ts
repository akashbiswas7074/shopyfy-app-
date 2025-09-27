import nodemailer from 'nodemailer';

const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST,
  port: parseInt(process.env.EMAIL_PORT || '587'),
  secure: false, // true for 465, false for other ports
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

export interface EmailOptions {
  to: string;
  subject: string;
  html: string;
  text?: string;
}

export const sendEmail = async (options: EmailOptions) => {
  try {
    const mailOptions = {
      from: process.env.EMAIL_FROM,
      to: options.to,
      subject: options.subject,
      html: options.html,
      text: options.text,
    };

    const info = await transporter.sendMail(mailOptions);
    console.log('Email sent: ', info.messageId);
    return info;
  } catch (error) {
    console.error('Error sending email: ', error);
    throw error;
  }
};

// Email templates
export const emailTemplates = {
  welcome: (name: string, verificationLink: string) => ({
    subject: 'Welcome to Shopify Clone - Verify Your Email',
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h1 style="color: #008060;">Welcome to Shopify Clone!</h1>
        <p>Hi ${name},</p>
        <p>Thank you for signing up! Please verify your email address by clicking the button below:</p>
        <a href="${verificationLink}" style="background-color: #008060; color: white; padding: 12px 24px; text-decoration: none; border-radius: 4px; display: inline-block;">Verify Email</a>
        <p>If the button doesn't work, copy and paste this link into your browser:</p>
        <p>${verificationLink}</p>
        <p>Best regards,<br>The Shopify Clone Team</p>
      </div>
    `
  }),

  passwordReset: (name: string, resetLink: string) => ({
    subject: 'Reset Your Password - Shopify Clone',
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h1 style="color: #008060;">Reset Your Password</h1>
        <p>Hi ${name},</p>
        <p>You requested to reset your password. Click the button below to reset it:</p>
        <a href="${resetLink}" style="background-color: #008060; color: white; padding: 12px 24px; text-decoration: none; border-radius: 4px; display: inline-block;">Reset Password</a>
        <p>If you didn't request this, please ignore this email.</p>
        <p>This link will expire in 1 hour.</p>
        <p>Best regards,<br>The Shopify Clone Team</p>
      </div>
    `
  }),

  orderConfirmation: (name: string, orderNumber: string, orderDetails: { total: number; status: string }) => ({
    subject: `Order Confirmation #${orderNumber} - Shopify Clone`,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h1 style="color: #008060;">Order Confirmed!</h1>
        <p>Hi ${name},</p>
        <p>Thank you for your order! Your order #${orderNumber} has been confirmed.</p>
        <div style="background-color: #f8f9fa; padding: 20px; border-radius: 4px; margin: 20px 0;">
          <h3>Order Details:</h3>
          <p><strong>Order Number:</strong> ${orderNumber}</p>
          <p><strong>Total:</strong> ₹${orderDetails.total}</p>
          <p><strong>Status:</strong> ${orderDetails.status}</p>
        </div>
        <p>We'll send you another email when your order ships.</p>
        <p>Best regards,<br>The Shopify Clone Team</p>
      </div>
    `
  }),

  orderShipped: (name: string, orderNumber: string, trackingNumber: string) => ({
    subject: `Your Order #${orderNumber} Has Shipped!`,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h1 style="color: #008060;">Your Order Has Shipped!</h1>
        <p>Hi ${name},</p>
        <p>Great news! Your order #${orderNumber} has been shipped.</p>
        <div style="background-color: #f8f9fa; padding: 20px; border-radius: 4px; margin: 20px 0;">
          <h3>Shipping Details:</h3>
          <p><strong>Order Number:</strong> ${orderNumber}</p>
          <p><strong>Tracking Number:</strong> ${trackingNumber}</p>
        </div>
        <p>You can track your package using the tracking number above.</p>
        <p>Best regards,<br>The Shopify Clone Team</p>
      </div>
    `
  })
};
