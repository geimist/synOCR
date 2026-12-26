# RegEx-Assistent

Mit regulären Ausdrücken (RegEx) findest du Text, der sich von Dokument zu Dokument ändert, etwa Rechnungsnummern oder Kennzeichen. Der Assistent setzt solche Muster aus Bausteinen zusammen und zeigt sofort, was sie in deinem Dokument finden.

![RegEx-Assistent mit Beispieldokument](/img/regex-assistant.png)

## So gehst du vor

1. Öffne den Assistenten im Regeleditor bei einem Suchbegriff oder beim RegEx-Feld für Tag oder Ordner.
2. Lade ein Beispiel mit **Letztes Dokument** oder **Dokument laden**.
3. Markiere eine Stelle im Text und wähle den passenden Baustein.
4. Prüfe die Treffer und klicke auf **Übernehmen**.

Teste das Muster am besten mit mehreren Dokumenten.

## Bausteine

| Baustein | Findet |
| --- | --- |
| **Fest** | genau diesen Text. Mit **Leerz. flexibel** dürfen die Abstände abweichen. |
| **Variabel** | beliebigen Text, möglichst kurz oder möglichst lang, oder Leerraum |
| **Klasse** | Zeichen einer Art, zum Beispiel vier Ziffern |
| **Alternative** | einen von mehreren Begriffen |
| **Anker** | Wortgrenze, Zeilenanfang oder Zeilenende |
| **Kontext** | nichts Zusätzliches, prüft aber, was davor oder danach steht oder nicht stehen darf |

Im Bild oben sucht der Assistent ein Datum, vor dem „Angebot gültig bis:“ steht. Übernommen wird nur das Datum.

Erklärungen zum fertigen Muster erscheinen, wenn du mit der Maus darauf zeigst. Wer RegEx beherrscht, bearbeitet das Muster über **Experten-RegEx bearbeiten** direkt.

## Fundstellen in Tag oder Ordner übernehmen

Eine Fundstelle kann Teil des Tags oder des Zielordners werden. Trage das Muster in das jeweilige RegEx-Feld ein und füge den Baustein **RegEx-Tag** in den Tag oder **RegEx-Ordner** in den Zielordner ein.

Beispiel: Der Tag `Rechnung_§tagname_RegEx` mit dem Muster `RE-\d{5}` ergibt `Rechnung_RE-20417`.

Mehr dazu findest du in den [RegEx-Grundlagen](/reference/regex) und den [Beispielen](/reference/regex-examples).
