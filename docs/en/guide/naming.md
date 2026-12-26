# Renaming and filing

## Build file names

Under **OCR Rename-Syntax** you combine placeholders and your own text into a file name. Click a placeholder to insert it.

<DemoVideo name="rename-chips" label="Building a file name from placeholders (German interface)" />

The default is `§yocr4-§mocr-§docr_§tag_§tit`. With the tag Invoice, `Scan_0042.pdf` becomes, for example:

```text
2026-03-14_#Invoice_Scan_0042.pdf
```

The character in front of tags is set in **Marking tags in the file name**. Leave the field empty to omit it.

### All placeholders

In rules and YAML files, use the short form with `§`, including in target paths. The only exception there is `§tit`.

| Placeholder | Short form |
| --- | --- |
| Date found in the document: day, month, year | `§docr` `§mocr` `§yocr2` `§yocr4` |
| Today's date: day, month, year | `§dnow` `§mnow` `§ynow2` `§ynow4` |
| Current time: hour, minute, second | `§hhnow` `§mmnow` `§ssnow` |
| Date of the source file: day, month, year | `§dsource` `§msource` `§ysource2` `§ysource4` |
| Time of the source file: hour, minute, second | `§hhsource` `§mmsource` `§sssource` |
| Tags found | `§tag` |
| Original file name | `§tit` |
| Number of pages in the document | `§pagecount` |
| Page counter: total, profile | `§pagecounttotal` `§pagecountprofile` |
| File counter: total, profile | `§filecounttotal` `§filecountprofile` |

`2` stands for two-digit years, `4` for four-digit years.

## Find the date in a document

synOCR looks for a date in the recognized text. If it finds none, it uses the date of the source file.

| Setting | Purpose |
| --- | --- |
| **Date search method** | `Python` also finds spelled-out months and international formats. `RegEx` is faster but only finds numeric formats. |
| **Date search result order** | the first match in the document or the latest date in the past |
| **Search range in past / future** | limits as a year (`2015`) or a number of years (`10`). Empty or `0` means unlimited. |
| **Ignore dates** | dates that are never meant, such as your birthday. Format `YYYY-MM-DD`, separated by spaces. |
| **Correcting the file date** | sets the file date to the date found, the current time or the date of the source file |

For ambiguous dates such as `02.07.2026` and `07/02/2026`, the OCR language of the profile serves as a hint.

## Target folders

Under **Using tag subdirectories** you choose how files are sorted: not at all, into the folders from your [rules](/en/rules/) (**category folder**), into one folder per tag, or into folders by year or by year and month.

If a document belongs in several folders, synOCR creates hard links. The file appears in every folder but uses the disk space only once. This works only within one volume.
