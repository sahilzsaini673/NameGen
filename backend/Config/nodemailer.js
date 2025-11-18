const nodemailer = require("nodemailer");
require('dotenv').config();

const transport = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.NodeMailer_User,
    pass: process.env.NodeMailer_Pass,
  },
});

module.exports = transport;