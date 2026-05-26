export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-black text-white">

      <div className="max-w-6xl mx-auto px-8 py-14">

        {/* TOP */}
        <div className="grid md:grid-cols-3 gap-12">

          {/* BRAND */}
          <div>
            <h2 className="text-xl font-bold tracking-wide">
              Lahmann & Co. 
            </h2>

            <p className="text-gray-400 text-sm mt-3 leading-relaxed">
              Immobilien Management GmbH<br />
              Moderne Immobilienplattform
            </p>
          </div>

          {/* NAV */}
          <div>
            <p className="text-white font-semibold mb-4">Navigation</p>

            <div className="flex flex-col gap-2 text-sm text-gray-300">
              <a href="/" className="hover:text-white transition">Home</a>
              <a href="/services" className="hover:text-white transition">Services</a>
              <a href="/about" className="hover:text-white transition">About</a>
              <a href="/contact" className="hover:text-white transition">Contact</a>
            </div>
          </div>

          {/* CONTACT */}
          <div>
            <p className="text-white font-semibold mb-4">Contact</p>

            <div className="text-sm text-gray-300 space-y-1">
              <p>Germany</p>
              <p>info@lehmann-co.de</p>
            </div>
            <br />

            <a
              href="/contact"
              className="inline-block mt-5 bg-blue-500 hover:bg-blue-600 transition px-4 py-2 rounded-xl text-sm font-semibold"
            >
              Get in touch
            </a>
          </div>

        </div>

        {/* DIVIDER */}
        <div className="border-t border-white/10 my-10"></div>

        {/* BOTTOM BAR */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-gray-500 text-sm">

          <p>
            © {new Date().getFullYear()} Lehmann & Co

.
          </p>

          <div className="flex gap-6">
            <a href="/impressum" className="hover:text-white transition">
              Impressum
            </a>
          </div>

        </div>

      </div>

    </footer>
  );
}