# FAQ

Something does not work? Check [Troubleshooting](/en/help/troubleshooting) first.

## Do I have to set up Docker?

No. Container Manager only has to be installed and running. synOCR downloads the image for text recognition itself.

## Do my documents leave the NAS?

Text recognition runs on your DiskStation. A document is only sent elsewhere if you set that up, for example as an attachment to a [notification](/en/guide/notifications) or through a [custom script](/en/reference/postscripts). The [next section](#what-data-does-synocr-transmit) explains what synOCR itself transmits.

## What data does synOCR transmit?

Once a month, during a processing run, synOCR checks whether a new version is available. It also sends technical telemetry data (such as the version, device model and a random installation ID) that supports development. Document contents, file names or personal details are not included.

## Which files does synOCR process?

PDFs and, if you want, JPG, PNG and TIFF images. Turn on [**Convert pictures to PDF**](/en/guide/ocr#convert-images) in the profile.

## How do I back up my configuration?

- **Hyper Backup:** include the synOCR application in your backup.
- **By hand:** click **Download** on the **Settings** page. You get the file `synOCR.sqlite`.

To restore it, put `synOCR.sqlite` into the source directory of the profile currently shown and click **Restore**. synOCR saves the previous database in the same folder.

::: warning
Restoring replaces all profiles, not only the one shown.
:::

## Can I process an existing folder structure?

synOCR does not search subfolders. For processing an existing structure once, there is a [helper script](https://github.com/geimist/synOCR/blob/master/recursive_inputdir_workflow.sh) that keeps the folders. Try it on a copy first.

## How do I remove the hash sign in front of tags?

Clear the field **Marking tags in the file name** in the profile or enter another character.

## How do I get more OCR languages?

Use the image `geimist/ocrmypdf-polyglot`, see [More languages](/en/guide/ocr#more-languages).

## How do I reset the counters?

This is only possible on the command line. Download a backup of your configuration first and replace `<PROFILE>`:

```bash
sqlite3 "/usr/syno/synoman/webman/3rdparty/synOCR/etc/synOCR.sqlite" "
UPDATE system SET value_1='0' WHERE key='global_pagecount';
UPDATE system SET value_1='0' WHERE key='global_ocrcount';
UPDATE system SET value_1='$(date +%Y-%m-%d)' WHERE key='count_start_date';
UPDATE config SET pagecount='0' WHERE profile='<PROFILE>';
UPDATE config SET ocrcount='0' WHERE profile='<PROFILE>';"
```

## Can I help translate synOCR?

Yes. The interface is machine-translated for most languages, so corrections are welcome. See the [translation instructions](https://github.com/geimist/synOCR/blob/master/translation_instruction.md).

## Who is behind synOCR?

geimist develops synOCR in their spare time. It is based on [OCRmyPDF](https://github.com/ocrmypdf/OCRmyPDF). Special thanks go to Tommes (interface), Gthorsten (Python scripts) and Struppix (tutorials and YAML). If you would like to support the project, you can make a [donation](https://www.paypal.me/geimist).
