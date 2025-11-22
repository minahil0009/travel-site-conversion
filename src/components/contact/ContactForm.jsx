const ContactForm = () => {
  const handleSubmit = (event) => {
    event.preventDefault();
  };

  return (
    <form className="form" onSubmit={handleSubmit} noValidate>
      <h1 className="lg-heading text-black">Contact Us</h1>
      <p className="text-gray">
        Let us know your questions, suggestions and concerns by filling out the contact form below.
      </p>
      <div className="form-group">
        <label htmlFor="username">Username</label>
        <input type="text" id="username" name="username" required />
      </div>
      <div className="form-group">
        <label htmlFor="email">Email</label>
        <input type="email" id="email" name="email" required />
      </div>
      <div className="form-group">
        <label htmlFor="phone">Phone</label>
        <input type="tel" id="phone" name="phone" required />
      </div>
      <div className="form-group">
        <label htmlFor="message">Message</label>
        <textarea id="message" name="message" />
      </div>
      <button type="submit" className="form-btn">
        Submit
      </button>
    </form>
  );
};

export default ContactForm;

