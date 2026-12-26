<script setup lang="ts">
import { computed } from 'vue'
import { useData, withBase } from 'vitepress'

const { lang } = useData()
const de = computed(() => lang.value.startsWith('de'))
const link = (p: string) => withBase((de.value ? '' : '/en') + p)

const t = computed(() => de.value ? {
  title: 'Deine Dateien bleiben Dateien.',
  lead: 'synOCR macht Scans auf deiner Synology DiskStation durchsuchbar, benennt sie nach deinem Muster und legt sie in den passenden Ordnern ab.',
  start: 'Installation ansehen',
  sheet: { from: 'Allianz Versicherung', date: '14. März 2026', subject: 'Beitragsrechnung', a: 'Ihre ', b: 'Kfz', c: '-Versicherung, Kennzeichen HB‑XX 123' },
  in: 'Eingang', out: 'Ablage', scan: 'Scan_0042.pdf', name: '2026-03-14_#Kfz#Versicherung_Scan_0042.pdf',
  folders: ['Auto', 'Versicherungen'],
  note: 'Eine Datei, zwei Ordner: Hardlinks belegen den Speicherplatz nur einmal.',
  whyT: 'Der Ordner ist das Archiv',
  why: [
    'Viele Papierlos-Lösungen verwalten Dokumente in einer eigenen Datenbank. synOCR legt sie als normale PDFs in deine Freigaben. Du findest sie in der File Station, sicherst sie mit deinem gewohnten Backup und kannst sie auch ohne synOCR öffnen.',
    'Eingerichtet wird alles in der DSM-Oberfläche. Um Docker und OCRmyPDF kümmert sich synOCR selbst.'],
  gains: [
    ['Updates ohne Bangen', 'Dein Archiv hängt an keiner Datenbank, die bei einem Versionswechsel umgebaut werden muss. synOCR speichert nur Einstellungen, Regeln und Zähler in einer eigenen kleinen Datenbank. Deine abgelegten Dokumente bleiben bei einem Update unberührt.'],
    ['Umziehen heißt kopieren', 'Wechselst du irgendwann das NAS oder das System, nimmst du deine Ordner einfach mit. Der erkannte Text steckt im PDF, Datum und Tags stehen im Dateinamen. Ein Export ist nicht nötig.'],
    ['Aufhören geht jederzeit', 'Auch wenn du synOCR deinstallierst, bleiben deine Dokumente benannt, sortiert und durchsuchbar.']],
  stepsT: 'So läuft es ab',
  steps: [
    ['Ablegen', 'Der Scanner oder deine Scan-App speichert in den Quellordner. Die Ordnerüberwachung bemerkt neue Dateien.'],
    ['Erkennen', 'OCRmyPDF macht den Text durchsuchbar. synOCR sucht darin nach Datum und Begriffen.'],
    ['Einsortieren', 'Die Datei bekommt ihren Namen und landet in den Ordnern, die deine Regeln vorgeben.']],
  featT: 'Was du damit machen kannst',
  feats: [
    ['Regeln ohne Code', 'Im Regeleditor legst du fest, welche Begriffe zu welchem Tag und Ordner führen.', '/rules/'],
    ['RegEx mit Vorschau', 'Der Assistent setzt Suchmuster aus Bausteinen zusammen und zeigt die Treffer am eigenen Dokument.', '/rules/regex-assistant'],
    ['Datum erkennen', 'Auch ausgeschriebene Monate und internationale Schreibweisen.', '/guide/naming'],
    ['Scans aufbereiten', 'Leerseiten entfernen, Kontrast anpassen, Stapel an Trennblättern teilen, Bilder in PDFs umwandeln.', '/guide/ocr'],
    ['Benachrichtigen', 'Über DSM oder mit Apprise über viele weitere Dienste.', '/guide/notifications'],
    ['Eigene Skripte', 'Nach der Verarbeitung führt eine Regel auf Wunsch deinen Befehl aus.', '/reference/postscripts']],
  shot: 'Der RegEx-Assistent findet das Angebotsdatum in einem Beispieldokument.',
  dlT: 'Herunterladen',
  dl: 'Du brauchst eine DiskStation mit Intel-, AMD- oder 64-Bit-ARM-Prozessor und das Paket Container Manager (früher Docker).',
  more: 'Paketquelle und weitere Downloads',
} : {
  title: 'Your files stay files.',
  lead: 'synOCR makes scans on your Synology DiskStation searchable, renames them to your pattern and files them in the right folders.',
  start: 'Read the installation guide',
  sheet: { from: 'Allianz Insurance', date: 'March 14, 2026', subject: 'Premium invoice', a: 'Your ', b: 'car', c: ' insurance, registration HB‑XX 123' },
  in: 'Input', out: 'Archive', scan: 'Scan_0042.pdf', name: '2026-03-14_#Car#Insurance_Scan_0042.pdf',
  folders: ['Car', 'Insurance'],
  note: 'One file, two folders: hard links use the disk space only once.',
  whyT: 'The folder is the archive',
  why: [
    'Many paperless tools manage documents in their own database. synOCR stores them as ordinary PDFs in your shared folders. You find them in File Station, include them in your usual backup and can open them without synOCR.',
    'Everything is set up in the DSM interface. synOCR takes care of Docker and OCRmyPDF itself.'],
  gains: [
    ['Updates without worry', 'Your archive does not depend on a database that has to be converted when the version changes. synOCR only keeps settings, rules and counters in a small database of its own. An update leaves your filed documents untouched.'],
    ['Moving means copying', 'If you switch to another NAS or system one day, you simply take your folders with you. The recognized text is inside the PDF, and the date and tags are in the file name. No export needed.'],
    ['Stop whenever you like', 'Even if you uninstall synOCR, your documents stay named, sorted and searchable.']],
  stepsT: 'How it works',
  steps: [
    ['Drop', 'Your scanner or scan app saves to the source folder. Folder monitoring notices new files.'],
    ['Recognize', 'OCRmyPDF makes the text searchable. synOCR looks for dates and terms in it.'],
    ['File', 'The file gets its name and lands in the folders your rules define.']],
  featT: 'What you can do with it',
  feats: [
    ['Rules without code', 'Use the rule editor to decide which terms lead to which tag and folder.', '/rules/'],
    ['RegEx with preview', 'The wizard builds search patterns from blocks and shows matches in your own document.', '/rules/regex-assistant'],
    ['Find dates', 'Including spelled-out months and international formats.', '/guide/naming'],
    ['Clean up scans', 'Remove blank pages, adjust contrast, split stacks at separator sheets, turn images into PDFs.', '/guide/ocr'],
    ['Get notified', 'Through DSM, or through many other services with Apprise.', '/guide/notifications'],
    ['Run your own scripts', 'A rule can run your command once a file has been processed.', '/reference/postscripts']],
  shot: 'The RegEx wizard finds the offer date in a sample document (German interface).',
  dlT: 'Download',
  dl: 'You need a DiskStation with an Intel, AMD or 64-bit ARM processor and the Container Manager package (formerly Docker).',
  more: 'Package source and other downloads',
})
</script>

<template>
  <div class="home">
    <section class="hero">
      <div class="hero-text">
        <h1>{{ t.title }}</h1>
        <p class="lead">{{ t.lead }}</p>
        <div class="actions">
          <DownloadLinks compact />
          <a class="btn secondary" :href="link('/guide/installation')">{{ t.start }}</a>
        </div>
      </div>

      <div class="filing">
        <div class="sheet">
          <p class="sheet-file">{{ t.in }}/{{ t.scan }}</p>
          <p><mark>{{ t.sheet.from }}</mark></p>
          <p class="right"><mark>{{ t.sheet.date }}</mark></p>
          <p><strong>{{ t.sheet.subject }}</strong></p>
          <p>{{ t.sheet.a }}<mark>{{ t.sheet.b }}</mark>{{ t.sheet.c }}</p>
          <span class="line" aria-hidden="true" /><span class="line short" aria-hidden="true" />
        </div>
        <ul class="tree" :aria-label="t.out">
          <li v-for="f in t.folders" :key="f">
            <span class="folder">{{ t.out }}/{{ f }}</span>
            <span class="file">{{ t.name }}</span>
          </li>
        </ul>
        <p class="note">{{ t.note }}</p>
      </div>
    </section>

    <section class="split">
      <h2>{{ t.whyT }}</h2>
      <div>
        <p v-for="p in t.why" :key="p">{{ p }}</p>
        <div v-for="[h, p] in t.gains" :key="h" class="gain"><h3>{{ h }}</h3><p>{{ p }}</p></div>
      </div>
    </section>

    <section class="split">
      <h2>{{ t.stepsT }}</h2>
      <ol class="steps">
        <li v-for="[h, p] in t.steps" :key="h"><h3>{{ h }}</h3><p>{{ p }}</p></li>
      </ol>
    </section>

    <section>
      <h2>{{ t.featT }}</h2>
      <div class="feats">
        <div v-for="[h, p, l] in t.feats" :key="h"><h3><a :href="link(l)">{{ h }}</a></h3><p>{{ p }}</p></div>
      </div>
      <figure class="shot">
        <img :src="withBase('/img/regex-assistant.png')" :alt="t.shot" width="1648" height="1234" loading="lazy" />
        <figcaption>{{ t.shot }}</figcaption>
      </figure>
    </section>

    <section class="split">
      <h2>{{ t.dlT }}</h2>
      <div><p>{{ t.dl }}</p><DownloadLinks /><p><a :href="link('/download')">{{ t.more }}</a></p></div>
    </section>
  </div>
</template>
