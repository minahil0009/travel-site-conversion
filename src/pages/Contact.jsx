import Navbar from '../components/layout/Navbar.jsx';
import Footer from '../components/layout/Footer.jsx';
import ContactInfo from '../components/contact/ContactInfo.jsx';
import ContactForm from '../components/contact/ContactForm.jsx';

const Contact = () => (
  <>
    <Navbar variant="dark" />
    <main>
      <section className="contact-form">
        <div className="container">
          <div className="form-wrapper">
            <ContactInfo />
            <ContactForm />
          </div>
        </div>
      </section>
    </main>
    <Footer />
  </>
);

export default Contact;

