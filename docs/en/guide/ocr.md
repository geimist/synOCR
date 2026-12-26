# OCR and scan clean-up

All settings on this page are in the **OCR options and renaming** section of the settings.

## OCR options

The **OCR options** field contains parameters for OCRmyPDF. The default is `-srd -l deu+eng`. If your documents are not in German, adjust the languages.

| Parameter | Effect |
| --- | --- |
| `-s` | skip pages that already contain text |
| `-f` | force text recognition |
| `-r` | rotate pages automatically |
| `-d` | straighten crooked scans |
| `-l deu+eng` | languages, joined with `+` |
| `--keep_hash` | leave the source file unchanged (added by synOCR) |

`--keep_hash` rules out everything that would change the file, such as removing blank pages, adjusting images or splitting stacks.

For more parameters, see the [OCRmyPDF documentation](https://ocrmypdf.readthedocs.io/en/latest/cookbook.html).

## More languages

The standard image `jbarlow83/ocrmypdf` includes Chinese (simplified), English, French, German, Portuguese and Spanish. For any other language, choose the larger `geimist/ocrmypdf-polyglot` under **Docker image to be used** and enter the language code after `-l`.

## Convert images

With **Convert pictures to PDF**, synOCR also processes JPG, PNG and TIFF files. The original images are then moved to the backup directory.

## Remove blank pages

**Remove blank pages** helps with double-sided scans. By default, every page with at least one recognized character is kept. If text shines through from the back, turn on **Ignore text** so that only the image counts.

In the expert settings you can adjust the sensitivity and exclude margins, for example because of punch holes or staples.

## Contrast, sharpness, black and white

**Color adjustments** improve pale or blurry scans. Converting to black and white produces very small files and suits plain text documents. The threshold defines how bright a pixel must be to become white.

::: warning
Color adjustments need a lot of processing power and slow processing down considerably.
:::

## Split a stack

To scan several documents at once:

1. Print the [separator sheet](https://github.com/geimist/synOCR/raw/master/SYNOCR_SEPARATOR_SHEET.pdf).
2. Put it between the documents and scan the whole stack.
3. synOCR splits the file at every separator sheet.

synOCR recognizes the sheet by the text in **Document split pattern**, by default `SYNOCR-SEPARATOR-SHEET`. You can use any other text that only appears on separator pages, or split after every page. **Handling the separator sheet** defines whether the sheet is discarded or kept with the previous or next document.

## Process only certain files

**Search pattern source file name** limits a profile to files with a certain prefix or suffix. If it is empty, all files are processed. The help next to the field explains how to invert the search.
