# Notifications

These settings are in the last section of the settings page, below the OCR options.

## DSM

**System notification (text)** reports every finished file in DSM. **Notification to user** defines who receives it. If the field is empty, the message goes to the `administrators` group.

With **System notification (beep)**, the DiskStation beeps after every finished file.

## Other services with Apprise

[Apprise](https://github.com/caronc/apprise) sends messages through many services, including email and Telegram.

1. Find your service in the [Apprise overview](https://github.com/caronc/apprise/wiki) and build the matching URL.
2. Enter it under **Apprise notification URL**. Separate several URLs with a space.
3. To include the finished PDF, turn on **Send destination file**. The service must support attachments.

::: warning Confidential documents
With **Send destination file**, the document leaves your NAS and is transferred through the service you chose.
:::

## Notifications for single rules

A [rule](/en/rules/) can contain an Apprise URL too. It is used in addition to the URL from the profile, for example to inform another person about invoices only.

The rule must also set a tag, a target folder or a script. Otherwise it only serves as a condition for other rules and does not send a notification.
