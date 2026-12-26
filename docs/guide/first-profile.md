# Das erste Profil

Ein Profil legt fest, aus welchem Ordner synOCR Dateien holt, was damit passiert und wo sie landen. Du kannst beliebig viele Profile anlegen, zum Beispiel eines für private und eines für geschäftliche Dokumente.

## Ordner festlegen

Öffne in synOCR die Seite **Konfiguration** und dort den Bereich **Allgemein**. Über das Lupensymbol wählst du die Ordner aus und legst bei Bedarf neue an.

<DemoVideo name="folder-picker" label="Quell- und Zielverzeichnis auswählen und einen neuen Unterordner anlegen" />

| Feld | Bedeutung |
| --- | --- |
| **Quellverzeichnis** | Hier legt dein Scanner die Dateien ab. Unterordner werden nicht durchsucht. |
| **Zielverzeichnis** | Hier landen die fertigen PDFs. |
| **Backup-Verzeichnis** | Hier werden die Originale aufbewahrt. |
| **Verzeichnis für LOG-Dateien** | Hier liegen die Protokolle, die bei der Fehlersuche helfen. |

::: warning Backup-Verzeichnis nicht vergessen
Ist kein gültiges Backup-Verzeichnis eingetragen, löscht synOCR die Originale nach der Verarbeitung endgültig.
:::

Trägst du Pfade von Hand ein, müssen sie vollständig sein und mit dem Volume beginnen, zum Beispiel `/volume1/scans/eingang`. Groß- und Kleinschreibung muss stimmen.

::: details Die Ordnerauswahl funktioniert nicht?
Trage die Pfade von Hand ein oder öffne synOCR in einem neuen Fenster.

Nennt die Meldung den CSRF-Schutz, könnte es an der DSM-Option **Schutz gegen Cross-Site-Request-Forgery-Attacken verbessern** unter **Systemsteuerung → Sicherheit** liegen. Normalerweise funktioniert die Ordnerauswahl auch mit aktivem Schutz. Melde dich deshalb zuerst von DSM ab und wieder an. Die Option abzuschalten, könnte in Einzelfällen helfen, du würdest damit aber auf eine Schutzfunktion von DSM verzichten.
:::

## Ersten Lauf starten

1. Prüfe, dass das Profil aktiviert ist, und klicke auf **Speichern**.
2. Lege eine Test-PDF in das Quellverzeichnis.
3. Starte auf der Seite **Übersicht** die Verarbeitung.

Der erste Lauf dauert länger, weil synOCR das Docker-Image lädt und seine Python-Umgebung einrichtet. Den Fortschritt siehst du auf der Übersicht, die Ergebnisse darunter in der **Verarbeitungshistorie**. Ein Klick auf eine Zieldatei öffnet den Ordner in der File Station.

<DemoVideo name="progress" label="Fortschritt der Verarbeitung auf der Übersichtsseite (ältere Version, ohne Historie)" />

## Wie es weitergeht

- [Dateien automatisch verarbeiten](/guide/automation), sobald sie im Quellordner ankommen
- [Dateinamen und Ablage](/guide/naming) anpassen
- [Regeln](/rules/) anlegen, die Tags und Ordner vergeben
