# Eigene Skripte

Eine Regel kann nach der Verarbeitung einen Befehl oder ein Skript ausführen, zum Beispiel um die fertige Datei an ein anderes Programm zu übergeben.

Trage den Befehl im Regeleditor in den erweiterten Einstellungen der Regel ein. In einer YAML-Datei verwendest du `postscript`:

```yaml
rechnung:
    tagname: Rechnung
    postscript: /volume1/scripts/rechnung.sh "${output}"
    condition: any
    subrules:
    - searchstring: Rechnungsnummer
```

`${output}` enthält den vollständigen Pfad der fertigen PDF. Setze die Variable immer in Anführungszeichen, da Dateinamen Leerzeichen enthalten können.

## Was du beachten solltest

- Skripte laufen, nachdem die Datei umbenannt und abgelegt wurde.
- Sie laufen als Benutzer `synOCR`. Startest du synOCR über den Aufgabenplaner als `root`, laufen auch die Skripte als `root`.
- Treffen mehrere Regeln zu, werden alle zugehörigen Skripte ausgeführt.
- Dein Skript muss ausführbar sein und Unix-Zeilenumbrüche verwenden.
- Der Befehl steht im Protokoll, ebenso seine Ausgabe. Schreibe deshalb keine Passwörter hinein.

::: danger Vorsicht
Der Befehl wird ungeprüft ausgeführt. Verwende nur Skripte, die du verstehst, und beschränke die Schreibrechte auf Regel- und Skriptdateien.
:::
