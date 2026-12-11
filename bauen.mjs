// Baut katalog.js und die Titelbilder (cov/*.jpg) aus der Homepage.
// Aufruf: node bauen.mjs   (Homepage-Ordner unten anpassen)
import fs from 'fs';
import vm from 'vm';
import { execFileSync } from 'child_process';

const HP = process.env.HP || process.env.HOME + '/Projekte/verlag-links-wt';
const ctx = {};
vm.createContext(ctx);
vm.runInContext(fs.readFileSync(HP + '/buecher-daten.js', 'utf8') + ';this.D=BUECHER_DATEN', ctx);
const D = ctx.D;
fs.mkdirSync('cov', { recursive: true });

const WEB = 'https://www.verlagshausrathmer.com/';
// ---- Apps: [id, [t de, t en], [s de, s en], url de, url en, needs]
const A = (id, t, s, d, e, needs) => ({ id, typ: 'app', t, s, d: d.startsWith('http') ? d : WEB + d, e: e ? (e.startsWith('http') ? e : WEB + e) : '', needs });
const apps = [
  A('balken', ['Der Balken im Auge', 'The Beam in Your Eye'], ['Der leichteste Einstieg ins Enneagramm: acht Stationen führen Sie zu Ihrem Muster.', 'The easiest way into the Enneagram: eight stations lead you to your pattern.'], 'balken-im-auge-app.html', 'beam-in-your-eye-app.html', ['selbst']),
  A('codeapp', ['Der Code deiner Persönlichkeit', 'The Code of Your Personality'], ['Sie kommen Ihrem eigenen Typ Schritt für Schritt auf die Spur.', 'You find your own type step by step.'], 'code-persoenlichkeit-app.html', 'code-of-your-personality-app.html', ['selbst']),
  A('typenblick', ['Typenblick', 'Type Spotter'], ['Ein Rätselspiel mit 100 Persönlichkeiten der Geschichte: Typ erraten, Muster kennenlernen.', 'A guessing game with 100 historical figures: guess the type, get to know the pattern.'], 'typenblick-app.html', 'type-spotter-app.html', ['selbst', 'hoeren']),
  A('kompass', ['Enneagramm-Heilungskompass', 'Enneagram Healing Compass'], ['Die große App: alle 27 Subtypen mit Homöopathie, Bachblüten, Edelsteinen und mehr. Gratis ausprobieren.', 'The big app: all 27 subtypes with homeopathy, Bach flowers, gemstones and more. Try it free.'], 'kompass.html', 'kompass-en.html', ['natur', 'selbst']),
  A('lexikonapp', ['Enneagramm-Lexikon', 'Enneagram Lexicon'], ['Über 6.000 Stichwörter zu Typen und Subtypen zum Nachschlagen.', 'Over 6,000 entries on types and subtypes to look things up.'], 'enneagramm-lexikon-app.html', 'enneagram-lexicon-app.html', ['nachschlagen']),
  A('subtypenapp', ['Die verborgene Dynamik der 27 Subtypen', 'The Hidden Dynamics of the 27 Subtypes'], ['Alle 27 Subtypen mit Blickqualität, Körpersprache und Glossar.', 'All 27 subtypes with gaze quality, body language and glossary.'], 'die-verborgene-dynamik-der-27-subtypen-app.html', 'the-hidden-dynamics-of-the-27-subtypes-app.html', ['nachschlagen']),
  A('metaapp', ['Meta-Intelligenz', 'Meta-Intelligence'], ['Beobachtungsübungen zum Selbermachen und ein Zeitgeber für Stille.', 'Observation exercises to do yourself and a timer for stillness.'], 'meta-intelligenz-app.html', 'meta-intelligence-app.html', ['ruhe', 'beruf']),
  A('beziehungapp', ['Die Sprache unserer Beziehungen', 'The Language of Our Relationships'], ['Zwei Typen wählen und sehen, was verbindet und was auslöst. Mit Alltagsbeispielen.', 'Choose two types and see what connects and what triggers. With everyday examples.'], 'die-sprache-unserer-beziehungen-app.html', 'the-language-of-our-relationships-app.html', ['beziehung']),
  A('begegnung', ['Enneagrammbegegnung', 'Enneagram Encounter'], ['Kostenlos: Freundschaft, Austausch und Partnerschaft für Menschen, die das Enneagramm kennen.', 'Free: friendship, exchange and partnership for people who know the Enneagram.'], 'enneagrammbegegnung.html', 'enneagram-encounter.html', ['beziehung']),
  A('sexapp', ['Die Sprache unserer Sexualität', 'The Language of Our Sexuality'], ['Für Erwachsene: Praxistipps, die neun Typen und Paare. Das ganze Buch in der App.', 'For adults: practical tips, the nine types and couples. The whole book in the app.'], 'die-sprache-unserer-sexualitaet-app.html', 'the-language-of-our-sexuality-app.html', ['beziehung']),
  A('eltern', ['Enneagramm für Eltern', 'Enneagram for Parents'], ['Kinder verstehen: Was jedes Kind braucht, je nach Typ und Subtyp.', 'Understanding children: what each child needs, by type and subtype.'], 'https://apps.apple.com/de/app/id6842344980', 'https://apps.apple.com/us/app/id6842344980', ['beziehung']),
  A('tritypen', ['Tritypen des Enneagramms', 'Tritypes of the Enneagram'], ['Die drei Typen, die zusammen Ihr Muster bilden, mit allen Kombinationen zum Nachschlagen.', 'The three types that together form your pattern, with all combinations to look up.'], 'https://apps.apple.com/de/app/id6842204267', 'https://apps.apple.com/us/app/id6842204267', ['selbst', 'nachschlagen']),
  A('weltreise', ['Enneagramm-Weltreise', 'Enneagram World Tour'], ['202 Länder nach Typ und Subtyp, mit Weltkarte und Globus.', '202 countries by type and subtype, with world map and globe.'], 'enneagramm-weltreise-app.html', 'enneagram-world-tour-app.html', ['nachschlagen', 'hoeren']),
  A('fuehrungapp', ['Führung mit Fundament', 'Leadership with Foundation'], ['Neun Führungstypen, Gesprächsvorbereitung und Team-Kompass. Mit freier Leseprobe.', 'Nine leadership types, conversation preparation and team compass. With a free sample.'], 'fuehrung-mit-fundament-app.html', 'leadership-with-foundation-app.html', ['beruf']),
  A('burnoutapp', ['Burnout – Wenn die Stille brennt', 'Burnout – When Silence Burns'], ['Burnout verstehen, Typ für Typ: Muster, Frühwarnzeichen, Vorlesefunktion und Tagebuch.', 'Understanding burnout, type by type: patterns, early warning signs, read-aloud and journal.'], 'burnout-wenn-die-stille-brennt-app.html', 'burnout-when-silence-burns-app.html', ['beruf', 'ruhe']),
  A('bitcoin', ['Bitcoin verstehen', 'Understanding Bitcoin & You'], ['Bitcoin und Geld in einfachen Worten verstehen, ohne Anlageberatung. Ab 18.', 'Understand Bitcoin and money in plain words, no investment advice. 18+.'], 'https://apps.apple.com/de/app/id6842835842', 'https://apps.apple.com/us/app/id6842835842', ['nachschlagen']),
  A('stille', ['Stille & Weite', 'Stillness & Space'], ['Übungen, 68 Klänge und kleine Wege in die Stille. Gratis ausprobieren.', 'Exercises, 68 sounds and small paths into stillness. Try it free.'], 'stille-und-weite.html', 'stille-and-space.html', ['ruhe']),
  A('autogen', ['Autogenes Training', 'Autogenic Training'], ['Sieben Grundübungen, gesprochen in der Stimme von Detlef Rathmer.', 'Seven basic exercises, spoken in the voice of Detlef Rathmer.'], 'autogenes-training-app.html', 'autogenic-training-app.html', ['ruhe']),
  A('schlaf', ['Schlaf gut', 'Sleep Well'], ['Abendliche Begleitung zum Einschlafen und Abschalten.', 'An evening companion for falling asleep and winding down.'], 'https://schlafgut.9rathmer.workers.dev/', 'https://schlafgut.9rathmer.workers.dev/', ['ruhe']),
  A('heilungapp', ['Heilung verstehen', 'Understanding Healing'], ['Kurze Fragen und Antworten, Übungen zur Wahrnehmung, Register und Suche.', 'Short questions and answers, perception exercises, index and search.'], 'heilung-verstehen-app.html', 'understanding-healing-app.html', ['natur']),
  A('seelen', ['Neun Seelenblüten', 'Nine Soul Blossoms'], ['Die neun Bachblüten zu den neun Typen: Blüte finden, Buchauszüge, Tagebuch.', 'The nine Bach flowers for the nine types: find a flower, book excerpts, journal.'], 'neun-seelenblueten.html', 'nine-soul-blossoms.html', ['natur']),
  A('aroma', ['Enneagramm-Aromatherapie', 'Enneagram Aromatherapy'], ['Düfte und ätherische Öle zu den neun Typen, zum Nachschlagen und Ausprobieren.', 'Scents and essential oils for the nine types, to look up and explore.'], 'https://aromatherapie-app.9rathmer.workers.dev/start', 'https://aromatherapie-app.9rathmer.workers.dev/start-en', ['natur']),
  A('chronoapp', ['Chrono-Ennea-Typ', 'Chrono Ennea Type'], ['Ernährung im Rhythmus der Organe, nach Organuhr und Enneagramm, mit Rezepten.', 'Eating in rhythm with the organs, by organ clock and Enneagram, with recipes.'], 'chrono-ennea-typ-app.html', 'chrono-ennea-type-app.html', ['natur']),
  A('klang', ['Klangkompass', 'Sound Compass'], ['Über 1.300 Lieder von Detlef Rathmer, geordnet nach Typ, Stimmung und Stil.', 'Over 1,300 songs by Detlef Rathmer, sorted by type, mood and style.'], 'klangkompass-app.html', 'sound-compass-app.html', ['hoeren', 'ruhe']),
  A('zooapp', ['Enneagramm-Zoo', 'Enneagram Zoo'], ['27 Tiere für 27 Subtypen, 270 farbige Cartoons, Tier-Test und Vergleich.', '27 animals for 27 subtypes, 270 colour cartoons, animal test and comparison.'], 'enneagramm-zoo-app.html', 'enneagram-zoo-app.html', ['hoeren', 'nachschlagen']),
  A('naturwunder', ['Naturwunder', 'Wonders of Nature'], ['Der Naturkalender im Jahreslauf: jeden Tag ein Wunder der Natur, zum Teilen als Bild.', 'The nature calendar through the year: a wonder of nature every day, shareable as an image.'], 'https://naturwunder.9rathmer.workers.dev/', 'https://naturwunder.9rathmer.workers.dev/', ['geschenk', 'ruhe']),
  A('bisduda', ['Bis du da bist', 'Until You Are Here'], ['Begleitung durch Schwangerschaft und Geburt, mit eigenen Texten zum Weitergeben.', 'Companion through pregnancy and birth, with texts of its own to pass on.'], 'https://bis-du-da-bist.9rathmer.workers.dev/', 'https://bis-du-da-bist.9rathmer.workers.dev/', ['geschenk', 'beziehung']),
  A('repapp', ['Rathmer’s Repertorium', 'Rathmer’s Repertory'], ['Repertorisations-Software für klassische Homöopathen, 27.981 Rubriken. Gratis ausprobieren.', 'Repertorisation software for classical homeopaths, 27,981 rubrics. Try it free.'], 'repertorium.html', 'repertory.html', ['fach']),
  A('advent', ['Adventskalender 2026', 'Advent calendar 2026'], ['24 Türchen mit Gedanken, Impulsen und kleinen Übungen zur Stille. Kostenlos.', '24 little doors with thoughts, impulses and small exercises for stillness. Free.'], 'adventskalender.html', '', ['geschenk', 'ruhe'])
];
// ---- Bücher: [key, needs, [s de, s en], enKey ('' = nicht auf Englisch)]
const B = (key, needs, s, en = '', typ = 'buch') => ({ id: 'b-' + key, typ, key, needs, s, en });
const books = [
  B('der-code-deiner-persoenlichkeit', ['selbst'], ['Dem eigenen Enneagrammtyp Schritt für Schritt auf die Spur kommen.', 'Find your own Enneagram type step by step.'], 'the-code-of-your-personality'),
  B('wer-du-wirklich-bist-band-1', ['selbst'], ['Der Einstieg in die neun Typen, leicht und persönlich.', 'The entry into the nine types, light and personal.']),
  B('die-praxis-der-typbestimmung-taschenbuch', ['selbst'], ['Wie man den eigenen Typ im Alltag erkennt und sicher bestimmt.', 'How to recognise and determine your own type in daily life.']),
  B('rathmer-s-enneagramm-typentest', ['selbst'], ['Ein Typentest zum Selbermachen.', 'A type test you can do yourself.']),
  B('motivationaler-enneagramm-typentest', ['selbst'], ['Der Typentest nach Motivation statt nach Verhalten.', 'The type test by motivation rather than by behaviour.'], 'motivational-enneagram-type-test-english'),
  B('hinter-der-leidenschaft', ['selbst'], ['Die neun Wunden des Enneagramms und ihre Leidenschaften.', 'The nine wounds of the Enneagram and their passions.']),
  B('du-bist-nicht-dein-zweifel', ['selbst', 'ruhe'], ['Ein Buch über Zweifel und den Weg, ihnen nicht zu glauben.', 'A book about doubt and learning not to believe it.']),
  B('das-seminar-wenn-masken-fallen', ['selbst'], ['Ein Seminar als Geschichte: Was geschieht, wenn Masken fallen.', 'A seminar told as a story: what happens when masks fall.']),
  B('die-sprache-unserer-beziehungen', ['beziehung'], ['Was Paare und Freunde verbindet und was sie auslöst, Typ für Typ.', 'What connects couples and friends and what triggers them, type by type.']),
  B('die-sprache-unserer-sexualitaet', ['beziehung'], ['Für Erwachsene: Nähe und Sexualität im Spiegel der neun Typen.', 'For adults: closeness and sexuality through the nine types.']),
  B('wenn-die-stille-brennt', ['beruf', 'ruhe'], ['Burnout, Typ für Typ: Warnzeichen erkennen, bevor die Stille brennt.', 'Burnout, type by type: recognise warning signs before the silence burns.']),
  B('fuehrung-mit-fundament', ['beruf'], ['Das Enneagramm für Führung und Team.', 'The Enneagram for leadership and teams.']),
  B('meta-intelligenz', ['beruf', 'ruhe'], ['Beobachten lernen: Übungen für einen klaren Blick auf sich selbst.', 'Learning to observe: exercises for a clear view of yourself.']),
  B('sei-still-und-wisse-ich-bin-gott', ['ruhe'], ['Ein stilles Buch zum langsamen Lesen.', 'A quiet book to read slowly.']),
  B('nichts-und-alles', ['ruhe'], ['Gedanken über Leere und Fülle.', 'Thoughts on emptiness and fullness.']),
  B('der-raum-hinter-allem', ['ruhe'], ['Ein Buch über den Raum, in dem alles geschieht.', 'A book about the space in which everything happens.']),
  B('7-wege-zu-dir-selbst-lebenskunst-fuer-den-alltag', ['ruhe', 'geschenk'], ['Sieben Wege zur Lebenskunst im Alltag. Ein gutes Geschenk.', 'Seven paths to the art of living in daily life. A good gift.']),
  B('in-der-tiefe-der-zeit', ['ruhe', 'hoeren'], ['27 Geschichten, auch als Hör-App erhältlich.', '27 stories, also available as an audio app.']),
  B('heilung-als-erinnerung', ['natur'], ['Heilung neu verstehen: die neun Wege des Enneagramms.', 'Understanding healing anew: the nine paths of the Enneagram.']),
  B('enneagramm-bachblueten-therapie', ['natur'], ['Bachblüten im Licht des Enneagramms.', 'Bach flowers in the light of the Enneagram.']),
  B('die-enneagramm-aromatherapie', ['natur'], ['Düfte und ätherische Öle im Licht des Enneagramms.', 'Scents and essential oils in the light of the Enneagram.']),
  B('enneagramm-biochemie', ['natur'], ['Schüßler-Salze im Licht des Enneagramms.', 'Schüßler salts in the light of the Enneagram.']),
  B('chrono-ennea-typ-ernaehrung-im-rhythmus-der-organe', ['natur'], ['Ernährung im Rhythmus der Organe, mit Rezepten.', 'Eating in rhythm with the organs, with recipes.']),
  B('leidenschaft-und-heilung', ['natur', 'selbst'], ['Wie Leidenschaften entstehen und wie Heilung beginnen kann.', 'How passions arise and how healing can begin.']),
  B('archetypen-der-tiere-im-enneagramm', ['nachschlagen', 'geschenk'], ['Tier-Archetypen als Zugang zu den Typen.', 'Animal archetypes as a way into the types.']),
  B('wer-du-wirklich-bist-band-2', ['selbst'], ['Band 2 der Reihe: die Typen im Alltag.', 'Volume 2 of the series: the types in daily life.']),
  B('typ-1-die-ewige-suche-nach-vollkommenheit', ['geschenk', 'selbst'], ['Kalender für Ihren Typ: neun Ausgaben, eine für jeden Typ.', 'Calendars for your type: nine editions, one for each type.'], '', 'kal'),
  B('rathmer-s-grosses-enneagramm-lexikon-von-a-z-taschenbuch', ['nachschlagen'], ['Das große Nachschlagewerk von A bis Z.', 'The big reference work from A to Z.']),
  B('die-verborgene-dynamik-der-27-subtypen', ['nachschlagen'], ['Alle 27 Subtypen im Detail.', 'All 27 subtypes in detail.'], 'the-hidden-dynamics-of-the-27-subtypes'),
  B('die-27-persoenlichkeiten-des-enneagramms', ['nachschlagen'], ['Kompakt: die 27 Persönlichkeiten im Überblick.', 'Compact: the 27 personalities at a glance.']),
  B('einzelstudie-se1', ['nachschlagen'], ['27 literarische Porträts, eines für jeden Subtyp.', '27 literary portraits, one for each subtype.']),
  B('enneagramm-zoo', ['nachschlagen', 'geschenk'], ['27 Tiere für 27 Subtypen, farbig und mit Humor.', '27 animals for 27 subtypes, in colour and with humour.']),
  B('gesichter-des-inneren-feuers-das-neue-enneagramm-buch', ['nachschlagen'], ['Das große Hauptwerk zum Enneagramm.', 'The major main work on the Enneagram.']),
  B('die-27-gesichter-der-seele-ein-psychologischer-subtypenroman', ['nachschlagen'], ['Ein psychologischer Roman über die 27 Subtypen.', 'A psychological novel about the 27 subtypes.']),
  B('meta-intelligenz-das-hoerbuch', ['hoeren', 'ruhe'], ['Das Buch zum Zuhören.', 'The book to listen to.']),
  B('der-ewige-kalender-der-selbsterkenntnis', ['geschenk', 'selbst'], ['Ein Kalender, der jedes Jahr gilt, mit Gedanken zur Selbsterkenntnis.', 'A calendar that works every year, with thoughts on self-knowledge.'], '', 'kal'),
  B('der-ewige-kalender-der-liebe', ['geschenk', 'beziehung'], ['Ein ewiger Kalender zur Liebe.', 'An eternal calendar on love.'], '', 'kal'),
  B('der-ewige-kalender-der-naturwunder', ['geschenk', 'ruhe'], ['Ein ewiger Kalender der Naturwunder.', 'An eternal calendar of the wonders of nature.'], '', 'kal'),
  B('der-weltweit-erste-enneagramm-wandkalender', ['geschenk'], ['Der Wandkalender zum Enneagramm.', 'The Enneagram wall calendar.'], 'the-eternal-enneagramm-wall-calendar', 'kal'),
  B('der-weltweit-erste-enneagramm-tischkalender', ['geschenk'], ['Der Tischkalender zum Enneagramm.', 'The Enneagram desk calendar.'], '', 'kal'),
  B('der-weltweit-erste-enneagramm-kuechenkalender', ['geschenk'], ['Der Küchenkalender zum Enneagramm.', 'The Enneagram kitchen calendar.'], '', 'kal'),
  B('rathmer-s-repertorium-gebundene-ausgabe', ['fach'], ['Das große Repertorium für klassische Homöopathen.', 'The great repertory for classical homeopaths.']),
  B('lehrbuch-der-enneagramm-homoeopathie-band-1-taschenbuch', ['fach'], ['Lehrbuch der Enneagramm-Homöopathie, Band 1.', 'Textbook of Enneagram homeopathy, volume 1.']),
  B('der-kern-der-heilmittel-the-core-of-the-remedies-gebunden', ['fach'], ['Der Kern der Heilmittel, zweisprachig.', 'The core of the remedies, bilingual.'], 'der-kern-der-heilmittel-the-core-of-the-remedies-gebunden'),
  B('die-dynamik-der-9-enneagramm-heilmittel-gebundene-ausgabe', ['fach'], ['Die Dynamik der neun Enneagramm-Heilmittel.', 'The dynamics of the nine Enneagram remedies.']),
  B('fallanalyse-in-der-homoeopathie-nach-sehgal', ['fach'], ['Fallanalyse in der Homöopathie nach Sehgal.', 'Case analysis in homeopathy after Sehgal.']),
  B('gesetzeskunde-fuer-heilpraktiker', ['fach'], ['Gesetzeskunde für die Heilpraktiker-Prüfung.', 'Law for the Heilpraktiker exam.'])
];
const items = [...apps];
let missing = [];
for (const b of books) {
  const d = D[b.key];
  if (!d) { missing.push(b.key); continue; }
  const title = d.title.replace(/ – (Gebundene Ausgabe|Taschenbuch)$/, '').replace(/ \((Taschenbuch|Hardcover|Gebunden)\)$/, '');
  let t = [title, title];
  if (b.en && D[b.en]) t = [title, D[b.en].title];
  const cov = 'cov/' + b.key + '.jpg';
  try {
    execFileSync('sips', ['-s', 'format', 'jpeg', '-s', 'formatOptions', '70', '-Z', '300', HP + '/' + d.cover, '--out', cov], { stdio: 'ignore' });
  } catch (e) { console.warn('kein Bild:', b.key); }
  items.push({
    id: b.id, typ: b.typ, t, s: b.s, needs: b.needs,
    d: WEB + 'buch/' + b.key + '.html',
    e: b.en ? WEB + 'buch/' + b.en + '.html' : '',
    img: fs.existsSync(cov) ? cov : '', pr: d.price || ''
  });
}
const tk = items.find(i => i.id === 'b-typ-1-die-ewige-suche-nach-vollkommenheit');
if (tk) { tk.t = ['Typ-Kalender 1 bis 9', 'Type calendars 1 to 9']; tk.d = WEB + 'kalender.html'; tk.pr = 'je ' + tk.pr; }
// Sonderfall Einzelstudien
const es = items.find(i => i.id === 'b-einzelstudie-se1');
if (es) { es.t = ['Literarische Porträts der 27 Subtypen', 'Literary portraits of the 27 subtypes']; es.s = ['27 Porträts, eines für jeden Subtyp, als eigene Bücher.', '27 portraits, one for each subtype, as individual books.']; es.d = WEB + 'einzelstudien.html'; es.pr = 'je ' + es.pr; }
if (missing.length) console.warn('FEHLT in buecher-daten.js:', missing.join(', '));
fs.writeFileSync('katalog.js', '// erzeugt von bauen.mjs, nicht von Hand ändern\nconst KATALOG=' + JSON.stringify(items, null, 1) + ';\n');
console.log(items.length, 'Einträge,', fs.readdirSync('cov').length, 'Bilder');
