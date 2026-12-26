# Benachrichtigungen

Die Einstellungen findest du in der Konfiguration unter **DSM-Benachrichtigung und sonstige Einstellungen**.

## DSM

**Systembenachrichtigung (Text)** meldet jede fertige Datei in DSM. Unter **Benachrichtigung an User** trägst du ein, wer die Meldung bekommt. Bleibt das Feld leer, geht sie an die Gruppe `administrators`.

Mit **Systembenachrichtigung (Piep)** gibt die DiskStation nach jeder fertigen Datei einen Ton aus.

## Andere Dienste mit Apprise

[Apprise](https://github.com/caronc/apprise) verschickt Nachrichten über viele Dienste, darunter E-Mail und Telegram.

1. Suche in der [Apprise-Übersicht](https://github.com/caronc/apprise/wiki) deinen Dienst und stelle die passende URL zusammen.
2. Trage sie unter **Apprise Benachrichtigungs-URL** ein. Mehrere URLs trennst du mit einem Leerzeichen.
3. Soll die fertige PDF mitgeschickt werden, aktiviere **Zieldatei mitsenden**. Der Dienst muss Anhänge unterstützen.

::: warning Vertrauliche Dokumente
Mit **Zieldatei mitsenden** verlässt das Dokument dein NAS und wird über den gewählten Dienst übertragen.
:::

## Benachrichtigung für einzelne Regeln

Auch eine [Regel](/rules/) kann eine Apprise-URL enthalten. Sie wird zusätzlich zur URL aus dem Profil verwendet. Damit informierst du zum Beispiel nur bei Rechnungen eine weitere Person.

Die Regel muss dafür mindestens einen Tag, einen Zielordner oder ein Skript enthalten. Sonst dient sie nur als Bedingung für andere Regeln und löst keine Benachrichtigung aus.
