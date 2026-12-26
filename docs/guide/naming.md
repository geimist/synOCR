# Umbenennen und ablegen

## Dateinamen zusammensetzen

Unter **OCR Rename-Syntax** baust du den Dateinamen aus Bausteinen und eigenem Text zusammen. Klicke einen Baustein an, um ihn einzufügen.

<DemoVideo name="rename-chips" label="Dateinamen aus Bausteinen zusammensetzen" />

Voreingestellt ist `§yocr4-§mocr-§docr_§tag_§tit`. Aus `Scan_0042.pdf` mit dem Tag Rechnung wird damit zum Beispiel:

```text
2026-03-14_#Rechnung_Scan_0042.pdf
```

Das Zeichen vor den Tags bestimmst du im Feld **Tags im Dateinamen kennzeichnen**. Lässt du es leer, entfällt es.

### Alle Bausteine

In Regeln und YAML-Dateien verwendest du die Kurzform mit `§`, auch in Zielpfaden. Einzige Ausnahme ist dort `§tit`.

| Baustein | Kurzform |
| --- | --- |
| Datum aus dem Dokument: Tag, Monat, Jahr | `§docr` `§mocr` `§yocr2` `§yocr4` |
| Heutiges Datum: Tag, Monat, Jahr | `§dnow` `§mnow` `§ynow2` `§ynow4` |
| Aktuelle Uhrzeit: Stunde, Minute, Sekunde | `§hhnow` `§mmnow` `§ssnow` |
| Datum der Quelldatei: Tag, Monat, Jahr | `§dsource` `§msource` `§ysource2` `§ysource4` |
| Uhrzeit der Quelldatei: Stunde, Minute, Sekunde | `§hhsource` `§mmsource` `§sssource` |
| Gefundene Tags | `§tag` |
| Ursprünglicher Dateiname | `§tit` |
| Seitenzahl des Dokuments | `§pagecount` |
| Seitenzähler: gesamt, Profil | `§pagecounttotal` `§pagecountprofile` |
| Dateizähler: gesamt, Profil | `§filecounttotal` `§filecountprofile` |

Die `2` steht für zweistellige, die `4` für vierstellige Jahreszahlen.

## Datum im Dokument finden

synOCR sucht im erkannten Text nach einem Datum. Wird keines gefunden, verwendet es das Datum der Quelldatei.

| Einstellung | Wofür |
| --- | --- |
| **Methode der Datumsuche** | `Python` erkennt auch ausgeschriebene Monate und internationale Formate. `RegEx` ist schneller, findet aber nur Zahlenformate. |
| **Datum Suchergebnis Reihenfolge** | erster Treffer im Dokument oder das jüngste Datum in der Vergangenheit |
| **Suchbereich in Vergangenheit / Zukunft** | Grenzen als Jahreszahl (`2015`) oder als Anzahl von Jahren (`10`). Leer oder `0` bedeutet unbegrenzt. |
| **Daten ignorieren** | Daten, die nie gemeint sind, etwa dein Geburtsdatum. Format `YYYY-MM-DD`, mehrere durch Leerzeichen getrennt. |
| **Dateidatum korrigieren** | setzt das Dateidatum auf das gefundene Datum, die aktuelle Zeit oder das Datum der Quelldatei |

Bei mehrdeutigen Angaben wie `02.07.2026` und `07/02/2026` hilft die im Profil eingestellte OCR-Sprache bei der Zuordnung.

## Ablageordner

Unter **Tag-Unterverzeichnisse nutzen** wählst du, wie die Dateien sortiert werden:

- **im Zielordner behalten**: keine Unterordner
- **verwende Regel-definierte Ordner**: die Ordner aus deinen [Regeln](/rules/)
- **verwende Tag basierte Ordner**: ein Ordner je Tag
- **verwende Jahresordner** oder **Jahrordner & Monatssubordner**

Passt ein Dokument in mehrere Ordner, legt synOCR Hardlinks an. Die Datei ist dann in jedem Ordner zu finden, belegt den Speicherplatz aber nur einmal. Das geht nur innerhalb eines Volumes.
