# Wegbegleiter: App-Store-Plan (Stand 11.12.2026)

**Empfehlung: vorerst nicht einreichen.** Die Gäste auf der Homepage brauchen den App Store nicht. Die Seite lässt sich in Safari mit „Teilen → Zum Home-Bildschirm“ wie eine App ablegen.

## Warum nicht jetzt
1. **Apple-Warnung 4.3(a) (Spam) bei Biochemie.** Zugesagt wurde: vorerst keine neuen Apps einreichen, Antwort im Resolution Center abwarten.
2. **Richtlinie 4.2 (Mindestfunktionalität).** Eine App, die vor allem auf Webseiten und Käufe verweist, wird oft als „Webseite im Rahmen“ abgelehnt. Eigene Funktionen helfen: geführte Wahl, Merkliste, Musik, Wetter, Farbwahl, Zweisprachigkeit.
3. **Richtlinie 3.1.1 / 3.1.3 (Käufe).** Links zu Büchern und Apps im Web, die man dort digital bezahlt (eBooks, Web-Apps), können beanstandet werden. Gedruckte Bücher und Kalender sind unkritisch. Vor einer Einreichung prüfen, ob digitale Käufe verlinkt werden und wie die App sie darstellt.
4. **Gesundheitsnähe (1.4).** Die Rubrik „Naturheilkunde“ verweist auf Heilkunde-Apps. Texte sind zurückhaltend gehalten („ersetzt keine ärztliche Behandlung“), sollten vor Einreichung nochmals gelesen werden.

## Was vor einer Einreichung noch fehlt
- Antwort von Apple zu Biochemie abwarten.
- Capacitor-Hülle nach Muster `~/Projekte/app-27-tritypen/appstore` (Bundle-ID z. B. `com.verlagshausrathmer.wegbegleiter`), Symbol 1024×1024 aus dem Emblem.
- Schrift **EB Garamond** in die App legen (auf dem iPhone erscheint derzeit die Ersatzschrift Georgia, weil keine Webschrift geladen wird).
- Datenschutzseite (liegt für andere Apps als `datenschutz-app.html`) und App-Datenschutz: Wetter wird über die eigene Schnittstelle geholt, grober Standort wird aus der IP abgeleitet und nicht gespeichert. Das genau so angeben.
- Review-Anmerkung: kostenlos, keine Konten, keine Käufe in der App.
- Prüfvideo nur, wenn Apple danach fragt (erste Einreichung: ja, weil neue App).

## Ausbau-Ideen, die die Chancen verbessern
- Merkliste ist drin. Weiter: „Zuletzt angesehen“, Erinnerung „Heute ein Gedanke“, Suchfeld über den ganzen Katalog.
- Mehr eigene Inhalte statt Links: kurze Vorschau je Eintrag (Leseprobe-Absatz in eigenen Worten).
- Offline-Fähigkeit (Service Worker), damit sie auch ohne Netz startet.

## Entscheidung für heute
Web-Version als Teil der Homepage nutzen (Seite `wegbegleiter.html` liegt lokal bereit, nicht veröffentlicht). App-Store-Einreichung erst nach Aufhebung der Apple-Sperre und nur nach Detlefs Ja.
