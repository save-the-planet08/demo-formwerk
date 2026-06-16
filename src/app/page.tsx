import Image from "next/image";

export default function Home() {
  return (
    <main className="min-h-screen bg-stone-50">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-stone-50/95 backdrop-blur-sm border-b border-stone-200">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Image src="/assets/images/logo.png" alt="Formwerk" width={40} height={40} className="rounded-lg" />
            <span className="text-xl font-bold text-green-900">Formwerk</span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-stone-600">
            <a href="#about" className="hover:text-green-800 transition-colors">Über uns</a>
            <a href="#training" className="hover:text-green-800 transition-colors">Training</a>
            <a href="#testimonials" className="hover:text-green-800 transition-colors">Stimmen</a>
            <a href="#pricing" className="hover:text-green-800 transition-colors">Mitgliedschaft</a>
          </div>
          <a href="#contact" className="bg-green-800 text-white px-5 py-2.5 rounded-full text-sm font-semibold hover:bg-green-900 transition-colors">
            Probetraining
          </a>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative min-h-screen flex items-center pt-20">
        <div className="absolute inset-0 z-0">
          <Image
            src="/assets/images/hero.png"
            alt="Formwerk Studio"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-stone-50 via-stone-50/90 to-stone-50/60" />
        </div>

        <div className="relative z-10 max-w-6xl mx-auto px-6 py-20">
          <div className="max-w-2xl">
            <p className="text-green-800 font-semibold text-sm tracking-wide uppercase mb-4 animate-fade-in-up opacity-0">
              Frankfurt-Sachsenhausen
            </p>
            <h1 className="text-5xl md:text-7xl font-bold text-stone-900 leading-tight mb-6 animate-fade-in-up opacity-0 delay-100">
              Dein Studio.<br />
              <span className="text-green-800">Deine Form.</span>
            </h1>
            <p className="text-lg md:text-xl text-stone-600 leading-relaxed mb-8 animate-fade-in-up opacity-0 delay-200">
              Boutique-Fitness ohne Anonymität. Zwei Trainer, 120 Mitglieder —
              und echte persönliche Betreuung, die man sonst nur aus Bigger Clubs kennt.
            </p>
            <div className="flex flex-wrap gap-4 animate-fade-in-up opacity-0 delay-300">
              <a href="#contact" className="bg-green-800 text-white px-8 py-4 rounded-full font-semibold hover:bg-green-900 transition-all hover:shadow-lg">
                Kostenloses Probetraining
              </a>
              <a href="#about" className="border-2 border-stone-300 text-stone-700 px-8 py-4 rounded-full font-semibold hover:border-green-800 hover:text-green-800 transition-all">
                Mehr erfahren
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Jana's Story */}
      <section id="about" className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-green-800 font-semibold text-sm tracking-wide uppercase mb-4">Unsere Geschichte</p>
              <h2 className="text-4xl md:text-5xl font-bold text-stone-900 mb-6">
                Warum Jana ihren Job gekündigt hat
              </h2>
              <div className="space-y-4 text-stone-600 leading-relaxed">
                <p>
                  Jana Brück, 31, hatte einen gut bezahlten Bürojob. Dann hat sie ihn hingeschmissen —
                  um ein Fitnessstudio zu eröffnen. Kein VC-Startup, keine Kette, keine investorsicheren Prozesse.
                </p>
                <p>
                  18 Monate später: 120 Mitglieder, die meisten über Empfehlung. Kein Marketing-Budget.
                  Nur ein Studio in Frankfurt-Sachsenhausen, das anders funktioniert.
                </p>
                <p className="text-stone-700 font-medium">
                  „Ich wollte einen Ort schaffen, wo man nicht verloren geht. Wo die Trainer jeden Namen kennen."
                </p>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square rounded-3xl overflow-hidden bg-green-100 flex items-center justify-center">
                <div className="text-center p-8">
                  <div className="w-32 h-32 mx-auto mb-6 rounded-full bg-green-200 flex items-center justify-center">
                    <span className="text-5xl font-bold text-green-800">JB</span>
                  </div>
                  <p className="font-bold text-xl text-green-900">Jana Brück</p>
                  <p className="text-green-700">Gründerin & Trainerin</p>
                </div>
              </div>
              <div className="absolute -bottom-6 -right-6 bg-green-800 text-white p-6 rounded-2xl shadow-xl">
                <p className="text-3xl font-bold">120</p>
                <p className="text-sm text-green-200">Mitglieder</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Training Approach */}
      <section id="training" className="py-24 bg-stone-100">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <p className="text-green-800 font-semibold text-sm tracking-wide uppercase mb-4">Unser Ansatz</p>
            <h2 className="text-4xl md:text-5xl font-bold text-stone-900 mb-6">
              Funktionales Training.<br />Persönlich betreut.
            </h2>
            <p className="text-stone-600 max-w-2xl mx-auto">
              Keine Maschinen-Kette aneinandergereiht. Keine Kopfhörer-Pflicht.
              Hier trainierst du mit und an Sachen, die du im Alltag wirklich brauchst.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Bewegungslernen",
                description: "Wir holen dich da ab, wo du bist. Egal ob Anfänger oder erfahren — funktionale Bewegung steht bei uns an erster Stelle.",
                icon: "🎯"
              },
              {
                title: "Kraft & Ausdauer",
                description: "Kettlebells, TRX, Eigengewicht — effektives Training ohne Schnickschnack. Kompakt, intensiv, zielführend.",
                icon: "💪"
              },
              {
                title: "Mobil & Stationär",
                description: "Unser Trainingsbereich ist flexibel. Manchmal arbeiten wir draußen im Park. Abwechslung hält dich bei der Stange.",
                icon: "🌿"
              }
            ].map((item, i) => (
              <div key={i} className="bg-white p-8 rounded-3xl hover:shadow-lg transition-shadow">
                <span className="text-4xl mb-4 block">{item.icon}</span>
                <h3 className="text-xl font-bold text-stone-900 mb-3">{item.title}</h3>
                <p className="text-stone-600 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-24 bg-green-900 text-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <p className="text-green-300 font-semibold text-sm tracking-wide uppercase mb-4">Stimmen</p>
            <h2 className="text-4xl md:text-5xl font-bold">
              Was unsere Mitglieder sagen
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                quote: "Ich war in drei großen Studios — nie hat jemand meinen Namen remembers. Hier kennt Jana mein Knie und Marc weiß, wann ich Push-Tage brauche.",
                name: "Sandra K.",
                member: "Seit 8 Monaten"
              },
              {
                quote: "Nach meinem Umzug nach Sachsenhausen habe ich drei Studios angeschaut. Formwerk war das einzige, wo ich mich nicht wie eine Nummer gefühlt habe.",
                name: "Thomas M.",
                member: "Seit 5 Monaten"
              },
              {
                quote: "Als berufstätige Mutter ist Zeit das Wichtigste. 45 Minuten Training, die sitzen. Und die Kids können manchmal zuschauen — das ist cool.",
                name: "Lisa W.",
                member: "Seit 11 Monaten"
              }
            ].map((t, i) => (
              <div key={i} className="bg-green-800/50 p-8 rounded-3xl backdrop-blur-sm">
                <p className="text-lg leading-relaxed mb-6 text-green-100">&ldquo;{t.quote}&rdquo;</p>
                <div>
                  <p className="font-bold">{t.name}</p>
                  <p className="text-green-300 text-sm">{t.member}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <p className="text-green-800 font-semibold text-sm tracking-wide uppercase mb-4">Mitgliedschaft</p>
            <h2 className="text-4xl md:text-5xl font-bold text-stone-900 mb-6">
              Fair. Transparent. Ohne versteckte Kosten.
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* Starter */}
            <div className="border-2 border-stone-200 p-8 rounded-3xl hover:border-green-200 transition-colors">
              <h3 className="text-xl font-bold text-stone-900 mb-2">Starter</h3>
              <p className="text-stone-500 mb-6">Für alle, die reinschnuppern wollen</p>
              <div className="mb-6">
                <span className="text-5xl font-bold text-stone-900">49€</span>
                <span className="text-stone-500">/Monat</span>
              </div>
              <ul className="space-y-3 text-stone-600 mb-8">
                <li className="flex items-center gap-2">
                  <span className="text-green-600">✓</span> 8 Trainings pro Monat
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-green-600">✓</span> Persönlicher Einführungscall
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-green-600">✓</span> Trainingsplan
                </li>
                <li className="flex items-center gap-2 text-stone-400">
                  <span>×</span> Kein Zugang zur App
                </li>
              </ul>
              <a href="#contact" className="block text-center bg-stone-100 text-stone-800 py-3 rounded-full font-semibold hover:bg-stone-200 transition-colors">
                Probestart buchen
              </a>
            </div>

            {/* Pro - Featured */}
            <div className="bg-green-900 text-white p-8 rounded-3xl relative overflow-hidden">
              <div className="absolute top-4 right-4 bg-green-500 text-white text-xs font-bold px-3 py-1 rounded-full">
                Beliebt
              </div>
              <h3 className="text-xl font-bold mb-2">Pro</h3>
              <p className="text-green-200 mb-6">Vollzugriff auf alles</p>
              <div className="mb-6">
                <span className="text-5xl font-bold">79€</span>
                <span className="text-green-200">/Monat</span>
              </div>
              <ul className="space-y-3 text-green-100 mb-8">
                <li className="flex items-center gap-2">
                  <span className="text-green-300">✓</span> Unbegrenzte Trainings
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-green-300">✓</span> Persönliche Betreuung
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-green-300">✓</span> Individueller Trainingsplan
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-green-300">✓</span> App-Zugang mit Tracking
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-green-300">✓</span> Nutrition-Guide
                </li>
              </ul>
              <a href="#contact" className="block text-center bg-white text-green-900 py-3 rounded-full font-semibold hover:bg-green-50 transition-colors">
                Probetraining buchen
              </a>
            </div>
          </div>

          <p className="text-center text-stone-500 mt-8 text-sm">
            Keine Mindestlaufzeit. Jederzeit kündbar. Keine Aufnahmegebühr.
          </p>
        </div>
      </section>

      {/* CTA / Contact */}
      <section id="contact" className="py-24 bg-stone-100">
        <div className="max-w-4xl mx-auto px-6">
          <div className="bg-white p-12 md:p-16 rounded-3xl shadow-xl text-center">
            <h2 className="text-4xl md:text-5xl font-bold text-stone-900 mb-6">
              Bereit für dein Probetraining?
            </h2>
            <p className="text-stone-600 text-lg mb-8 max-w-xl mx-auto">
              Komm vorbei, lerne uns kennen, und spüre selbst, ob das Studio zu dir passt.
              Kostenlos und unverbindlich — versprochen.
            </p>

            <form className="max-w-md mx-auto space-y-4 mb-8">
              <input
                type="text"
                placeholder="Dein Name"
                className="w-full px-5 py-3 rounded-xl border border-stone-200 focus:outline-none focus:border-green-500 transition-colors"
              />
              <input
                type="email"
                placeholder="Deine E-Mail"
                className="w-full px-5 py-3 rounded-xl border border-stone-200 focus:outline-none focus:border-green-500 transition-colors"
              />
              <input
                type="tel"
                placeholder="Telefon (optional)"
                className="w-full px-5 py-3 rounded-xl border border-stone-200 focus:outline-none focus:border-green-500 transition-colors"
              />
              <button
                type="submit"
                className="w-full bg-green-800 text-white py-4 rounded-xl font-semibold hover:bg-green-900 transition-colors"
              >
                Probetraining anfragen
              </button>
            </form>

            <p className="text-stone-500 text-sm">
              Oder schreib uns direkt:{" "}
              <a href="mailto:hallo@formwerk-fitness.de" className="text-green-800 font-medium hover:underline">
                hallo@formwerk-fitness.de
              </a>
            </p>
          </div>
        </div>
      </section>

      {/* Location */}
      <section className="py-16 bg-green-900 text-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <h3 className="font-bold text-lg mb-2">Adresse</h3>
              <p className="text-green-200">
                Schulstraße 12<br />
                60594 Frankfurt-Sachsenhausen
              </p>
            </div>
            <div>
              <h3 className="font-bold text-lg mb-2">Trainingszeiten</h3>
              <p className="text-green-200">
                Mo – Fr: 6:30 – 21:00<br />
                Sa: 9:00 – 14:00<br />
                So: Geschlossen
              </p>
            </div>
            <div>
              <h3 className="font-bold text-lg mb-2">Kontakt</h3>
              <p className="text-green-200">
                <a href="tel:+496912345678" className="hover:text-white transition-colors">+49 69 123 456 78</a><br />
                <a href="mailto:hallo@formwerk-fitness.de" className="hover:text-white transition-colors">hallo@formwerk-fitness.de</a>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-stone-900 text-stone-400 py-12">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-3">
              <Image src="/assets/images/logo.png" alt="Formwerk" width={32} height={32} className="rounded-lg opacity-70" />
              <span className="text-lg font-bold text-white">Formwerk</span>
            </div>
            <div className="flex gap-6 text-sm">
              <a href="#" className="hover:text-white transition-colors">Impressum</a>
              <a href="#" className="hover:text-white transition-colors">Datenschutz</a>
              <a href="#" className="hover:text-white transition-colors">AGB</a>
            </div>
            <p className="text-sm">
              © 2026 Formwerk. Made with 💚 in Sachsenhausen.
            </p>
          </div>
        </div>
      </footer>
    </main>
  );
}
