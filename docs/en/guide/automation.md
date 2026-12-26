# Automatic processing

## Folder monitoring

Folder monitoring notices new files in the source directory and processes them on its own. Since version 2.2.0 the package includes everything it needs.

- It starts together with the package.
- You can start, restart and end it on the **Overview** page.
- Files that are already in the folder at startup are processed too.
- Restart monitoring after you change a source directory.

If a source directory is in an encrypted shared folder, monitoring waits until the folder is mounted.

### If your scanner writes page by page

Some scanners save the file again after every page, so synOCR might start too early. Use **Delayed processing (in seconds)** in the settings to define how old a file must be. The value applies to all profiles. `0` turns the delay off.

## Schedule instead of monitoring

To process at fixed times instead, create a **User-defined script** in the DSM Task Scheduler with this command:

```bash
/usr/syno/synoman/webman/3rdparty/synOCR/synOCR-start.sh
```

In that case, end folder monitoring on the overview page.

## Command line control

You normally do not need this. Add one of these words to the command above:

| Parameter | Effect |
| --- | --- |
| `start` | starts folder monitoring |
| `stop` | ends it |
| `restart` | restarts it |

::: tip
If you start monitoring as `root` through Task Scheduler, you can no longer control it in the interface.
:::
