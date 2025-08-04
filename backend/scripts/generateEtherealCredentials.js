import nodemailer from 'nodemailer';

// Create a test account on Ethereal
async function createTestAccount() {
  try {
    console.log('Creating test account on Ethereal...');
    
    const testAccount = await nodemailer.createTestAccount();
    
    console.log('\n=== ETHEREAL EMAIL CREDENTIALS ===');
    console.log('Host:', testAccount.smtp.host);
    console.log('Port:', testAccount.smtp.port);
    console.log('User:', testAccount.user);
    console.log('Pass:', testAccount.pass);
    console.log('===================================\n');
    
    console.log('Add these to your .env file:');
    console.log(`EMAIL_HOST=${testAccount.smtp.host}`);
    console.log(`EMAIL_PORT=${testAccount.smtp.port}`);
    console.log(`EMAIL_USER=${testAccount.user}`);
    console.log(`EMAIL_PASS=${testAccount.pass}`);
    
    // Test the connection
    const transporter = nodemailer.createTransporter({
      host: testAccount.smtp.host,
      port: testAccount.smtp.port,
      secure: false,
      auth: {
        user: testAccount.user,
        pass: testAccount.pass,
      },
    });
    
    const info = await transporter.verify();
    console.log('\n✅ Email configuration is working!');
    console.log('You can view sent emails at: https://ethereal.email/');
    
  } catch (error) {
    console.error('❌ Error creating test account:', error);
  }
}

createTestAccount(); 