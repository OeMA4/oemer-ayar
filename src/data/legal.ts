import type { Lang, L } from './content';

/* ------------------------------------------------------------------
   Angaben und Texte für Impressum und Datenschutzerklärung.
   Leere Felder werden auf der Seite weggelassen.
   ------------------------------------------------------------------ */

export const legal = {
  // TODO: ladungsfähige Anschrift nachtragen (Pflicht nach § 5 DDG),
  // z. B. ['Musterstraße 1', '12345 Musterstadt']
  address: [] as string[],
  // USt-IdNr. eintragen, falls vorhanden (nicht die normale Steuernummer)
  vatId: '',
  phone: '',
  // Name und Anschrift des Webhosters
  hoster: 'wint.global GmbH, In der Steele 35, 40599 Düsseldorf',
  // Adresse steht nur im Impressum und wird erst im Browser zusammengesetzt (Spam-Schutz)
  emailUser: 'info',
  emailDomain: 'oemer-ayar.de',
};

export type LegalPageId = 'imprint' | 'privacy';

export const legalPages: Record<LegalPageId, { path: L; title: L }> = {
  imprint: {
    path: { de: '/impressum/', en: '/en/legal-notice/' },
    title: { de: 'Impressum', en: 'Legal notice' },
  },
  privacy: {
    path: { de: '/datenschutz/', en: '/en/privacy/' },
    title: { de: 'Datenschutzerklärung', en: 'Privacy policy' },
  },
};

export const imprintText = {
  basis: { de: 'Angaben gemäß § 5 DDG', en: 'Information pursuant to Section 5 DDG (German Digital Services Act)' },
  contact: { de: 'Kontakt', en: 'Contact' },
  email: { de: 'E-Mail', en: 'Email' },
  phone: { de: 'Telefon', en: 'Phone' },
  form: { de: 'Zum Kontaktformular', en: 'Go to contact form' },
  vat: {
    de: 'Umsatzsteuer-Identifikationsnummer gemäß § 27 a UStG',
    en: 'VAT identification number pursuant to Section 27 a of the German VAT Act',
  },
} satisfies Record<string, L>;

export const privacyUpdated: L = { de: 'Stand: Dezember 2026', en: 'Last updated: December 2026' };

export const privacySections: Record<Lang, { title: string; html: string }[]> = {
  de: [
    {
      title: 'Verantwortlicher',
      html: `<p>Verantwortlich für die Datenverarbeitung auf dieser Website ist Ömer Ayar, AyT Consulting. Die Kontaktdaten stehen im <a href="/impressum/">Impressum</a>.</p>`,
    },
    {
      title: 'Aufruf der Website',
      html: `<p>Beim Aufruf dieser Website überträgt Ihr Browser automatisch technische Daten an den Webserver, insbesondere IP-Adresse, Datum und Uhrzeit, aufgerufene Seite, zuvor besuchte Seite sowie Browser und Betriebssystem. Diese Daten können in Server-Protokollen gespeichert werden.</p>
<p>Die Verarbeitung ist nötig, um die Website auszuliefern und ihre Sicherheit und Stabilität zu gewährleisten. Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse am sicheren Betrieb). Die Protokolle werden gelöscht, sobald sie für diese Zwecke nicht mehr benötigt werden.</p>
<p>Die Website liegt bei einem externen Hosting-Dienstleister, der diese Daten verarbeitet{{hoster}}.</p>`,
    },
    {
      title: 'Kontaktformular',
      html: `<p>Wenn Sie das Kontaktformular nutzen, verarbeite ich Name, E-Mail-Adresse, Betreff und Nachricht, um Ihre Anfrage zu beantworten. Ohne diese Angaben kann das Formular nicht abgesendet werden. Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO, soweit es um einen Vertrag oder dessen Anbahnung geht, sonst Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse an der Beantwortung von Anfragen).</p>
<p>Für den Versand nutze ich den Dienst Formspree der Formspree, Inc., USA. Beim Absenden werden Ihre Angaben sowie technische Daten wie Ihre IP-Adresse an Formspree übertragen, dort gespeichert, auf Spam geprüft und per E-Mail an mich weitergeleitet. Dabei werden Daten in den USA verarbeitet. Formspree stützt die Übermittlung nach eigenen Angaben auf die Standardvertragsklauseln der EU-Kommission. Weitere Informationen: <a href="https://formspree.io/legal/privacy-policy/" target="_blank" rel="noopener noreferrer">Datenschutzerklärung von Formspree</a>.</p>
<p>Mein E-Mail-Postfach wird von Google (Gmail) bereitgestellt, Anbieter ist die Google Ireland Limited, Irland. Auch dabei können Daten in den USA verarbeitet werden. Weitere Informationen: <a href="https://policies.google.com/privacy?hl=de" target="_blank" rel="noopener noreferrer">Datenschutzerklärung von Google</a>.</p>
<p>Ich lösche Ihre Anfrage, sobald sie erledigt ist und keine gesetzlichen Aufbewahrungspflichten entgegenstehen.</p>`,
    },
    {
      title: 'Cookies und lokale Speicherung',
      html: `<p>Diese Website verwendet keine Cookies, keine Analyse-Dienste und keine Werbe-Tracker. Schriften werden vom eigenen Server geladen.</p>
<p>Wenn Sie zwischen hellem und dunklem Design wechseln, speichert Ihr Browser diese Auswahl lokal auf Ihrem Gerät („localStorage“). Sie wird nicht an mich übertragen und bleibt gespeichert, bis Sie die Websitedaten im Browser löschen. Die Speicherung ist für die von Ihnen gewünschte Funktion erforderlich (§ 25 Abs. 2 Nr. 2 TDDDG).</p>`,
    },
    {
      title: 'Links zu anderen Websites',
      html: `<p>Diese Website verlinkt auf externe Angebote wie LinkedIn, Xing, GitHub, freelance.de und freelancermap. Es sind einfache Links: Daten werden erst übertragen, wenn Sie einen Link anklicken. Danach gelten die Datenschutzhinweise des jeweiligen Anbieters.</p>`,
    },
    {
      title: 'Ihre Rechte',
      html: `<p>Sie haben im Rahmen der gesetzlichen Voraussetzungen das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung und Datenübertragbarkeit (Art. 15 bis 18 und 20 DSGVO).</p>
<p><strong>Widerspruchsrecht:</strong> Soweit die Verarbeitung auf Art. 6 Abs. 1 lit. f DSGVO beruht, können Sie ihr aus Gründen, die sich aus Ihrer besonderen Situation ergeben, jederzeit widersprechen (Art. 21 DSGVO).</p>
<p>Außerdem können Sie sich bei einer Datenschutz-Aufsichtsbehörde beschweren, zum Beispiel beim <a href="https://datenschutz.hessen.de" target="_blank" rel="noopener noreferrer">Hessischen Beauftragten für Datenschutz und Informationsfreiheit</a>.</p>
<p>Eine automatisierte Entscheidungsfindung einschließlich Profiling findet nicht statt.</p>`,
    },
  ],
  en: [
    {
      title: 'Controller',
      html: `<p>The controller for data processing on this website is Ömer Ayar, AyT Consulting. Contact details can be found in the <a href="/en/legal-notice/">legal notice</a>.</p>`,
    },
    {
      title: 'Visiting the website',
      html: `<p>When you visit this website, your browser automatically sends technical data to the web server, in particular your IP address, date and time, the page requested, the referring page, and your browser and operating system. This data may be stored in server logs.</p>
<p>The processing is necessary to deliver the website and to keep it secure and stable. The legal basis is Art. 6(1)(f) GDPR (legitimate interest in secure operation). Logs are deleted once they are no longer needed for these purposes.</p>
<p>The website is hosted by an external hosting provider, which processes this data{{hoster}}.</p>`,
    },
    {
      title: 'Contact form',
      html: `<p>When you use the contact form, I process your name, email address, subject and message in order to answer your enquiry. The form cannot be sent without this information. The legal basis is Art. 6(1)(b) GDPR where a contract or steps prior to a contract are concerned, otherwise Art. 6(1)(f) GDPR (legitimate interest in answering enquiries).</p>
<p>The form is sent using the service Formspree, provided by Formspree, Inc., USA. On submission, your details and technical data such as your IP address are transferred to Formspree, stored there, checked for spam and forwarded to me by email. This involves processing in the USA. According to Formspree, the transfer is based on the EU Commission's standard contractual clauses. More information: <a href="https://formspree.io/legal/privacy-policy/" target="_blank" rel="noopener noreferrer">Formspree privacy policy</a>.</p>
<p>My mailbox is provided by Google (Gmail); the provider is Google Ireland Limited, Ireland. This may also involve processing in the USA. More information: <a href="https://policies.google.com/privacy?hl=en" target="_blank" rel="noopener noreferrer">Google privacy policy</a>.</p>
<p>I delete your enquiry once it has been dealt with, unless statutory retention obligations apply.</p>`,
    },
    {
      title: 'Cookies and local storage',
      html: `<p>This website uses no cookies, no analytics services and no advertising trackers. Fonts are loaded from its own server.</p>
<p>When you switch between the light and dark theme, your browser stores this choice locally on your device ("localStorage"). It is not transmitted to me and remains stored until you clear the site data in your browser. The storage is necessary for the function you requested (Section 25(2) no. 2 TDDDG).</p>`,
    },
    {
      title: 'Links to other websites',
      html: `<p>This website links to external services such as LinkedIn, Xing, GitHub, freelance.de and freelancermap. These are plain links: data is only transferred when you click on one. The privacy policy of the respective provider then applies.</p>`,
    },
    {
      title: 'Your rights',
      html: `<p>Subject to the statutory requirements, you have the right of access, rectification, erasure, restriction of processing and data portability (Art. 15 to 18 and 20 GDPR).</p>
<p><strong>Right to object:</strong> Where processing is based on Art. 6(1)(f) GDPR, you may object to it at any time on grounds relating to your particular situation (Art. 21 GDPR).</p>
<p>You may also lodge a complaint with a data protection supervisory authority, for example the <a href="https://datenschutz.hessen.de" target="_blank" rel="noopener noreferrer">Hessian Commissioner for Data Protection and Freedom of Information</a>.</p>
<p>There is no automated decision-making, including profiling.</p>`,
    },
  ],
};
