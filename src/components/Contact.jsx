import React from "react";
import emailjs from "@emailjs/browser";

const Contact = () => {

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs.sendForm(
      "service_2ei8d2a",     // from your EmailJS dashboard
      "template_p5aczjd",      // your template ID
      e.target,
      "254JmRZ7naAIS2ztd"      // from EmailJS account
    )
    .then((result) => {
      console.log("Email sent!", result.text);
    })
    .catch((error) => {
      console.log("Error:", error.text);
    });
  };

  return (
    <form onSubmit={sendEmail}>
  <input type="text" name="name" placeholder="Name" required />
  <input type="email" name="email" placeholder="Email" required />
  <textarea name="message" placeholder="Message" required />
  <button type="submit">Send</button>
</form>
  );
};

export default Contact;