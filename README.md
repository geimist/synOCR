![Visitors](https://hitscounter.dev/api/hit?url=https%3A%2F%2Fgithub.com%2Fgeimist%2FsynOCR&label=Visitors&icon=github&color=%23ffc107&message=&style=flat&tz=Europe%2FBerlin) [![Downloads](https://img.shields.io/github/downloads/geimist/synOCR/total?style=flat&logo=github&label=Downloads&color=1a56a8)](https://github.com/geimist/synOCR/releases)

# synOCR

**Deutsch** · [English](#synocr-english)

OCR und Dokumentenablage für deine Synology DiskStation. **Deine Dateien bleiben Dateien.**

synOCR macht gescannte PDFs und Bilder auf dem NAS durchsuchbar, benennt sie nach deinem Muster und legt sie in den passenden Ordnern ab. Eingerichtet wird alles in der DSM-Oberfläche. Deine Dokumente bleiben normale PDFs in deinen Freigaben, ohne eigene Datenbank.

> [!IMPORTANT]
> ## 📖 [Zur synOCR-Seite mit Download und Anleitung](https://geimist.github.io/synOCR/)
> Dort findest du alles an einem Ort, mit Suche:
>
> **[Download](https://geimist.github.io/synOCR/download)** · **[Installation](https://geimist.github.io/synOCR/guide/installation)** · **[Erstes Profil](https://geimist.github.io/synOCR/guide/first-profile)** · **[Regeln](https://geimist.github.io/synOCR/rules/)** · **[Häufige Fragen](https://geimist.github.io/synOCR/help/faq)** · **[Fehlersuche](https://geimist.github.io/synOCR/help/troubleshooting)**

![RegEx-Assistent von synOCR mit einem Beispieldokument](docs/public/img/regex-assistant.png)

## Funktionen

- **Texterkennung** mit [OCRmyPDF](https://github.com/ocrmypdf/OCRmyPDF), auch für Bilder
- **Umbenennen** nach eigenem Muster, mit Datum und Tags aus dem Dokument
- **Regeln** im visuellen Editor, bei Bedarf mit RegEx-Assistent oder YAML
- **Ablage** in mehreren Ordnern per Hardlink, ohne zusätzlichen Speicherplatz
- **Scan-Aufbereitung:** Leerseiten entfernen, Kontrast anpassen, Stapel an Trennblättern teilen
- **Automatik:** Ordnerüberwachung, Benachrichtigungen und eigene Skripte

## Voraussetzungen

DSM 7, ein Prozessor mit x86_64 oder aarch64 und das Paket Container Manager (Docker). Für DSM 6 gibt es eine [ältere Version](https://geimist.github.io/synOCR/guide/installation#dsm-6).

## Hilfe und Mitmachen

- Fragen: [Supportforum](https://www.synology-forum.de/threads/synocr-gui-fuer-ocrmypdf.99647/)
- Neuerungen: [Änderungsprotokoll](PKG_DSM7/CHANGELOG)
- Übersetzungen verbessern: [Anleitung](translation_instruction.md)
- Dokumentation: Die Texte liegen in [docs/](docs/). Korrekturen sind willkommen.

---

<a id="synocr-english"></a>

# synOCR (English)

OCR and document filing for your Synology DiskStation. **Your files stay files.**

synOCR makes scanned PDFs and images on your NAS searchable, renames them to your pattern and files them in the right folders. Everything is set up in the DSM interface. Your documents remain ordinary PDFs in your shared folders, without a separate database.

> [!IMPORTANT]
> ## 📖 [Visit the synOCR site for downloads and the guide](https://geimist.github.io/synOCR/en/)
> Everything in one place, with search:
>
> **[Download](https://geimist.github.io/synOCR/en/download)** · **[Installation](https://geimist.github.io/synOCR/en/guide/installation)** · **[First profile](https://geimist.github.io/synOCR/en/guide/first-profile)** · **[Rules](https://geimist.github.io/synOCR/en/rules/)** · **[FAQ](https://geimist.github.io/synOCR/en/help/faq)** · **[Troubleshooting](https://geimist.github.io/synOCR/en/help/troubleshooting)**

## Features

- **Text recognition** with [OCRmyPDF](https://github.com/ocrmypdf/OCRmyPDF), including images
- **Renaming** to your own pattern, with the date and tags found in the document
- **Rules** in a visual editor, with a RegEx wizard or YAML if needed
- **Filing** in several folders using hard links, without extra disk space
- **Scan clean-up:** remove blank pages, adjust contrast, split stacks at separator sheets
- **Automation:** folder monitoring, notifications and custom scripts

## Requirements

DSM 7, an x86_64 or aarch64 processor and the Container Manager (Docker) package. An [older version](https://geimist.github.io/synOCR/en/guide/installation#dsm-6) is available for DSM 6.

## Help and contributing

- Questions: [support forum](https://www.synology-forum.de/threads/synocr-gui-fuer-ocrmypdf.99647/) (German) or [discussions](https://github.com/geimist/synOCR/discussions)
- What's new: [changelog](PKG_DSM7/CHANGELOG)
- Improve translations: [instructions](translation_instruction.md)
- Documentation: the texts are in [docs/](docs/). Corrections are welcome.

## License

[GPL-3.0](LICENSE.md)
