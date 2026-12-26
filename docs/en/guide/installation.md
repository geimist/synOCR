# Installation and updates

## Requirements

- a DiskStation with an Intel or AMD processor (x86_64) or a 64-bit ARM processor (aarch64)
- **DSM 7** for the current version. An older version is available for DSM 6, see [below](#dsm-6).
- the **Container Manager** package (**Docker** on older DSM versions), installed and running
- ARM models only: Python 3.9 or later from Package Center

You do not have to configure anything in Docker. synOCR downloads OCRmyPDF itself on the first run.

Any scanner that saves to a network share works as a source, and so does a scan app that stores files on the NAS.

## Install synOCR

1. Install and start **Container Manager** in Package Center.
2. [Download synOCR](/en/download) and install the file using **Manual Install**. Or add the [package source](/en/download#add-the-package-source) and install synOCR from there.
3. Open synOCR and [set up your first profile](/en/guide/first-profile).

Since version 2.1.0 you no longer need a task in the DSM Task Scheduler. The package sets up its permissions itself.

## Update

Download the new version and install it over the existing one using **Manual Install**. If you added the package source, the update appears in Package Center.

Your settings are kept. It still does no harm to [back up your configuration](/en/help/faq#how-do-i-back-up-my-configuration) first.

## DSM 6

Version 1.5.3 is available for DSM 6. It does not include the rule editor, the RegEx wizard or the other additions since version 2. Setup differs in two ways:

**Create a task in Task Scheduler.** Open **Control Panel → Task Scheduler → Create → Scheduled Task → User-defined script** and enter:

| Tab | Setting |
| --- | --- |
| General | user `root`, any name |
| Schedule | the interval you want, for example hourly |
| Task Settings | `/usr/syno/synoman/webman/3rdparty/synOCR/synOCR-start.sh` |

**Add folder monitoring.** This requires the [inotify-tools](https://synocommunity.com/package/inotify-tools) package from SynoCommunity. Version 2.2.0 for DSM 7 already includes it.
