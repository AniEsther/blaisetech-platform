// pages/Terms.jsx — terms of service.
import Seo from '../components/Seo';
import siteConfig from '../siteConfig';

export default function Terms() {
  return (
    <div>
      <Seo title="Terms of Service" description="The terms that apply when you book services or buy products from Blaisetech Global Resources." />
      <section className="hero" style={{ padding: '50px 20px' }}>
        <p className="eyebrow">Legal</p>
        <h1>Terms of Service</h1>
      </section>
      <div className="section legal">
        <h3>Bookings and quotations</h3>
        <p>A booking is a request for a service, not a confirmed contract. We review each request and send a quotation. Work begins only after you approve the quotation. Quotations are based on the information you provide; the price may be revised if the work on site differs from the description, and any change will be explained to you first.</p>
        <h3>Payments</h3>
        <p>Invoices are payable as stated on the invoice. You may pay by bank transfer and upload your receipt for confirmation, or online where that option is available. A payment is treated as received only after we confirm it.</p>
        <h3>Shop orders</h3>
        <p>Product availability is shown on the Shop page and is checked again when you place an order. If an item runs out before your order is confirmed, we will contact you.</p>
        <h3>Emergency service</h3>
        <p>Emergency requests are given priority. Response time depends on technician availability and your location.</p>
        <h3>Accounts</h3>
        <p>You are responsible for keeping your password safe and for the accuracy of the details you provide. We may suspend accounts that are misused.</p>
        <h3>Contact</h3>
        <p>Questions about these terms can be sent to <a href={`mailto:${siteConfig.EMAIL}`}>{siteConfig.EMAIL}</a>.</p>
        <p className="legal-date">Last updated: December 2026</p>
      </div>
    </div>
  );
}
