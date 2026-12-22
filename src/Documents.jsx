import React, {useEffect, useState} from 'react';
import {FileText} from 'lucide-react';
import './documents.css';

export const incorporationCertificate = '/assets/certificate-of-incorporation.jpg';

export function useDocumentsPage(){
  const [active, setActive] = useState(location.hash === '#documents');
  useEffect(() => {
    const update = () => setActive(location.hash === '#documents');
    window.addEventListener('hashchange', update);
    return () => window.removeEventListener('hashchange', update);
  }, []);
  useEffect(() => {
    if (active) {
      document.title = 'Documents | Sufi International Services';
      window.scrollTo(0, 0);
    }
  }, [active]);
  return active;
}

export function CertificatePreview(){
  return (
  <div className="certificate-preview">
    <h3>Certificate of Incorporation</h3>
    <a href={incorporationCertificate} target="_blank" rel="noopener noreferrer" aria-label="Open the full-size Certificate of Incorporation in a new tab">
      <img
        className="certificate-scan"
        src={incorporationCertificate}
        alt="Certificate of Incorporation for Sufi International Services Pvt. Ltd., issued on 19 December 2008"
        width="2006"
        height="2388"
      />
    </a>
  </div>
  );
}

export default function Documents(){
  return <main className="wrap documents-main">
    <h1>Documents</h1>
    <section aria-labelledby="registration-title">
      <h2 id="registration-title">Company Registration</h2>
      <article className="registration-card">
        <FileText aria-hidden="true" />
        <div>
          <p>Issued by Nepal’s Office of the Company Registrar.</p>
          <dl>
            <div><dt>Registration number</dt><dd>58675/065/066</dd></div>
            <div><dt>Incorporation date</dt><dd><time dateTime="2008-12-19">19 December 2008</time></dd></div>
          </dl>
          <a className="certificate-link" href={incorporationCertificate} target="_blank" rel="noopener noreferrer">View Certificate</a>
        </div>
      </article>
      <CertificatePreview />
    </section>
    <section aria-labelledby="recruitment-documents-title">
      <h2 id="recruitment-documents-title">Recruitment Documents</h2>
      <p>Document requirements depend on the destination country, employer, and job role. <a className="certificate-link" href="#contact">Contact our team</a> for the current requirements and assistance with your paperwork.</p>
    </section>
  </main>;
}
