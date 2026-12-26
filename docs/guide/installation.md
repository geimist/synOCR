# Installation und Update

## Voraussetzungen

- eine DiskStation mit Intel- oder AMD-Prozessor (x86_64) oder 64-Bit-ARM-Prozessor (aarch64)
- **DSM 7** für die aktuelle Version. Für DSM 6 gibt es eine ältere Version, siehe [unten](#dsm-6).
- das Paket **Container Manager** (unter älteren DSM-Versionen **Docker**), installiert und gestartet
- nur bei ARM-Modellen: Python 3.9 oder neuer aus dem Paket-Zentrum

In Docker musst du nichts einrichten. synOCR lädt OCRmyPDF beim ersten Lauf selbst.

Als Quelle eignet sich jeder Scanner, der auf eine Netzwerkfreigabe speichert, ebenso eine Scan-App, die Dateien auf dem NAS ablegt.

## synOCR installieren

1. Installiere und starte den **Container Manager** im Paket-Zentrum.
2. [Lade synOCR](/download) und installiere die Datei über **Manuelle Installation**. Alternativ richtest du die [Paketquelle](/download#paketquelle-einrichten) ein und installierst synOCR von dort.
3. Öffne synOCR und [richte dein erstes Profil ein](/guide/first-profile).

Eine Aufgabe im DSM-Aufgabenplaner ist seit Version 2.1.0 nicht mehr nötig. Die Berechtigungen richtet das Paket selbst ein.

## Update

Lade die neue Version herunter und installiere sie über **Manuelle Installation** über die vorhandene. Mit eingerichteter Paketquelle erscheint das Update im Paket-Zentrum.

Deine Einstellungen bleiben erhalten. Eine [Sicherung der Konfiguration](/help/faq#wie-sichere-ich-meine-konfiguration) vorab schadet trotzdem nicht.

## DSM 6

Für DSM 6 steht Version 1.5.3 bereit. Regeleditor, RegEx-Assistent und die weiteren Neuerungen ab Version 2 sind darin nicht enthalten. Außerdem gibt es zwei Unterschiede bei der Einrichtung:

**Aufgabe im Aufgabenplaner anlegen.** Öffne **Systemsteuerung → Aufgabenplaner → Erstellen → Geplante Aufgabe → Benutzerdefiniertes Skript** und trage ein:

| Registerkarte | Einstellung |
| --- | --- |
| Allgemein | Benutzer `root`, beliebiger Name |
| Zeitplan | gewünschtes Intervall, z. B. stündlich |
| Aufgabeneinstellungen | `/usr/syno/synoman/webman/3rdparty/synOCR/synOCR-start.sh` |

**Ordnerüberwachung nachrüsten.** Dafür brauchst du das Paket [inotify-tools](https://synocommunity.com/package/inotify-tools) von SynoCommunity. In Version 2.2.0 für DSM 7 ist es bereits enthalten.
