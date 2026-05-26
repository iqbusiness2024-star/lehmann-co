export default function Contact() {
  return (
    <main className="relative min-h-screen bg-black text-white overflow-hidden">

     

      {/* HERO */}
      
      <section className="relative px-8 py-24 border-b border-white/10 text-center overflow-hidden">

  {/* BACKGROUND GLOW (NOW ONLY FOR HEADER) */}
  <div className="absolute w-[500px] h-[500px] bg-blue-500/20 rounded-full blur-3xl top-10 left-1/2 -translate-x-1/2"></div>
  <div className="absolute w-[500px] h-[500px] bg-purple-500/10 rounded-full blur-3xl bottom-0 right-10"></div>

  {/* CONTENT ABOVE GLOW */}
  <div className="relative z-10 max-w-6xl mx-auto">

    <p className="text-blue-400 tracking-[0.3em] text-sm mb-4">
      KONTAKT
    </p>

    <h1 className="text-5xl md:text-6xl font-bold">
      Kontakt & Anfahrt
    </h1>

    <p className="text-gray-400 mt-6 max-w-2xl mx-auto text-lg">
      Sie möchten Kontakt mit uns aufnehmen? Wir helfen Ihnen schnell und zuverlässig weiter.
    </p>

  </div>
</section>

      {/* CONTENT */}
      <section className="px-8 py-24">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-14">

          {/* LEFT INFO */}
          <div className="bg-white/5 border border-white/10 rounded-3xl p-10 backdrop-blur-xl shadow-2xl">

            <h2 className="text-2xl font-semibold mb-8">
              Lehmann & Co. Immobilien Management GmbH
            </h2>

            <div className="space-y-6 text-gray-300">

              <div>
                <p className="text-white font-medium">Adresse</p>
                <p>Kupferbergterrasse 17-19</p>
                <p>55116 Mainz</p>
                <p>Deutschland</p>
              </div>

              <div>
                <p className="text-white font-medium">Kontakt</p>
                <p>Telefon: 06131 923 100</p>
                <p>Telefax: 06131 923 161</p>
                <p>E-Mail: info@lehmann-co.de</p>
              </div>

              <button className="mt-6 bg-blue-500 hover:bg-blue-600 transition px-6 py-3 rounded-xl font-semibold w-full">
                Nachricht senden
              </button>

            </div>
          </div>

          {/* RIGHT MAP */}
          <div className="relative w-full h-[500px] md:h-[650px] rounded-3xl overflow-hidden border border-white/10 shadow-2xl">

            <iframe
              className="w-full h-full"
              loading="lazy"
              allowFullScreen
              style={{ border: 0 }}
              src="https://www.google.com/maps?q=Kupferbergterrasse%2017-19%2C%2055116%20Mainz&output=embed"
            />

          </div>

        </div>
      </section>

    </main>
  );
}