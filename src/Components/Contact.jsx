import { Mail, Phone, MapPin } from "lucide-react";

const Contact = () => {
  return (
    <section
      id="contact"
      className="bg-[#0b0b0f] border-2 border-b-blue-800 border-t-blue-800 border-[#0b0b0f] text-white px-6 py-20 scroll-mt-24"
    >
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold mb-4">
          Contact <span className="text-blue-500">Us</span>
        </h2>

        <p className="text-gray-400 mb-12 max-w-xl">
          Have questions about our school? Feel free to contact us anytime.
        </p>

        <div className="">
          <div className="bg-[#111118] p-8 rounded-2xl border border-white/10 space-y-6">
            <div>
              <label className="text-sm text-gray-400">Your Name</label>
              <input
                type="text"
                placeholder="Enter your name"
                className="w-full mt-2 bg-transparent border border-white/10 rounded-lg px-4 py-3 outline-none focus:border-blue-500"
              />
            </div>

            <div>
              <label className="text-sm text-gray-400">Email</label>
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full mt-2 bg-transparent border border-white/10 rounded-lg px-4 py-3 outline-none focus:border-blue-500"
              />
            </div>

            <div>
              <label className="text-sm text-gray-400">Message</label>
              <textarea
                rows={4}
                placeholder="Write your message..."
                className="w-full mt-2 bg-transparent border border-white/10 rounded-lg px-4 py-3 outline-none focus:border-blue-500 resize-none"
              />
            </div>

            <button className="w-full bg-blue-600 hover:bg-blue-700 transition rounded-xl py-3 font-semibold">
              Send Message
            </button>
          </div>
        </div>

        <div className="flex items-center gap-15 mt-10">
          <div className="flex items-center gap-4">
            <Mail className="text-blue-500 shrink-0" size={20} />
            <span>school@email.com</span>
          </div>

          <div className="flex items-center gap-4">
            <Phone className="text-blue-500 shrink-0" size={20} />
            <span>+998 90 123 45 67</span>
          </div>

          <div className="flex items-center gap-4">
            <MapPin className="text-blue-500 shrink-0" size={20} />
            <span>Tashkent, Uzbekistan</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
