import nodemailer from 'nodemailer';

// Create transporter with fresh Ethereal credentials
const createTransporter = async () => {
  try {
    // Always generate fresh Ethereal credentials for reliable delivery
    console.log('Creating email transporter with fresh Ethereal credentials...');
    const testAccount = await nodemailer.createTestAccount();
    
    console.log('=== EMAIL SERVICE INITIALIZED ===');
    console.log('Service: Ethereal Email (Test Service)');
    console.log('Host:', testAccount.smtp.host);
    console.log('Port:', testAccount.smtp.port);
    console.log('User:', testAccount.user);
    console.log('Preview URL: https://ethereal.email');
    console.log('====================================');
    
    const transporter = nodemailer.createTransport({
      host: testAccount.smtp.host,
      port: testAccount.smtp.port,
      secure: false, // true for 465, false for other ports
      auth: {
        user: testAccount.user,
        pass: testAccount.pass,
      },
      tls: {
        rejectUnauthorized: false
      }
    });

    // Verify transporter
    await transporter.verify();
    console.log('✅ Email transporter verified and ready');
    
    return transporter;
  } catch (error) {
    console.error('❌ Error creating email transporter:', error);
    throw error;
  }
};

// Send login notification email (only for customers)
export const sendLoginNotification = async (userEmail, username) => {
  try {
    const transporter = await createTransporter();
    
    const mailOptions = {
      from: `"${process.env.EMAIL_FROM_NAME || 'Fashion Store'}" <${
        process.env.EMAIL_FROM || 'no-reply@fashionstore.com'
      }>`,
      to: userEmail,
      subject: 'Welcome Back! - Login Notification',
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <div style="background-color: #f8f9fa; padding: 20px; text-align: center;">
            <h1 style="color: #333; margin: 0;">Welcome Back!</h1>
          </div>
          
          <div style="padding: 20px; background-color: white;">
            <p>Hello <strong>${username}</strong>,</p>
            
            <p>We noticed you just logged into your Fashion Store account. If this was you, you can ignore this email.</p>
            
            <div style="background-color: #f8f9fa; padding: 15px; border-radius: 5px; margin: 20px 0;">
              <p style="margin: 0; color: #666;">
                <strong>Login Details:</strong><br>
                Time: ${new Date().toLocaleString()}<br>
                Account: ${userEmail}
              </p>
            </div>
            
            <p>If you didn't log in to your account, please contact our support team immediately.</p>
            
            <div style="text-align: center; margin: 30px 0;">
              <a href="${process.env.BASE_URL || 'http://localhost:3000'}/Shop" 
                 style="background-color: #007bff; color: white; padding: 12px 24px; text-decoration: none; border-radius: 5px; display: inline-block;">
                Continue Shopping
              </a>
            </div>
            
            <p style="color: #666; font-size: 14px;">
              Thank you for choosing Fashion Store!<br>
              Best regards,<br>
              The Fashion Store Team
            </p>
          </div>
          
          <div style="background-color: #f8f9fa; padding: 15px; text-align: center; font-size: 12px; color: #666;">
            <p>This is an automated message. Please do not reply to this email.</p>
          </div>
        </div>
      `,
    };

    const info = await transporter.sendMail(mailOptions);
    console.log('Login notification email sent:', info.messageId);
    return true;
  } catch (error) {
    console.error('Error sending login notification email:', error);
    return false;
  }
};

// Send forgot password email
export const sendForgotPasswordEmail = async (userEmail, resetToken) => {
  try {
    const transporter = await createTransporter();
    
    const resetUrl = `${
      process.env.BASE_URL || 'http://localhost:3000'
    }/reset-password?token=${resetToken}`;

    const mailOptions = {
      from: `"${process.env.EMAIL_FROM_NAME || 'Fashion Store'}" <${
        process.env.EMAIL_FROM || 'no-reply@fashionstore.com'
      }>`,
      to: userEmail,
      subject: 'Password Reset Request - Fashion Store',
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <div style="background-color: #f8f9fa; padding: 20px; text-align: center;">
            <h1 style="color: #333; margin: 0;">Password Reset Request</h1>
          </div>
          
          <div style="padding: 20px; background-color: white;">
            <p>Hello,</p>
            
            <p>We received a request to reset your password for your Fashion Store account. Click the button below to reset your password:</p>
            
            <div style="text-align: center; margin: 30px 0;">
              <a href="${resetUrl}" 
                 style="background-color: #dc3545; color: white; padding: 12px 24px; text-decoration: none; border-radius: 5px; display: inline-block;">
                Reset Password
              </a>
            </div>
            
            <p>Or copy and paste this link into your browser:</p>
            <p style="word-break: break-all; color: #007bff;">${resetUrl}</p>
            
            <div style="background-color: #fff3cd; border: 1px solid #ffeaa7; padding: 15px; border-radius: 5px; margin: 20px 0;">
              <p style="margin: 0; color: #856404;">
                <strong>Important:</strong> This link will expire in 10 minutes for security reasons.
              </p>
            </div>
            
            <p>If you didn't request a password reset, please ignore this email. Your password will remain unchanged.</p>
            
            <p style="color: #666; font-size: 14px;">
              Thank you,<br>
              The Fashion Store Team
            </p>
          </div>
          
          <div style="background-color: #f8f9fa; padding: 15px; text-align: center; font-size: 12px; color: #666;">
            <p>This is an automated message. Please do not reply to this email.</p>
          </div>
        </div>
      `,
    };

    const info = await transporter.sendMail(mailOptions);
    console.log('Forgot password email sent:', info.messageId);
    return true;
  } catch (error) {
    console.error('Error sending forgot password email:', error);
    return false;
  }
};

// Send email verification
export const sendVerificationEmail = async (userEmail, username, verificationToken) => {
  try {
    console.log('Creating email transporter...');
    const transporter = await createTransporter();
    
    console.log('Verifying transporter connection...');
    await transporter.verify();
    console.log('Transporter verified successfully');
    
    const verificationUrl = `${
      process.env.BASE_URL || 'http://localhost:3000'
    }/verify-email?token=${verificationToken}`;

    console.log('Preparing email options...');
    const mailOptions = {
      from: `"${process.env.EMAIL_FROM_NAME || 'Fashion Store'}" <${
        process.env.EMAIL_FROM || 'no-reply@fashionstore.com'
      }>`,
      to: userEmail,
      subject: 'Verify Your Email - Fashion Store',
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <div style="background-color: #f8f9fa; padding: 20px; text-align: center;">
            <h1 style="color: #333; margin: 0;">Welcome to Fashion Store!</h1>
          </div>
          
          <div style="padding: 20px; background-color: white;">
            <p>Hello <strong>${username}</strong>,</p>
            
            <p>Thank you for registering with Fashion Store! To complete your registration and start shopping, please verify your email address by clicking the button below:</p>
            
            <div style="text-align: center; margin: 30px 0;">
              <a href="${verificationUrl}" 
                 style="background-color: #28a745; color: white; padding: 12px 24px; text-decoration: none; border-radius: 5px; display: inline-block;">
                Verify Email Address
              </a>
            </div>
            
            <p>Or copy and paste this link into your browser:</p>
            <p style="word-break: break-all; color: #007bff;">${verificationUrl}</p>
            
            <div style="background-color: #fff3cd; border: 1px solid #ffeaa7; padding: 15px; border-radius: 5px; margin: 20px 0;">
              <p style="margin: 0; color: #856404;">
                <strong>Important:</strong> This verification link will expire in 24 hours for security reasons.
              </p>
            </div>
            
            <p>If you didn't create an account with Fashion Store, please ignore this email.</p>
            
            <p style="color: #666; font-size: 14px;">
              Thank you for choosing Fashion Store!<br>
              Best regards,<br>
              The Fashion Store Team
            </p>
          </div>
          
          <div style="background-color: #f8f9fa; padding: 15px; text-align: center; font-size: 12px; color: #666;">
            <p>This is an automated message. Please do not reply to this email.</p>
          </div>
        </div>
      `,
    };

    console.log('Sending verification email...');
    const info = await transporter.sendMail(mailOptions);
    console.log('Verification email sent successfully:', info.messageId);
    console.log('Email preview URL:', nodemailer.getTestMessageUrl(info));
    return true;
  } catch (error) {
    console.error('Error sending verification email:', error);
    console.error('Error details:', {
      message: error.message,
      code: error.code,
      command: error.command
    });
    return false;
  }
};

// Send resend verification email
export const sendResendVerificationEmail = async (userEmail, username, verificationToken) => {
  try {
    const transporter = await createTransporter();
    
    const verificationUrl = `${
      process.env.BASE_URL || 'http://localhost:3000'
    }/verify-email?token=${verificationToken}`;

    const mailOptions = {
      from: `"${process.env.EMAIL_FROM_NAME || 'Fashion Store'}" <${
        process.env.EMAIL_FROM || 'no-reply@fashionstore.com'
      }>`,
      to: userEmail,
      subject: 'Resend Email Verification - Fashion Store',
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <div style="background-color: #f8f9fa; padding: 20px; text-align: center;">
            <h1 style="color: #333; margin: 0;">Email Verification</h1>
          </div>
          
          <div style="padding: 20px; background-color: white;">
            <p>Hello <strong>${username}</strong>,</p>
            
            <p>You requested a new verification email. Please click the button below to verify your email address:</p>
            
            <div style="text-align: center; margin: 30px 0;">
              <a href="${verificationUrl}" 
                 style="background-color: #28a745; color: white; padding: 12px 24px; text-decoration: none; border-radius: 5px; display: inline-block;">
                Verify Email Address
              </a>
            </div>
            
            <p>Or copy and paste this link into your browser:</p>
            <p style="word-break: break-all; color: #007bff;">${verificationUrl}</p>
            
            <div style="background-color: #fff3cd; border: 1px solid #ffeaa7; padding: 15px; border-radius: 5px; margin: 20px 0;">
              <p style="margin: 0; color: #856404;">
                <strong>Important:</strong> This verification link will expire in 24 hours for security reasons.
              </p>
            </div>
            
            <p>If you didn't request this verification email, please ignore this message.</p>
            
            <p style="color: #666; font-size: 14px;">
              Thank you,<br>
              The Fashion Store Team
            </p>
          </div>
          
          <div style="background-color: #f8f9fa; padding: 15px; text-align: center; font-size: 12px; color: #666;">
            <p>This is an automated message. Please do not reply to this email.</p>
          </div>
        </div>
      `,
    };

    const info = await transporter.sendMail(mailOptions);
    console.log('Resend verification email sent:', info.messageId);
    return true;
  } catch (error) {
    console.error('Error sending resend verification email:', error);
    return false;
  }
};

// Send order confirmation email
export const sendOrderConfirmationEmail = async (userEmail, username, orderData) => {
  try {
    console.log('Preparing order confirmation email...');
    const transporter = await createTransporter();
    
    const { orderNumber, total, items, shippingAddress, paymentInfo, createdAt } = orderData;
    
    // Format order items for email
    const itemsHtml = items.map(item => `
      <tr>
        <td style="padding: 10px; border-bottom: 1px solid #eee;">
          <strong>${item.product?.title || 'Product'}</strong><br>
          <span style="color: #666; font-size: 14px;">
            Qty: ${item.quantity} | Size: ${item.selectedSize || 'N/A'} | Color: ${item.selectedColor || 'N/A'}
          </span>
        </td>
        <td style="padding: 10px; border-bottom: 1px solid #eee; text-align: right;">
          $${(item.price * item.quantity).toFixed(2)}
        </td>
      </tr>
    `).join('');

    const mailOptions = {
      from: `"${process.env.EMAIL_FROM_NAME || 'SHOP.CO Fashion Store'}" <${
        process.env.EMAIL_FROM || 'no-reply@shopco.com'
      }>`,
      to: userEmail,
      subject: `Order Confirmation - ${orderNumber} - SHOP.CO`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <div style="background-color: #f8f9fa; padding: 20px; text-align: center;">
            <h1 style="color: #333; margin: 0;">Order Confirmed!</h1>
            <p style="color: #666; margin: 10px 0 0;">Thank you for your purchase</p>
          </div>
          
          <div style="padding: 20px; background-color: white;">
            <p>Hello <strong>${username}</strong>,</p>
            
            <p>Thank you for shopping with SHOP.CO! Your order has been confirmed and is being processed.</p>
            
            <div style="background-color: #f8f9fa; padding: 15px; border-radius: 5px; margin: 20px 0;">
              <p style="margin: 0; color: #333;">
                <strong>Order Details:</strong><br>
                Order Number: <strong>${orderNumber}</strong><br>
                Order Date: ${new Date(createdAt).toLocaleDateString()}<br>
                Total Amount: <strong>$${total.toFixed(2)}</strong>
              </p>
            </div>
            
            <h3 style="color: #333; border-bottom: 2px solid #007bff; padding-bottom: 10px;">Order Items</h3>
            <table style="width: 100%; border-collapse: collapse;">
              ${itemsHtml}
              <tr style="background-color: #f8f9fa;">
                <td style="padding: 15px; font-weight: bold;">Total</td>
                <td style="padding: 15px; text-align: right; font-weight: bold; color: #007bff;">
                  $${total.toFixed(2)}
                </td>
              </tr>
            </table>
            
            <h3 style="color: #333; border-bottom: 2px solid #007bff; padding-bottom: 10px; margin-top: 30px;">Shipping Address</h3>
            <div style="background-color: #f8f9fa; padding: 15px; border-radius: 5px;">
              <p style="margin: 0;">
                ${shippingAddress?.firstName} ${shippingAddress?.lastName}<br>
                ${shippingAddress?.address}<br>
                ${shippingAddress?.city}, ${shippingAddress?.state} ${shippingAddress?.postalCode}<br>
                ${shippingAddress?.country}<br>
                Phone: ${shippingAddress?.phone}
              </p>
            </div>
            
            <h3 style="color: #333; border-bottom: 2px solid #007bff; padding-bottom: 10px; margin-top: 30px;">Payment Information</h3>
            <div style="background-color: #f8f9fa; padding: 15px; border-radius: 5px;">
              <p style="margin: 0;">
                Payment Method: <strong>${paymentInfo?.method || 'Stripe'}</strong><br>
                Payment Status: <strong style="color: #28a745;">${paymentInfo?.status || 'Completed'}</strong>
              </p>
            </div>
            
            <div style="background-color: #d4edda; border: 1px solid #c3e6cb; padding: 15px; border-radius: 5px; margin: 20px 0;">
              <p style="margin: 0; color: #155724;">
                <strong>What's Next?</strong><br>
                We'll send you another email when your order ships with tracking information.
              </p>
            </div>
            
            <div style="text-align: center; margin: 30px 0;">
              <a href="${process.env.BASE_URL || 'http://localhost:3000'}/Orders" 
                 style="background-color: #007bff; color: white; padding: 12px 24px; text-decoration: none; border-radius: 5px; display: inline-block;">
                View Order Status
              </a>
            </div>
            
            <p style="color: #666; font-size: 14px;">
              Thank you for choosing SHOP.CO!<br>
              Best regards,<br>
              The SHOP.CO Team
            </p>
          </div>
          
          <div style="background-color: #f8f9fa; padding: 15px; text-align: center; font-size: 12px; color: #666;">
            <p>This is an automated message. Please do not reply to this email.</p>
            <p>If you have any questions, contact us at support@shopco.com</p>
          </div>
        </div>
      `,
    };

    console.log('Sending order confirmation email...');
    const info = await transporter.sendMail(mailOptions);
    console.log('✅ Order confirmation email sent:', info.messageId);
    console.log('📧 Preview URL:', nodemailer.getTestMessageUrl(info));
    return true;
  } catch (error) {
    console.error('❌ Error sending order confirmation email:', error);
    console.error('Error details:', {
      message: error.message,
      code: error.code,
      command: error.command
    });
    return false;
  }
};

// Test email configuration
export const testEmailConfig = async () => {
  try {
    const transporter = await createTransporter();
    await transporter.verify();
    console.log('✅ Email configuration is working!');
    return true;
  } catch (error) {
    console.error('❌ Email configuration error:', error);
    return false;
  }
}; 