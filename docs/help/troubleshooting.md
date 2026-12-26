# Fehlersuche

Die meisten Ursachen stehen im Protokoll. Es liegt im **Verzeichnis für LOG-Dateien** des Profils. Mit **LOGlevel** `2 debug` wird es ausführlicher. Zusätzlich legt synOCR dort den erkannten Text ab, was beim Prüfen von Regeln hilft.

## Dateien werden nicht verarbeitet

**Die Übersicht meldet „Alles erledigt“, aber im Quellordner liegen Dateien:**

- Ist das Profil aktiviert?
- Stimmt der Pfad des Quellverzeichnisses? Dateien in Unterordnern werden nicht beachtet.
- Passt das **Suchmuster Quelldateiname** zu den Dateien?
- Bei Bildern: Ist **Konvertiere Bilder zu PDF** eingeschaltet?

**Dateien bleiben als offen stehen:**

- Läuft die [Ordnerüberwachung](/guide/automation)?
- Steht ein Fehler im Protokoll?
- Ist die PDF verschlüsselt? Auch eine PDF, die sich öffnen, aber nicht bearbeiten lässt, kann nicht verarbeitet werden. Das kommt bei Kontoauszügen häufig vor.

## Die Datei wird verarbeitet, bevor der Scan fertig ist

Stelle eine [Verzögerung](/guide/automation#wenn-der-scanner-seite-fur-seite-schreibt) ein.

## synOCR lässt sich nicht öffnen

Bei der Meldung „Die gewünschte Seite kann nicht angezeigt werden“:

- Teste ein privates Browserfenster oder einen anderen Browser.
- Rufe DSM direkt auf, nicht über einen Reverse-Proxy.
- Teste ein lokales Benutzerkonto, falls deines zu einer Domäne gehört.

## Regeln greifen nicht wie erwartet

**Der Tag stimmt, aber die Datei liegt nicht im Ordner der Regel.** Wähle im Profil **verwende Regel-definierte Ordner**.

**Ein Begriff steht im Dokument, wird aber nicht gefunden.**

- Standardmäßig wird nur die erste Seite durchsucht. Ändere bei Bedarf den **Suchbereich für Tags**.
- Bei mehreren Wörtern erkennt die OCR oft unterschiedlich viele Leerzeichen. Aktiviere **Leerzeichen bereinigte Suche**.
- Sieh dir mit LOGlevel 2 den erkannten Text an. Vielleicht wurde ein Zeichen falsch gelesen.

## Berechtigungsfehler beim Zielordner

Gib dem Systembenutzer `synOCR` in der **Systemsteuerung** unter **Freigegebener Ordner** Lese- und Schreibrechte für die verwendeten Freigaben. Zeigt die Übersicht einen Hinweis zu fehlenden Berechtigungen, folge der Anleitung dort.

## Die fertige PDF ist nicht durchsuchbar

Öffne sie mit einem anderen Programm, etwa Adobe Reader oder der Vorschau von macOS. Klappt die Suche dort, liegt es an der Indizierung in DSM:

- Ist der Zielordner in **Universal Search** in den Dokumentindex aufgenommen?
- Hilft es, den Index neu zu erstellen?
- Bei Zahlen: Prüfe in Universal Search, ob numerische Zeichen beim Indizieren übersprungen werden.

## Meldungen, die du ignorieren kannst

- **„Container synOCR in Container Manager wurde unerwartet beendet.“** Das ist ein Fehler des Container Managers ab Version 24. Solange deine Dokumente verarbeitet werden, ist alles in Ordnung.
- **`WARNING: Error loading config file: .dockercfg: $HOME is not defined`** Diese Meldung stammt von Docker und hat keine Auswirkungen.

## Hilfe bekommen

Fragen beantwortet die Community im [Supportforum](https://www.synology-forum.de/threads/synocr-gui-fuer-ocrmypdf.99647/). Nenne dabei deine synOCR- und DSM-Version und den passenden Ausschnitt aus dem Protokoll.

Auf der Seite **Hilfe** in synOCR kannst du **Supportdaten herunterladen**. Das Archiv enthält Protokolle und deine Konfiguration. Stelle es nicht öffentlich ins Forum und lade es nur hoch, wenn du darum gebeten wirst.
