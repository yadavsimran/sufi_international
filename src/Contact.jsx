import React, {useState} from 'react';
import {UserRound, Mail, Phone, Layers, MessageSquare, Send, MapPin, Navigation} from 'lucide-react';

const officeName = 'Sufi International Services Pvt. Ltd.';
const officeAddress = 'Manpower Bazaar, Sinamangal-9, Kathmandu, Nepal';
const officeDestination = encodeURIComponent(`${officeName}, ${officeAddress}`);
// Web3Forms access keys are public identifiers for a form.
const web3FormsAccessKey = 'f0f8525e-7d46-4b43-b04c-980665ed94fb';

export default function Contact(){
  const [notice,setNotice]=useState('');
  const [sending,setSending]=useState(false);
  async function submit(event){
    event.preventDefault();
    if (sending) return;
    const form = event.currentTarget;
    const values = new FormData(form);
    values.set('access_key', web3FormsAccessKey);
    values.set('subject', 'New enquiry from the Sufi International website');
    setSending(true);
    setNotice('Sending your message…');
    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {Accept: 'application/json'},
        body: values,
      });
      const result = await response.json();
      if (!response.ok || !result.success) throw new Error('Form submission failed');
      form.reset();
      setNotice('Your message was sent. Thank you for contacting us.');
    } catch {
      setNotice('We couldn’t send your message. Please try again or email info@sufiintlservice.com.');
    } finally {
      setSending(false);
    }
  }
  return <main className="contact-main">
    <section className="contact-banner" aria-labelledby="contact-title"><div className="contact-banner-copy"><h1 id="contact-title">Contact <em>Us</em></h1><p><a href="#home">Home</a><span>/</span><span>Contact Us</span></p></div></section>
    <div className="contact-content wrap">
    <section><h2>Reach Out to Us</h2><p className="contact-intro">Are you an employer or company looking to recruit qualified and reliable talent from Nepal? Get in touch with us to discuss your manpower requirements, hiring plans, or any related inquiries.</p>
      <form onSubmit={submit}>
        <input type="checkbox" name="botcheck" hidden tabIndex={-1} />
        <div className="contact-fields">
          <label className="contact-field"><span><UserRound/></span><input name="name" autoComplete="name" placeholder="Your Name" aria-label="Your Name" required/></label>
          <label className="contact-field"><span><Mail/></span><input type="email" name="email" autoComplete="email" placeholder="Email Address" aria-label="Email Address" required/></label>
          <label className="contact-field"><span><Phone/></span><input type="tel" name="phone" autoComplete="tel" placeholder="Phone Number" aria-label="Phone Number" required/></label>
          <label className="contact-field"><span><Layers/></span><input name="topic" placeholder="Topics" aria-label="Topics" required/></label>
          <label className="contact-field message-field"><span><MessageSquare/></span><textarea name="message" placeholder="Write Message" aria-label="Write Message" required/></label>
        </div>
        <button className="send-message" type="submit" disabled={sending}><Send size={24}/> {sending ? 'SENDING…' : 'SEND MESSAGE'}</button>
        {notice&&<p className="form-notice" role="status">{notice}</p>}
      </form>
    </section>
    <section className="office-visit" aria-labelledby="office-visit-title">
      <h2 id="office-visit-title">Visit Our Office</h2>
      <p className="contact-intro">Visit our office for an in-person consultation with our recruitment team. We can help you explore overseas employment opportunities suited to your skills and experience, understand the application requirements, and prepare for each stage of the recruitment process.</p>
      <div className="office-visit-card">
        <div className="office-visit-details">
          <MapPin aria-hidden="true" />
          <h3>{officeName}</h3>
          <address>{officeAddress}</address>
          <a className="office-directions" href={`https://www.google.com/maps/dir/?api=1&destination=${officeDestination}`} target="_blank" rel="noopener noreferrer">
            <Navigation size={18} aria-hidden="true" /> Get Directions
          </a>
          <p>See your route and travel distance in Google Maps.</p>
        </div>
        <iframe
          className="office-map"
          title="Map of the Sufi International Services office"
          src={`https://maps.google.com/maps?q=${officeDestination}&z=16&output=embed`}
          loading="lazy"
        />
      </div>
    </section>
    </div>
  </main>
}
