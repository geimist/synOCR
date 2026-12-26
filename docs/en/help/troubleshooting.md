# Troubleshooting

Most causes show up in the log. You find it in the profile's **Directory for LOG files**. **LOGlevel** `2` makes it more detailed. synOCR then also saves the recognized text there, which helps when checking rules.

## Files are not processed

**The overview says everything is done, but there are files in the source folder:**

- Is the profile active?
- Is the path of the source directory correct? Files in subfolders are ignored.
- Does **Search pattern source file name** match the files?
- For images: is **Convert pictures to PDF** turned on?

**Files stay pending:**

- Is [folder monitoring](/en/guide/automation) running?
- Is there an error in the log?
- Is the PDF encrypted? A PDF that can be opened but not edited cannot be processed either. This is common with bank statements.

## A file is processed before the scan is complete

Set a [delay](/en/guide/automation#if-your-scanner-writes-page-by-page).

## synOCR does not open

If DSM says the page cannot be displayed:

- Try a private browser window or another browser.
- Open DSM directly, not through a reverse proxy.
- Try a local user account if yours belongs to a domain.

## Rules do not work as expected

**The tag is right, but the file is not in the rule's folder.** Choose **Sort target PDF into category folder** in the profile.

**A term is in the document but is not found.**

- By default only the first page is searched. Change **Search range for tags** if needed.
- With several words, OCR often recognizes a varying number of spaces. Turn on **Space cleaned search**.
- Use LOGlevel 2 to look at the recognized text. A character may have been misread.

## Permission errors in the target folder

In **Control Panel → Shared Folder**, give the system user `synOCR` read and write access to the shared folders you use. If the overview shows a message about missing permissions, follow the instructions there.

## The finished PDF is not searchable

Open it in another program, such as Adobe Reader or Preview on macOS. If searching works there, the cause is indexing in DSM:

- Is the target folder included in the document index of **Universal Search**?
- Does rebuilding the index help?
- For numbers: check whether Universal Search skips numeric characters when indexing.

## Messages you can ignore

- **"Container synOCR in Container Manager stopped unexpectedly."** This is a bug in Container Manager since version 24. As long as your documents are processed, everything is fine.
- **`WARNING: Error loading config file: .dockercfg: $HOME is not defined`** comes from Docker and has no effect.

## Get help

Ask in the [support forum](https://www.synology-forum.de/threads/synocr-gui-fuer-ocrmypdf.99647/) (German) or in the [discussions on GitHub](https://github.com/geimist/synOCR/discussions). Include your synOCR and DSM versions and the relevant part of the log.

On the **Help** page in synOCR you can use **Download Support Data**. The archive contains logs and your configuration. Do not post it publicly, and only upload it when asked to.
