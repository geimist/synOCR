# Häufige Fragen

Etwas funktioniert nicht? Dann sieh zuerst in der [Fehlersuche](/help/troubleshooting) nach.

## Muss ich Docker einrichten?

Nein. Der Container Manager muss nur installiert sein und laufen. Das Image für die Texterkennung lädt synOCR selbst.

## Verlassen meine Dokumente das NAS?

Die Texterkennung läuft auf deiner DiskStation. Verschickt wird ein Dokument nur, wenn du das selbst einrichtest, zum Beispiel als Anhang einer [Benachrichtigung](/guide/notifications) oder über ein [eigenes Skript](/reference/postscripts). Was synOCR selbst überträgt, steht im [nächsten Abschnitt](#welche-daten-ubertragt-synocr).

## Welche Daten überträgt synOCR?

Einmal im Monat fragt synOCR bei einem Verarbeitungslauf nach, ob es eine neue Version gibt. Dabei sendet es technische Telemetriedaten (z. B. Version, Gerätemodell und eine zufällige Installations-ID), die die Entwicklung unterstützen. Dokumentinhalte, Dateinamen oder persönliche Daten sind nicht enthalten.

## Welche Dateien verarbeitet synOCR?

PDFs und auf Wunsch JPG-, PNG- und TIFF-Bilder. Dafür aktivierst du im Profil [**Konvertiere Bilder zu PDF**](/guide/ocr#bilder-umwandeln).

## Wie sichere ich meine Konfiguration?

- **Hyper Backup:** Wähle in der Sicherung auch die Anwendung synOCR aus.
- **Von Hand:** Klicke auf der Seite **Konfiguration** auf **Download**. Du erhältst die Datei `synOCR.sqlite`.

Zum Wiederherstellen legst du `synOCR.sqlite` in das Quellverzeichnis des angezeigten Profils und klickst auf **Restore**. synOCR sichert dabei die bisherige Datenbank im selben Ordner.

::: warning Achtung
Beim Wiederherstellen werden alle Profile ersetzt, nicht nur das angezeigte.
:::

## Kann ich eine vorhandene Ordnerstruktur verarbeiten?

synOCR durchsucht keine Unterordner. Für die einmalige Verarbeitung einer bestehenden Struktur gibt es ein [Hilfsskript](https://github.com/geimist/synOCR/blob/master/recursive_inputdir_workflow.sh), das die Ordner beibehält. Teste es zuerst mit einer Kopie.

## Wie entferne ich die Raute vor den Tags?

Leere im Profil das Feld **Tags im Dateinamen kennzeichnen** oder trage ein anderes Zeichen ein.

## Wie bekomme ich weitere OCR-Sprachen?

Mit dem Image `geimist/ocrmypdf-polyglot`, siehe [Weitere Sprachen](/guide/ocr#weitere-sprachen).

## Wie setze ich die Zähler zurück?

Das geht nur über die Kommandozeile. Lade vorher eine Sicherung der Konfiguration herunter und ersetze `<PROFILNAME>`:

```bash
sqlite3 "/usr/syno/synoman/webman/3rdparty/synOCR/etc/synOCR.sqlite" "
UPDATE system SET value_1='0' WHERE key='global_pagecount';
UPDATE system SET value_1='0' WHERE key='global_ocrcount';
UPDATE system SET value_1='$(date +%Y-%m-%d)' WHERE key='count_start_date';
UPDATE config SET pagecount='0' WHERE profile='<PROFILNAME>';
UPDATE config SET ocrcount='0' WHERE profile='<PROFILNAME>';"
```

## Wer steckt hinter synOCR?

synOCR wird von geimist in der Freizeit entwickelt. Grundlage ist [OCRmyPDF](https://github.com/ocrmypdf/OCRmyPDF). Besonderer Dank geht an Tommes (Oberfläche), Gthorsten (Python-Skripte) und Struppix (Anleitungen und YAML). Wenn du das Projekt unterstützen möchtest, freut sich geimist über eine [Spende](https://www.paypal.me/geimist).

## Berichte über synOCR

- [stadt-bremerhaven.de: OCR von PDF-Dokumenten auf dem Synology-NAS](https://stadt-bremerhaven.de/ocr-von-pdf-dokumenten-auf-dem-synology-nas/)
- [stadt-bremerhaven.de: OCR unter Synology DSM 7](https://stadt-bremerhaven.de/ocr-durchfuehrung-von-pdf-dokumenten-unter-synology-dsm-7/)
- [tchgdns.de: Automatisches OCR für PDF-Dokumente](https://tchgdns.de/synology-diskstation-automatisches-ocr-fuer-pdf-dokumente/)
