# Your first profile

A profile defines which folder synOCR takes files from, what happens to them and where they end up. You can create as many profiles as you like, for example one for private and one for business documents.

## Choose the folders

In synOCR, open the **Settings** page and the **General** section. Use the magnifier icon to pick folders or create new ones.

<DemoVideo name="folder-picker" label="Choosing the source and target directory and creating a subfolder (German interface)" />

| Field | Meaning |
| --- | --- |
| **Source directory** | where your scanner saves files. Subfolders are not searched. |
| **Target directory** | where the finished PDFs go |
| **Backup directory** | where the originals are kept |
| **Directory for LOG files** | where the logs are stored that help with troubleshooting |

::: warning Set a backup directory
Without a valid backup directory, synOCR permanently deletes the originals after processing.
:::

If you type paths by hand, enter the full path including the volume, for example `/volume1/scans/inbox`. Upper and lower case must match.

::: details Folder selection does not work?
Type the paths by hand or open synOCR in a new window.

If the message mentions CSRF protection, the DSM option for improved protection against cross-site request forgery attacks under **Control Panel → Security** might be the cause. Folder selection normally works with this protection enabled, so sign out of DSM and back in first. Turning the option off might help in some cases, but you would give up one of DSM's protections.
:::

## Start the first run

1. Check that the profile is active and save it.
2. Put a test PDF into the source directory.
3. Start processing on the **Overview** page.

The first run takes longer because synOCR downloads the Docker image and sets up its Python environment. The overview shows the progress and, below it, the **Processing History**. Click a target file to open its folder in File Station.

<DemoVideo name="progress" label="Progress on the overview page (older version without history, German interface)" />

## Next steps

- [Process files automatically](/en/guide/automation) as soon as they arrive
- Adjust [file names and filing](/en/guide/naming)
- Create [rules](/en/rules/) that assign tags and folders
