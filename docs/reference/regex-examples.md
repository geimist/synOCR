# RegEx-Beispiele

Diese Regeln stammen aus der Praxis. Du kannst sie in eine [YAML-Datei](/reference/yaml) kopieren oder die Muster im [Regeleditor](/rules/) verwenden. Teste sie zuerst mit eigenen Dokumenten.

*Zusammengestellt von Struppix für das synOCR-Wiki.*

::: tip Reihenfolge der Tags
Ohne `priority` bestimmen die Regelnamen die Reihenfolge im Dateinamen. Die Beispiele sind deshalb in Blöcken nummeriert: Hauptkategorien zuerst, danach Dokumentarten und Nummern. Das ergibt Namen wie `Finanzamt_Steuerbescheid_2009`.
:::

## Dokumentart

Findet Wörter, die „Konto“ enthalten, und übernimmt sie vollständig, zum Beispiel `Kontoauszug` oder `Tagesgeldkonto`:

```yaml
rule_700:
    tagname: §tagname_RegEx
    tagname_RegEx: (?i)\S*(Konto)\S*
    condition: all
    subrules:
    - searchstring: \S*(Konto)\S*
      searchtyp: contains
      isRegEx: true
      source: content
      casesensitive: false
```


Dasselbe mit mehreren Begriffen, zum Beispiel für `Gebührenbescheid`:

```yaml
rule_710:
    tagname: §tagname_RegEx
    tagname_RegEx: (?i)\S*(Konto|Bescheid|Gebühr|usw)\S*
    condition: all
    subrules:
    - searchstring: \S*(Konto|Bescheid|Gebühr|usw)\S*
      searchtyp: contains
      isRegEx: true
      source: content
      casesensitive: false
```


Allgemeine Muster finden auch unbekannte Wörter, überschneiden sich aber leichter mit anderen Regeln.

## Monat und Jahr

Sucht einen Monatsnamen, der in derselben Zeile nach Rechnung, Auszug oder Übersicht steht:

```yaml
rule_800:
    tagname: §tagname_RegEx
    tagname_RegEx: (?i)(?<=Rechnung|Auszug|bersicht).+\K(?:Januar|Februar|März|April|Mai|Juni|Juli|August|September|Oktober|November|Dezember)
    condition: all
    subrules:
    - searchstring: (?<=Rechnung|Auszug|bersicht).+\K(?:Januar|Februar|März|April|Mai|Juni|Juli|August|September|Oktober|November|Dezember)
      searchtyp: contains
      isRegEx: true
      source: content
      casesensitive: false
```


Ebenso für eine Jahreszahl:

```yaml
rule_801:
    tagname: §tagname_RegEx
    tagname_RegEx: (?i)(?<=Rechnung|Auszug|bersicht|Bescheid).+\K((?:19|20)\d{2})
    condition: all
    subrules:
    - searchstring: (?<=Rechnung|Auszug|ersicht|Bescheid).+\K((?:19|20)\d{2})
      searchtyp: contains
      isRegEx: true
      source: content
      casesensitive: false
```


„Übersicht“ ist als `bersicht` angegeben, damit das Muster auch bei falsch erkanntem Ü passt.

## Rechnungsnummer

```yaml
rule_802:
    tagname: Rechnungsnummer_§tagname_RegEx
    tagname_RegEx: (?i)(?|(Rechnung\D*([N|n]um\S+|Nr[\.\-\:\;\/\|\ ]*)|(RE[\.\-\:\;\/\|\ ]*NR)\S*)\s+?\K(\S*[\.\-\:\;\/\|\ ]*\d)+)+\b
    multilineregex: true
    condition: all
    subrules:
    - searchstring: (?|(Rechnung\D*([N|n]um\S+|Nr[\.\-\:\;\/\|\ ]*)|(RE[\.\-\:\;\/\|\ ]*NR)\S*)\s+?\K(\S*[\.\-\:\;\/\|\ ]*\d)+)+\b
      searchtyp: contains
      isRegEx: true
      multilineregex: true
      source: content
      casesensitive: false
```


Ergebnis: zum Beispiel `Rechnungsnummer_D65465 564654`.

Das Muster ist so aufwendig, damit Wörter wie Rechnungsdatum oder Rechnungszeitraum nicht treffen.

| Teil | Bedeutung |
| --- | --- |
| `(?i)` | Groß- und Kleinschreibung ignorieren |
| `Rechnung\D*` | „Rechnung“, danach beliebige Zeichen außer Ziffern |
| `[N\|n]um\S+` | „Nummer“, „nummer“ und ähnliche Schreibweisen |
| `Nr[…]*` | „Nr“ mit Satzzeichen oder Leerzeichen |
| `\s+?\K` | Leerraum, ab hier beginnt das Ergebnis |
| `(\S*[…]*\d)+` | die Nummer, auch mit Trennzeichen |
| `\b` | Wortgrenze am Ende |

## Kundennummer, Kontonummer, Versicherungsnummer

Diese Regeln funktionieren nach demselben Prinzip:

```yaml
rule_803:
    tagname: Kundennummer_§tagname_RegEx
    tagname_RegEx: (?i)(?|(Kunden(\D*[N|n]um\S+|[\.\-\:\;\s]*Nr))\S*)\s+?\K(\S*\s*?(\d+\S*))+\b
    condition: all
    subrules:
    - searchstring: (?|(Kunden(\D*[N|n]um\S+|[\.\-\:\;\s]*Nr))\S*)\s+?\K(\S*\s*?(\d+\S*))+\b
      searchtyp: contains
      isRegEx: true
      source: content
      casesensitive: false
```


```yaml
rule_804:
    tagname: Kontonummer_§tagname_RegEx
    tagname_RegEx: (?i)(?|(Konto(\D*[N|n]um\S+|[\.\-\:\;\s]*Nr))\S*)\s+?\K(\S*\s*?(\d+\S*))+\b
    condition: all
    subrules:
    - searchstring: (?|(Konto(\D*[N|n]um\S+|[\.\-\:\;\s]*Nr))\S*)\s+?\K(\S*\s*?(\d+\S*))+\b
      searchtyp: contains
      isRegEx: true
      source: content
      casesensitive: false
```


::: warning Achtung
Diese Regel findet auch die Kontonummer in der Fußzeile. Schließe solche Treffer mit einem weiteren Suchbegriff und `searchtyp: is not` aus.
:::

```yaml
rule_805:
    tagname: Versicherungsnummer_§tagname_RegEx
    tagname_RegEx: (?i)(?|(Versicherung(\D*[N|n]um\S+|[\.\-\:\;\s]*Nr))\S*)\s+?\K(\S*\s*?(\d+\S*))+\b
    condition: all
    subrules:
    - searchstring: (?|(Versicherung(\D*[N|n]um\S+|[\.\-\:\;\s]*Nr))\S*)\s+?\K(\S*\s*?(\d+\S*))+\b
      searchtyp: contains
      isRegEx: true
      source: content
      casesensitive: false
```


## Nummer eines Kontoauszugs

Sucht eine zweistellige Auszugsnummer, Ergebnis zum Beispiel `Kontoauszug_12`:

```yaml
rule_806:
    tagname: Kontoauszug_§tagname_RegEx
    tagname_RegEx: (?i)(?|(.*?((Auszug\S{0,2})|(Finanzreport\S{0,2}))\s*(([N|n]um\S*|Nr[\.\-\:\;\/\|\s]{0,3})|(RE[\.\-\:\;\/\|\s]NR)\S*)*)\s+?)\K(?:\d{2})\b(?=\s)
    condition: all
    subrules:
    - searchstring: (?|(.*?((Auszug\S{0,2})|(Finanzreport\S{0,2}))\s*(([N|n]um\S*|Nr[\.\-\:\;\/\|\s]{0,3})|(RE[\.\-\:\;\/\|\s]NR)\S*)*)\s+?)\K(?:\d{2})\b(?=\s)
      searchtyp: contains
      isRegEx: true
      source: content
      casesensitive: false
```


Für einstellige Nummern verwende `\d{1}` und als Tag `Kontoauszug_0§tagname_RegEx`.

## Versicherungsnummer eines bestimmten Anbieters

Manchmal ist ein genaues Muster besser als ein allgemeines. Diese Regel gilt nur für Dokumente der HUK24:

```yaml
rule_901:
    tagname: Versicherungsnummer_§tagname_RegEx
    tagname_RegEx: (?i)(\d{3}\s*\/\s*\d{5,7}\s*\S*\s*(U|X|Y|V|W)(\s*\S*\s*\d{2})?)
    condition: all
    subrules:
    - searchstring: (\d{3}\s*\/\s*\d{5,7}\s*\S*\s*(U|X|Y|V|W)(\s*\S*\s*\d{2})?)
      searchtyp: contains
      isRegEx: true
    - searchstring: www.HUK24.de
      searchtyp: contains
      isRegEx: false
      source: content
      casesensitive: false
    - searchstring: HUK24
      searchtyp: contains
      isRegEx: false
      source: content
      casesensitive: false
```


## Mehrere Dokumentarten eines Absenders

Eine Regel statt neun. Übernommen wird der Begriff, der im Dokument zuerst vorkommt:

```yaml
rule_330:
    tagname: Cortal_Consorsbank_§tagname_RegEx
    targetfolder: /volume1/Cortal_Consors
    tagname_RegEx: (?i)(Tagesgeldkonto|Verrechnungskonto|Jahressteuerbescheinigung|Information|Monatsreport|Wertpapierdepotauszug|Jahresdepotauszug|Quartalsdepotauszug|Gesamtkostenübersicht)
    condition: all
    subrules:
    - searchstring: (Tagesgeldkonto|Verrechnungskonto|Jahressteuerbescheinigung|Information|Monatsreport|Wertpapierdepotauszug|Jahresdepotauszug|Quartalsdepotauszug|Gesamtkostenübersicht)
      searchtyp: contains
      isRegEx: true
      multilineregex: false
    - searchstring: Consors
      searchtyp: contains
      isRegEx: false
      source: content
      casesensitive: false
```


## Absender anhand der Adresse

Diese Regel sucht nach einer deutschen Adresse und übernimmt den Namen darüber oder davor. Der eigene Name lässt sich ausschließen.

::: warning Einschränkungen
- Name, Straße, Postleitzahl und Ort müssen in einer Zeile stehen. Als mehrzeilige Suche funktioniert die Regel nicht mehr zuverlässig.
- Das Muster ist sehr aufwendig und kann die Verarbeitung verlangsamen.
:::

::: details Regel anzeigen

```yaml
rule_951:
    tagname: §tagname_RegEx
    tagname_RegEx: (?i)(?=^([^1]*(1([^2]|$)|12([^3]|$)|123([^4]|$)|1234([^5]|$)|12345([^6]|$)(123456([^L])|$))?)*$)^(?>(^([a-z0-9\-\p{L}]+?[\.\,\-\:\;\•\|\&\/*\!\(\)\ ]{0,3}[a-z0-9\-\p{L}]+?[\.\,\-\:\;\•\|\&\/*\!\(\)\ ]{0,3}[a-z0-9\-\p{L}]*[\.\,\-\:\;\•\|\&\/*\!\(\)\ ]{0,3}[a-z0-9\-\p{L}]+)))\b\N*?\b(?=\W{1,}[a-z\p{L}]*[\.\,\-\:\;\•\|\&\/*\!\(\)\ ]{0,2}[a-z0-9\p{L}]*[\.\,\-\:\;\•\|\&\/*\!\(\)\ ]{0,2}[a-z\p{L}]+[\.\,\-\:\;\•\|\&\/*\!\(\)\ ]{1,3}\d{0,4}[\.\,\-\:\;\•\|\&\/*\!\(\)\ ]{0,3}[\.\,\-\:\;\•\|\&\/*\!\(\)\ ]{0,3}\d{0,4}[a-z\p{L}]{0,2}\b\R*\b[\.\,\-\:\;\•\|\&\/*\!\(\)\ ]{0,3}[a-z\p{L}]{0,2}[\.\,\-\:\;\•\|\&\/*\!\(\)\ ]{0,3}\d{5}[\.\,\-\:\;\•\|\&\/*\!\ ]{0,3}[\.\,\-\:\;\•\|\&\/*\!\(\)\ ]{0,3}[a-z\p{L}]*[\.\,\-\:\;\•\|\&\/*\!\(\)\ ]{0,3}[a-z\p{L}]+)\b
    condition: all
    subrules:
    - searchstring: (?=^([^1]*(1([^2]|$)|12([^3]|$)|123([^4]|$)|1234([^5]|$)|12345([^6]|$)(123456([^L])|$))?)*$)^(?>(^([a-z0-9\-\p{L}]+?[\.\,\-\:\;\•\|\&\/*\!\(\)\ ]{0,3}[a-z0-9\-\p{L}]+?[\.\,\-\:\;\•\|\&\/*\!\(\)\ ]{0,3}[a-z0-9\-\p{L}]*[\.\,\-\:\;\•\|\&\/*\!\(\)\ ]{0,3}[a-z0-9\-\p{L}]+)))\b\N*?\b(?=\W{1,}[a-z\p{L}]*[\.\,\-\:\;\•\|\&\/*\!\(\)\ ]{0,2}[a-z0-9\p{L}]*[\.\,\-\:\;\•\|\&\/*\!\(\)\ ]{0,2}[a-z\p{L}]+[\.\,\-\:\;\•\|\&\/*\!\(\)\ ]{1,3}\d{0,4}[\.\,\-\:\;\•\|\&\/*\!\(\)\ ]{0,3}[\.\,\-\:\;\•\|\&\/*\!\(\)\ ]{0,3}\d{0,4}[a-z\p{L}]{0,2}\b\R*\b[\.\,\-\:\;\•\|\&\/*\!\(\)\ ]{0,3}[a-z\p{L}]{0,2}[\.\,\-\:\;\•\|\&\/*\!\(\)\ ]{0,3}\d{5}[\.\,\-\:\;\•\|\&\/*\!\ ]{0,3}[\.\,\-\:\;\•\|\&\/*\!\(\)\ ]{0,3}[a-z\p{L}]*[\.\,\-\:\;\•\|\&\/*\!\(\)\ ]{0,3}[a-z\p{L}]+)\b
      searchtyp: is
      isRegEx: true
```

:::

Sie erkennt zum Beispiel:

```text
Gerhard Müller • Am Teich 11 • 12345 • Hohen • Eichen
Genial AG Postfach 1460 05872 Bonn
Total Versicherung AG * 14329 Berlin
```

### Eigenen Namen ausschließen

Der Anfang des Musters schließt einen Namen aus. Die Ziffern stehen für die Buchstaben des Nachnamens, `L` für den letzten Buchstaben:

```text
^([^1]*(1([^2]|$)|12([^3]|$)|123([^4]|$)|1234([^5]|$)|12345([^6]|$)(123456([^L])|$))?)*$
```

Ist dein Name länger, füge weitere Blöcke nach dem Schema `|12345([^6]|$)` ein.
