# RegEx-Grundlagen

synOCR sucht mit `grep -P`, also mit regulären Ausdrücken in Perl-Syntax. Für den Einstieg eignet sich der [RegEx-Assistent](/rules/regex-assistant). Diese Seite erklärt, was du für eigene Muster wissen musst.

*Diese Seite beruht auf der Anleitung von Struppix im synOCR-Wiki.*

## Die wichtigsten Zeichen

| Zeichen | Bedeutung |
| --- | --- |
| `.` | ein beliebiges Zeichen |
| `\d` `\D` | eine Ziffer, keine Ziffer |
| `\s` `\S` | Leerraum, kein Leerraum |
| `\w` | Buchstabe, Ziffer oder Unterstrich |
| `\b` | Wortgrenze |
| `^` `$` | Zeilenanfang, Zeilenende |
| `[abc]` | eines der Zeichen in der Klammer |
| `a\|b` | a oder b |
| `*` `+` `?` | beliebig oft, mindestens einmal, höchstens einmal |
| `{2}` `{0,5}` | genau zweimal, keinmal bis fünfmal |
| `(…)` `(?:…)` | Gruppe mit und ohne Nummer |
| `\K` | alles davor gehört nicht zum Ergebnis |

Soll ein Sonderzeichen wörtlich gesucht werden, setze einen Backslash davor, zum Beispiel `\.` für einen Punkt.

## Muster testen

Im [RegEx-Assistenten](/rules/regex-assistant) siehst du die Treffer direkt an deinem Dokument.

Auf der Kommandozeile geht es ebenso. Stelle das LOGlevel auf `2 debug`. synOCR legt dann im Log-Ordner eine Textdatei mit dem erkannten Text ab, die du durchsuchen kannst:

```bash
grep -oPi "Rechnungsnummer\s*\K\d+" "synOCR_searchfile_Beispiel.txt"
```

| Option | Bedeutung |
| --- | --- |
| `-o` | nur den Treffer ausgeben |
| `-P` | Perl-Syntax |
| `-i` | Groß- und Kleinschreibung ignorieren |
| `-z` | über Zeilen hinweg suchen |

Seiten wie [regex101.com](https://regex101.com/) und [regexr.com](https://regexr.com/) helfen beim Verstehen. Wähle bei regex101 die Variante PCRE2. Die Ergebnisse können trotzdem leicht abweichen. Kopiere dort keine vertraulichen Dokumente hinein.

## Groß- und Kleinschreibung

Bei Suchbegriffen regelt das die Option `casesensitive`. Bei `tagname_RegEx` und `dirname_RegEx` gibt es diese Option nicht. Setze stattdessen `(?i)` an den Anfang des Musters.

## Über mehrere Zeilen suchen

Normalerweise prüft `grep` jede Zeile einzeln. Mit `multilineregex: true` wird das Dokument als ein einziger Text behandelt. Damit findest du zum Beispiel einen Wert, der unter seiner Überschrift steht:

```yaml
rechnungsnummer:
    tagname: §tagname_RegEx
    tagname_RegEx: (?i)Rechnungsnummer:\s*\K\d+
    multilineregex: true
    condition: all
    subrules:
    - searchstring: Rechnungsnummer:\s*\d+
      isRegEx: true
      multilineregex: true
```

Die Angabe gilt für die Regel und für jeden Suchbegriff getrennt. Übernommen wird immer nur der erste Treffer. Zeilenumbrüche darin werden zu Leerzeichen.

`^` und `$` können sich in diesem Modus anders verhalten. Prüfe solche Muster vorher.

## Davor und danach prüfen

| Schreibweise | Bedeutung |
| --- | --- |
| `(?=…)` | danach muss stehen |
| `(?!…)` | danach darf nicht stehen |
| `(?<=…)` | davor muss stehen |
| `(?<!…)` | davor darf nicht stehen |

Der geprüfte Text gehört nicht zum Ergebnis. Mit `(?<=…)` und `(?<!…)` sind keine Angaben wie `*` oder `+` möglich. Verwende dann `\K`:

```text
(?<=Kundennummer )\d+        ein Leerzeichen vor der Nummer
Kundennummer\s*\K\d+         beliebig viele Leerzeichen
```

## Gierig oder genügsam

`*`, `+` und `{…}` nehmen so viele Zeichen wie möglich. Ein `?` dahinter kehrt das um: `.*?` endet, sobald der Rest des Musters passt.

## Geschwindigkeit

Komplexe Muster können die DiskStation bei langen Dokumenten stark belasten. [regex101.com](https://regex101.com/) zeigt an, wie viele Schritte ein Muster braucht.

**Bremst:** verschachtelte Wiederholungen wie `(\d+)*` und Muster, bei denen oft zurückgesprungen werden muss.

**Hilft:** feste Begrenzungen wie `\b` und `^`, genaue Zeichenklassen statt `.` und atomare Gruppen `(?>…)`.

## Weiterlesen

- [RegEx-Beispiele](/reference/regex-examples) mit fertigen Regeln
- [Sprachelemente im Überblick](https://learn.microsoft.com/de-de/dotnet/standard/base-types/regular-expression-language-quick-reference) (Microsoft, für .NET, nicht alles gilt für `grep -P`)
- [Forumsthema zu YAML und RegEx in synOCR](https://www.synology-forum.de/threads/synocr-aufbau-einer-yaml-datei-verwendung-regulaerer-ausdruecke.126045/)
