# OCR und Scan-Aufbereitung

Alle Einstellungen auf dieser Seite findest du in der Konfiguration im Bereich **OCR Optionen und Umbenennung**.

## OCR-Optionen

Das Feld **OCR Optionen** enthält Parameter für OCRmyPDF. Voreingestellt ist `-srd -l deu+eng`.

| Parameter | Wirkung |
| --- | --- |
| `-s` | Seiten, die schon Text enthalten, nicht erneut erkennen |
| `-f` | Texterkennung erzwingen |
| `-r` | Seiten automatisch drehen |
| `-d` | schiefe Scans gerade ausrichten |
| `-l deu+eng` | Sprachen, mit `+` verbunden |
| `--keep_hash` | Quelldatei unverändert lassen (Zusatz von synOCR) |

`--keep_hash` schließt alles aus, was die Datei verändern würde, etwa das Entfernen von Leerseiten, die Bildanpassung oder das Trennen von Stapeln.

Weitere Parameter erklärt die [Dokumentation von OCRmyPDF](https://ocrmypdf.readthedocs.io/en/latest/cookbook.html).

## Weitere Sprachen

Das Standard-Image `jbarlow83/ocrmypdf` enthält Chinesisch (vereinfacht), Deutsch, Englisch, Französisch, Portugiesisch und Spanisch. Für alle anderen Sprachen wähle unter **zuverwendendes Dockerimage** das größere `geimist/ocrmypdf-polyglot` und trage den Sprachcode bei `-l` ein.

## Bilder umwandeln

Mit **Konvertiere Bilder zu PDF** verarbeitet synOCR auch JPG-, PNG- und TIFF-Dateien. Die Originalbilder wandern danach in das Backup-Verzeichnis.

## Leerseiten entfernen

Die Option **Leerseiten entfernen** hilft bei beidseitigen Scans. Standardmäßig bleibt jede Seite erhalten, auf der mindestens ein Zeichen erkannt wurde. Scheint Text von der Rückseite durch, schalte **Text ignorieren** ein. Dann zählt nur das Bild.

Über die Experteneinstellungen passt du die Empfindlichkeit an und schließt Ränder aus, zum Beispiel wegen Lochung oder Heftklammern.

## Kontrast, Schärfe und Schwarzweiß

Unter **Farbanpassungen** verbesserst du blasse oder unscharfe Scans. Die Umwandlung in Schwarzweiß ergibt sehr kleine Dateien und eignet sich für reine Textdokumente. Der Schwellwert bestimmt, ab welcher Helligkeit ein Bildpunkt weiß wird.

::: warning Achtung
Farbanpassungen brauchen viel Rechenleistung und verlängern die Verarbeitung deutlich.
:::

## Stapel trennen

So scannst du mehrere Dokumente auf einmal:

1. Drucke das [Trennblatt](https://github.com/geimist/synOCR/raw/master/SYNOCR_SEPARATOR_SHEET.pdf) aus.
2. Lege es zwischen die Dokumente und scanne den ganzen Stapel.
3. synOCR teilt die Datei an jedem Trennblatt.

Erkannt wird das Blatt am Text im Feld **Suchmuster Dokumententrenner**, voreingestellt ist `SYNOCR-SEPARATOR-SHEET`. Du kannst auch jeden anderen Text verwenden, der nur auf Trennseiten vorkommt, oder nach jeder Seite trennen lassen. Unter **Handhabung des Trennblattes** legst du fest, ob das Blatt verworfen oder dem vorherigen oder nächsten Dokument zugeordnet wird.

## Nur bestimmte Dateien verarbeiten

Das Feld **Suchmuster Quelldateiname** beschränkt ein Profil auf Dateien mit einem bestimmten Präfix oder Suffix. Bleibt es leer, werden alle Dateien verarbeitet. Die Infohilfe neben dem Feld erklärt, wie du die Suche umkehrst.
