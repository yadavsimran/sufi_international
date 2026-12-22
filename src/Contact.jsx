import React, {useState} from 'react';
import {UserRound, Mail, Phone, Layers, MessageSquare, Send} from 'lucide-react';

export default function Contact(){
  const [notice,setNotice]=useState('');
  function submit(event){
    event.preventDefault();
    const values=new FormData(event.currentTarget);
    const subject=encodeURIComponent(values.get('topic'));
    const body=encodeURIComponent(`Name: ${values.get('name')}\nEmail: ${values.get('email')}\nPhone: ${values.get('phone')}\n\n${values.get('message')}`);
    window.location.href=`mailto:info@sufiinternationalservices.com?subject=${subject}&body=${body}`;
    setNotice('Your email app will open with your message. Please send it there to complete your inquiry.');
  }
  return <main className="contact-main">
    <section className="contact-banner" aria-labelledby="contact-title"><div className="contact-banner-copy"><h1 id="contact-title">Get in <em>Touch</em></h1><p><a href="#home">Home</a><span>/</span><span>Get in Touch</span></p></div></section>
    <section className="contact-content wrap"><h2>Reach Out to Us</h2><p className="contact-intro">Are you an employer or company looking to recruit qualified and reliable talent from Nepal? Get in touch with us to discuss<br className="desktop-break"/> your manpower requirements, hiring plans, or any related inquiries.</p>
      <form onSubmit={submit}>
        <div className="contact-fields">
          <label className="contact-field"><span><UserRound/></span><input name="name" autoComplete="name" placeholder="Your Name" aria-label="Your Name" required/></label>
          <label className="contact-field"><span><Mail/></span><input type="email" name="email" autoComplete="email" placeholder="Email Address" aria-label="Email Address" required/></label>
          <label className="contact-field"><span><Phone/></span><input type="tel" name="phone" autoComplete="tel" placeholder="Phone Number" aria-label="Phone Number" required/></label>
          <label className="contact-field"><span><Layers/></span><input name="topic" placeholder="Topics" aria-label="Topics" required/></label>
          <label className="contact-field message-field"><span><MessageSquare/></span><textarea name="message" placeholder="Write Message" aria-label="Write Message" required/></label>
        </div>
        <button className="send-message" type="submit"><Send size={24}/> SEND MESSAGE</button>
        {notice&&<p className="form-notice" role="status">{notice}</p>}
      </form>
    </section>
  </main>
}
