# Automatisch verarbeiten

## Ordnerüberwachung

Die Ordnerüberwachung bemerkt neue Dateien im Quellverzeichnis und verarbeitet sie ohne weiteres Zutun. Seit Version 2.2.0 ist alles Nötige im Paket enthalten.

- Sie startet zusammen mit dem Paket.
- Auf der Seite **Übersicht** kannst du sie starten, neu starten und beenden.
- Dateien, die beim Start schon im Ordner liegen, werden mitverarbeitet.
- Hast du ein Quellverzeichnis geändert, starte die Überwachung neu.

Liegt ein Quellverzeichnis in einer verschlüsselten Freigabe, wartet die Überwachung, bis die Freigabe eingehängt ist.

### Wenn der Scanner Seite für Seite schreibt

Manche Scanner speichern die Datei nach jeder Seite erneut. synOCR könnte dann zu früh beginnen. Stelle in der Konfiguration unter **verzögerte Verarbeitung (in Sekunden)** ein, wie alt eine Datei mindestens sein muss. Der Wert gilt für alle Profile, `0` schaltet die Verzögerung aus.

## Zeitplan statt Überwachung

Möchtest du lieber zu festen Zeiten verarbeiten, lege im DSM-Aufgabenplaner ein **Benutzerdefiniertes Skript** mit diesem Befehl an:

```bash
/usr/syno/synoman/webman/3rdparty/synOCR/synOCR-start.sh
```

Beende in diesem Fall die Ordnerüberwachung auf der Übersichtsseite.

## Steuerung über die Kommandozeile

Normalerweise brauchst du das nicht. Hänge an den Befehl oben eines dieser Wörter an:

| Parameter | Wirkung |
| --- | --- |
| `start` | startet die Ordnerüberwachung |
| `stop` | beendet sie |
| `restart` | startet sie neu |

::: tip Tipp
Startest du die Überwachung als `root` über den Aufgabenplaner, lässt sie sich nicht mehr in der Oberfläche steuern.
:::
