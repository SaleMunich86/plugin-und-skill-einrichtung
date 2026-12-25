import { site } from '../site'

// Entwurf: beschreibt, was diese Seite technisch tut. Vor dem Livegang rechtlich prüfen lassen.
export function Datenschutz() {
  return (
    // Bleibt ausgeblendet, bis ein Link auf #datenschutz zeigt – wie eine eigene Unterseite
    <section id="datenschutz" className="hidden border-t border-ink/10 bg-white text-slate-700 target:block">
      <div className="mx-auto max-w-3xl px-6 py-24 leading-relaxed [&_h3]:mt-10 [&_h3]:text-xl [&_h3]:font-bold [&_h3]:text-ink [&_p]:mt-3">
        <h2 className="font-display text-[clamp(2.4rem,5.4vw,4.25rem)] leading-[1.05] text-ink">
          Datenschutzerklärung
        </h2>
        <p className="text-sm text-slate-600">Stand: Dezember 2026</p>

        <h3>1. Verantwortlicher</h3>
        <p>
          {site.name}, {site.owner}, {site.address.join(', ')}
          <br />
          Telefon: {site.phone.label}, E-Mail: {site.email}
        </p>

        <h3>2. Aufruf der Website</h3>
        <p>
          Beim Aufruf dieser Website verarbeitet unser Hosting-Anbieter ({site.hoster}) in unserem Auftrag technisch
          notwendige Daten: IP-Adresse, Datum und Uhrzeit, aufgerufene Seite, übertragene Datenmenge sowie Browser und
          Betriebssystem. Das ist nötig, um die Seite auszuliefern und den Betrieb abzusichern (Art. 6 Abs. 1 lit. f
          DSGVO). Die Protokolldaten werden nach {site.logRetention} gelöscht.
        </p>

        <h3>3. Cookies, Analyse und Drittanbieter</h3>
        <p>
          Diese Website setzt keine Cookies und nutzt keine Analyse- oder Werbedienste. Schriften und alle weiteren
          Inhalte liegen auf unserem eigenen Webspace; es werden keine Inhalte von Drittanbietern geladen. Links zu
          WhatsApp, Google und unserem Kundenportal führen erst nach einem Klick zu diesen Anbietern.
        </p>

        <h3>4. Kontakt per Formular, E-Mail, Telefon oder WhatsApp</h3>
        <p>
          Das Kontaktformular überträgt keine Daten an unseren Webserver. Es erstellt aus Ihren Angaben eine E-Mail in
          Ihrem eigenen E-Mail-Programm, die Sie selbst absenden. Wenn Sie uns schreiben oder anrufen, verarbeiten wir
          Ihre Angaben (Name, Kontaktdaten, Inhalt der Anfrage), um Ihr Anliegen zu bearbeiten. Schreiben Sie uns über WhatsApp, verarbeitet
          zusätzlich der Anbieter des Dienstes (WhatsApp Ireland Limited) Ihre Daten nach seinen eigenen
          Datenschutzbestimmungen.
        </p>
        <p>
          Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO, soweit es um ein Angebot oder einen Vertrag geht, sonst
          unser berechtigtes Interesse an der Beantwortung (Art. 6 Abs. 1 lit. f DSGVO). Die Angaben sind freiwillig;
          ohne sie können wir Ihre Anfrage nicht beantworten. Wir löschen die Daten, sobald Ihr Anliegen erledigt ist
          und keine gesetzlichen Aufbewahrungspflichten entgegenstehen.
        </p>

        <h3>5. Empfänger</h3>
        <p>
          Ihre Daten erhalten nur die Stellen, die wir für den Betrieb brauchen: unser Hosting-Anbieter und unser
          E-Mail-Anbieter, jeweils als Auftragsverarbeiter nach Art. 28 DSGVO. Eine automatisierte
          Entscheidungsfindung oder ein Profiling findet nicht statt.
        </p>

        <h3>6. Ihre Rechte</h3>
        <p>
          Sie haben das Recht auf Auskunft (Art. 15 DSGVO), Berichtigung (Art. 16), Löschung (Art. 17), Einschränkung
          der Verarbeitung (Art. 18) und Datenübertragbarkeit (Art. 20). Dafür genügt eine Nachricht an die oben
          genannte Adresse. Außerdem können Sie sich bei einer Datenschutz-Aufsichtsbehörde beschweren (Art. 77
          DSGVO), zum Beispiel an Ihrem Wohnort.
        </p>

        <h3>7. Widerspruchsrecht</h3>
        <p>
          Soweit wir Daten auf Grundlage berechtigter Interessen (Art. 6 Abs. 1 lit. f DSGVO) verarbeiten, können Sie
          dem jederzeit aus Gründen widersprechen, die sich aus Ihrer besonderen Situation ergeben (Art. 21 DSGVO).
        </p>

        <a
          href="#kontakt"
          className="mt-10 inline-flex min-h-11 items-center font-semibold text-deep underline underline-offset-4 hover:text-ink"
        >
          Zurück zum Kontakt
        </a>
      </div>
    </section>
  )
}
