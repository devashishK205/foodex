import dotenv from 'dotenv';
dotenv.config();
import { sendOtpMail } from './utils/mail.js';

sendOtpMail('the.dodo4567@gmail.com', '1234')
  .then(() => {
    console.log('Mail sent successfully');
    process.exit(0);
  })
  .catch(err => {
    console.error('Error sending mail:', err);
    process.exit(1);
  });
