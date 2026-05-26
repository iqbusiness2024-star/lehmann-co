export default function Impressum() {
  return (
    <main className="relative min-h-screen bg-black text-white px-6 py-28 overflow-hidden">

      

{/* CONTENT */}
<div className="relative max-w-5xl mx-auto space-y-14">

  {/* TITLE */}
<div className="flex flex-col items-center text-center py-20">

  <h1 className="relative text-5xl md:text-7xl font-extrabold leading-tight">

    {/* GLOW ONLY AROUND TEXT */}
    <span className="absolute inset-0 bg-blue-500/20 blur-3xl rounded-full"></span>

    <span className="relative">
      Impressum
    </span>

  </h1>

  <p className="text-blue-400 mt-4">
    Rechtliche Informationen gemäß § 5 TMG
  </p>

</div>

        {/* COMPANY */}
        <section className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-xl space-y-2 mb-6">
          <p className="text-xl font-semibold">
            Lehmann & Co. Immobilien Management GmbH
          </p>
          <p className="text-gray-300">Julia Richter</p>
          <p className="text-gray-300">Kupferbergterrasse 17-19</p>
          <p className="text-gray-300">55116 Mainz</p>
        </section >

        {/* CONTACT */}
        <section className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-xl space-y-2 mb-6">
          <h2 className="text-xl font-semibold mb-3">Kontakt</h2>
          <p className="text-gray-300">Tel: +49 6131 923 100</p>
          <p className="text-gray-300">Mobil: +49 177 298 33 94</p>
          <p className="text-gray-300">Fax: +49 6131 923 161</p>
          <p className="text-gray-300">E-Mail: info@lehmann-co.de</p>
          <p className="text-gray-300">Homepage: www.lehmann-co.de</p>
        </section>

        {/* LEGAL INFO */}
        <section className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-xl mb-6">

  <h2 className="text-xl font-semibold mb-6">
    Unternehmensdaten
  </h2>

  <div className="space-y-4 text-gray-300">

    <div className="grid grid-cols-2 gap-6">
      <p className="text-white">Geschäftsführerin:</p>
      <p>Julia Richter</p>
    </div>

    <div className="grid grid-cols-2 gap-6">
      <p className="text-white">Berufsaufsichtsbehörde:</p>
      <p>Ordnungsamt Stadt Mainz</p>
    </div>

    <div className="grid grid-cols-2 gap-6">
      <p className="text-white">Handelsregister:</p>
      <p>Amtsgericht Mainz</p>
    </div>

    <div className="grid grid-cols-2 gap-6">
      <p className="text-white">Handelsregisternummer:</p>
      <p>90HRB8708</p>
    </div>

    <div className="grid grid-cols-2 gap-6">
      <p className="text-white">USt-IdNr:</p>
      <p>St.Nr. 26/661/0081/7</p>
    </div>

  </div>

</section>
    
        {/* PRIVACY */}
<section className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-xl space-y-4 mb-6">

  <h2 className="text-2xl font-semibold">Datenschutzhinweis</h2>

  <p className="text-gray-400 leading-relaxed">
    Ihre Angaben werden ausschließlich an den Immobilien-Anbieter weitergeleitet.
  </p>

  <p className="text-gray-400 leading-relaxed">
    Ihre Daten werden nicht verkauft oder unbefugt weitergegeben.
  </p>

</section>

{/* DISCLAIMER */}
<section className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-xl space-y-4 mb-6">

  <h2 className="text-2xl font-semibold">Rechtshinweis</h2>

  <p className="text-gray-400 leading-relaxed">
    Alle verwendeten Namen, Begriffe und Marken gehören ihren jeweiligen Eigentümern.
  </p>

</section>

        {/* FOOTER */}
        

      </div>
    </main>
  );
}