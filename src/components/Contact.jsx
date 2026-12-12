const Contact = () => {
  return (
    <section id="contact" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-center mb-12">Contact Me</h2>
        <div className="max-w-lg mx-auto">
          <form className="space-y-6">
            <input type="text" placeholder="Your Name" className="w-full p-4 border rounded-2xl" />
            <input type="email" placeholder="Email Address" className="w-full p-4 border rounded-2xl" />
            <textarea placeholder="Your Message" rows="6" className="w-full p-4 border rounded-3xl"></textarea>
            <button type="button" className="w-full bg-indigo-600 text-white py-4 rounded-2xl font-semibold hover:bg-indigo-700">
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;