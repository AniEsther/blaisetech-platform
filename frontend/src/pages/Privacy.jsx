// pages/Privacy.jsx — privacy policy (plain-language, NDPR-aware).
import Seo from '../components/Seo';
import siteConfig from '../siteConfig';

export default function Privacy() {
  return (
    <div>
      <Seo title="Privacy Policy" description="How Blaisetech Global Resources collects, uses and protects your personal information." />
      <section className="hero" style={{ padding: '50px 20px' }}>
        <p className="eyebrow">Legal</p>
        <h1>Privacy Policy</h1>
      </section>
      <div className="section legal">
        <p>Blaisetech Global Resources ("we", "us") respects your privacy and handles personal information in line with the Nigeria Data Protection Regulation (NDPR). This page explains what we collect and why.</p>
        <h3>Information we collect</h3>
        <p>When you create an account, book a service, place an order, send a message or apply for a job, we collect the details you give us: your name, email address, phone number, address, the description of your request, uploaded files (such as payment receipts or CVs) and, where you choose to pay online, a payment reference from our payment provider. We do not store your card details.</p>
        <h3>How we use it</h3>
        <p>We use your information only to provide the service you asked for: confirming bookings, preparing quotations and invoices, assigning technicians, delivering orders, confirming payments, responding to your messages and considering job applications. We may also send you notifications about your own requests.</p>
        <h3>Who can see it</h3>
        <p>Your information is visible to authorised Blaisetech staff, and to the technician assigned to your job (name, phone, address and job details only). We do not sell your information. Payments made online are processed by our payment provider, Paystack, under its own privacy policy.</p>
        <h3>Security and retention</h3>
        <p>Passwords are stored in encrypted form, and connections to this site are encrypted. We keep records for as long as needed to serve you and to meet our accounting obligations.</p>
        <h3>Your rights</h3>
        <p>You may ask to see, correct or delete the personal information we hold about you by contacting us at <a href={`mailto:${siteConfig.EMAIL}`}>{siteConfig.EMAIL}</a>.</p>
        <p className="legal-date">Last updated: December 2026</p>
      </div>
    </div>
  );
}
