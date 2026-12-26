# Regeleditor

Regeln suchen im erkannten Text nach Begriffen und vergeben passende Tags und Ordner. Den Regeleditor gibt es seit Version 2.0. Du brauchst dafür weder YAML noch RegEx.

## Einen Regelsatz anlegen

Ein Regelsatz ist eine Sammlung von Regeln, die du einem oder mehreren Profilen zuordnest.

1. Öffne **Regeleditor** und klicke auf **Neuer Regelsatz**.
2. Vergib einen Namen und klicke auf **Regel hinzufügen**.
3. Trage Tag, Zielordner und mindestens einen Suchbegriff ein und speichere.
4. Wähle in der **Konfiguration** des Profils unter **Regelsatz** deinen neuen Regelsatz aus.
5. Stelle dort **verwende Regel-definierte Ordner** ein, damit die Zielordner aus den Regeln gelten.

![Übersicht der Regelsätze](/img/rule-sets.png)

::: tip Tipp
Der letzte Schritt wird leicht vergessen. Ohne ihn vergibt synOCR zwar die Tags, ignoriert aber die Ordner aus den Regeln.
:::

## Beispiel

Briefe der Allianz und der HUK sollen den Tag Versicherung bekommen und nach Jahren sortiert abgelegt werden:

| Feld | Wert |
| --- | --- |
| Tag | `Versicherung` |
| Zielordner | `Versicherungen/§yocr4` |
| Bedingung | mindestens ein Suchbegriff |
| Suchbegriffe | `Allianz`, `HUK` |

Ein Pfad, der mit `/volume` beginnt, gilt als vollständiger Pfad. Alles andere ist ein Unterordner des Zielverzeichnisses. Fehlende Ordner legt synOCR an.

## Suchbegriffe

Jede Regel hat einen oder mehrere Suchbegriffe. Du bestimmst, ob **einer**, **alle** oder **keiner** davon zutreffen muss.

| Option | Bedeutung |
| --- | --- |
| **Suchtyp** | `enthält` findet den Begriff auch innerhalb von Wörtern, `ist` nur als ganzes Wort. Dazu kommen Wortanfang und Wortende sowie jeweils die Verneinung. |
| **Quelle** | Text des Dokuments oder Name der Quelldatei |
| **Groß-/Kleinschreibung beachten** | standardmäßig aus |
| **als RegEx** | der Begriff ist ein Suchmuster, siehe [RegEx-Assistent](/rules/regex-assistant) |

Standardmäßig wird nur die erste Seite durchsucht. Das änderst du im Profil unter **Suchbereich für Tags**. Je größer der Bereich, desto eher treffen Regeln ungewollt zu.

## Reihenfolge

Treffen mehrere Regeln zu, werden sie nach Priorität abgearbeitet, die kleinste Zahl zuerst. Jede Regel stellt ihren Tag vor die bisherigen. **Eine höhere Priorität steht im Dateinamen deshalb weiter vorne.**

Im Editor sortierst du die Regeln per Drag & Drop. Die Prioritäten werden dabei automatisch vergeben.

## Regeln verknüpfen

In den erweiterten Einstellungen kann eine Regel auf andere verweisen:

- **erfordert**: Die Regel gilt nur, wenn alle ausgewählten Regeln ebenfalls zutreffen.
- **schließt aus**: Die Regel entfällt, sobald eine der ausgewählten Regeln zutrifft.

Was nach einem Treffer passiert, stellst du ebenfalls dort ein:

| Einstellung | Wirkung |
| --- | --- |
| **Tags/Ordner anhängen** | Standard: Tags und Ordner kommen zu den bisherigen hinzu |
| **Tags/Ordner ersetzen** | verwirft, was frühere Regeln gesetzt haben, sofern diese Regel selbst einen Tag oder Ordner setzt |
| **ersetzen und stoppen** | ersetzt und beendet die Abarbeitung |
| **keine weiteren Aktionen** | beendet die Abarbeitung nach dieser Regel |

Benachrichtigungen und Skripte früherer Regeln bleiben auch beim Ersetzen erhalten.

## Bestehende YAML-Datei übernehmen

Lege einen neuen, leeren Regelsatz an und klicke auf **YAML importieren**. Der Import ist möglich, sobald synOCR nach der Installation einmal gelaufen ist.

Du kannst YAML-Dateien auch weiterhin direkt verwenden, siehe [YAML-Referenz](/reference/yaml). Ist im Profil ein Regelsatz ausgewählt, hat er Vorrang.
