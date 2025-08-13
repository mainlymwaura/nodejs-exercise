const nodemailer = require('nodemailer');
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: { user: 'your-email@gmail.com', pass: 'your-app-password' }
});
transporter.sendMail({
  from: 'your-email@gmail.com',
  to: 'recepient@example.com',
  subject: 'Test Email',
  text: 'Hello from Node.js!'
}, (err, info) => {
  if (err) console.log(err);
  else console.log('Email sent:', info.response);
});