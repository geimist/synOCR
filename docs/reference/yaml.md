# YAML-Referenz

Für neue Regeln empfiehlt sich der [Regeleditor](/rules/). YAML-Dateien funktionieren weiterhin und sind praktisch, wenn du Regeln in einem Texteditor pflegen oder versionieren möchtest.

*Diese Seite beruht auf der Anleitung von Struppix und geimist im synOCR-Wiki.*

## Einfache Tag-Liste

Für wenige Begriffe reicht eine Liste im Profil, getrennt durch Semikolon:

```text
Rechnung;HUK24=Versicherung;§Allianz=Versicherung
```

- `HUK24=Versicherung` sucht nach HUK24, vergibt diesen Tag und verwendet den Ordner `Versicherung`.
- `§Allianz` findet den Begriff nur als eigenständiges Wort.
- Verwende keine Zeilenumbrüche.

Die Liste kann auch in einer Textdatei stehen. Trage dann deren vollständigen Pfad ein.

::: info Hinweis
Neue Profile arbeiten mit Regelsätzen. Das Feld für Tag-Liste oder YAML-Datei wird nur angezeigt, wenn dort schon etwas eingetragen ist.
:::

## Aufbau einer YAML-Datei

```yaml
# synOCR_YAMLRULEFILE

versicherung:
    tagname: Versicherung
    targetfolder: Versicherungen/§yocr4
    condition: any
    subrules:
    - searchstring: Allianz
    - searchstring: HUK24
```

- Die Zeile `# synOCR_YAMLRULEFILE` muss in der Datei stehen, sonst wird sie nicht als YAML erkannt.
- Rücke mit Leerzeichen ein, nicht mit Tabulatoren.
- Nach jedem Doppelpunkt folgt ein Leerzeichen.
- Verwende Unix-Zeilenumbrüche. Der Texteditor von DSM macht das richtig.
- Regelnamen sind eindeutig, bestehen aus Buchstaben, Ziffern und Unterstrichen und beginnen nicht mit einer Ziffer.

Die Regeln können direkt auf oberster Ebene stehen oder unter dem Schlüssel `rules:`.

## Felder einer Regel

| Feld | Bedeutung |
| --- | --- |
| `tagname` | Tag für Dateinamen und PDF-Metadaten |
| `targetfolder` | Zielordner. Beginnt er mit `/volume`, gilt er als vollständiger Pfad, sonst als Unterordner des Zielverzeichnisses. Die [Bausteine](/guide/naming#alle-bausteine) sind erlaubt, außer `§tit`. |
| `condition` | `any` (mindestens ein Suchbegriff), `all` (alle) oder `none` (keiner) |
| `subrules` | Liste der Suchbegriffe, siehe [unten](#felder-eines-suchbegriffs) |
| `priority` | Reihenfolge, Standard `100`. Kleinere Zahlen kommen zuerst, höhere stehen im Dateinamen weiter vorne. Bei gleicher Priorität stehen die Tags in alphabetischer Reihenfolge der Regelnamen. |
| `requires` | Name oder Liste von Regeln, die alle zutreffen müssen |
| `excludes` | Name oder Liste von Regeln, von denen keine zutreffen darf |
| `on_match` | Verhalten nach einem Treffer, siehe [unten](#regeln-verknupfen) |
| `tagname_RegEx` | Suchmuster, dessen erster Treffer in den Tag übernommen wird |
| `multilineregex` | `true`: `tagname_RegEx` sucht über Zeilen hinweg |
| `dirname_RegEx` | Suchmuster, dessen erster Treffer als `§dirname_RegEx` im Zielordner verfügbar ist |
| `dirname_multilineregex` | `true`: `dirname_RegEx` sucht über Zeilen hinweg |
| `postscript` | Befehl nach der Verarbeitung, siehe [Eigene Skripte](/reference/postscripts) |
| `apprise_call` | zusätzliche [Apprise](/guide/notifications)-URL |
| `apprise_attachment` | `true` oder `false`: PDF an die Benachrichtigung anhängen |
| `notify_lang` | Sprache der Benachrichtigung: `chs` `cht` `csy` `dan` `enu` `fre` `ger` `hun` `ita` `jpn` `krn` `nld` `nor` `plk` `ptb` `ptg` `rus` `spn` `sve` `tha` `trk` |

Eine Regel ohne `tagname`, `targetfolder` und `postscript` dient nur als Bedingung für `requires` und `excludes`.

## Felder eines Suchbegriffs

Jeder Eintrag beginnt mit `- searchstring:`. Alle anderen Felder sind optional.

| Feld | Werte | Standard |
| --- | --- | --- |
| `searchstring` | Text oder RegEx, nicht leer | |
| `searchtyp` | siehe nächste Tabelle | `contains` |
| `isRegEx` | `true`, `false` | `false` |
| `source` | `content` (Text), `filename` (Dateiname) | `content` |
| `casesensitive` | `true`, `false` | `false` |
| `multilineregex` | `true`, `false` | `false` |

| `searchtyp` | Verneinung | Bedeutung |
| --- | --- | --- |
| `contains` | `does not contain` | kommt irgendwo vor, auch innerhalb eines Wortes |
| `is` | `is not` | kommt als eigenständiges Wort vor |
| `starts with` | `does not starts with` | steht am Anfang eines Wortes |
| `ends with` | `does not ends with` | steht am Ende eines Wortes |

## Fundstellen übernehmen

```yaml
rechnung:
    tagname: Rechnung_§tagname_RegEx
    tagname_RegEx: (?i)RE-\d{5}
    targetfolder: Rechnungen/§dirname_RegEx
    dirname_RegEx: (?<=Kundennummer )\d+
    condition: all
    subrules:
    - searchstring: RE-\d{5}
      isRegEx: true
```

- Enthält `tagname` den Platzhalter `§tagname_RegEx`, wird dort der Treffer eingesetzt. Ohne Platzhalter ersetzt der Treffer den ganzen Tag.
- Ohne Treffer bleibt der Platzhalter im Tag leer. Im Ordner wird `-` eingesetzt.
- `tagname_RegEx` und `dirname_RegEx` beachten Groß- und Kleinschreibung. Mit `(?i)` am Anfang schaltest du das ab.
- Die Zeichen `/`, `\`, `:` und `?` werden durch `_` ersetzt.
- Durchsucht wird die Quelle (`source`) des Suchbegriffs, der zuletzt geprüft wurde.

## Regeln verknüpfen

```yaml
auto:
    condition: any
    subrules:
    - searchstring: Kennzeichen
    - searchstring: Fahrzeugschein

kfz_versicherung:
    tagname: Kfz-Versicherung
    targetfolder: Auto/Versicherung
    requires: auto
    excludes: [werbung]
    priority: 200
    on_match:
        action: break
        result: replace
    condition: any
    subrules:
    - searchstring: Versicherung

werbung:
    tagname: Werbung
    condition: any
    subrules:
    - searchstring: unverbindliches Angebot
```

Zuerst prüft synOCR die Suchbegriffe aller Regeln, danach die Verknüpfungen. Die Reihenfolge in der Datei spielt dafür keine Rolle.

| `on_match` | Wert | Wirkung |
| --- | --- | --- |
| `action` | `continue` | Standard: weitere Regeln anwenden |
| | `break` | keine weiteren Regeln anwenden |
| `result` | `merge` | Standard: Tag und Ordner ergänzen |
| | `replace` | bisherige Tags und Ordner ersetzen, jeweils nur, wenn diese Regel selbst einen setzt |
| | `exclusive` | ersetzen und abbrechen |

## YAML-Editor

Struppix stellt einen Excel-basierten [YAML-Editor](https://struppix.com/54862326454/96441310/index.html) bereit. Er nummeriert Regeln, bietet Filter und vermeidet Formatierungsfehler.
