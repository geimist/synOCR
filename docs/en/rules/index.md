# Rule editor

Rules look for terms in the recognized text and assign matching tags and folders. The rule editor has been available since version 2.0. You need neither YAML nor RegEx to use it.

::: info About the English interface
The interface is machine-translated. In version 2.2.0, a rule set is labelled **Standard Rate** there.
:::

## Create a rule set

A rule set is a collection of rules that you assign to one or more profiles.

1. Open **Rule Editor** and click **New Standard Rate**.
2. Give it a name and click **Add a rule**.
3. Enter a tag, a target folder and at least one search term, then save.
4. In the profile's **Settings**, select your rule set under **Standard Rate**.
5. There, also choose **Sort target PDF into category folder** so that the folders from your rules are used.

![Overview of rule sets (German interface)](/img/rule-sets.png)

::: tip
The last step is easy to miss. Without it, synOCR assigns the tags but ignores the folders from your rules.
:::

## Example

Letters from two insurers should get the tag Insurance and be sorted by year:

| Field | Value |
| --- | --- |
| Tag | `Insurance` |
| Target folder | `Insurance/§yocr4` |
| Condition | at least one search term |
| Search terms | `Allianz`, `HUK` |

A path starting with `/volume` is a full path. Anything else is a subfolder of the target directory. synOCR creates missing folders.

## Search terms

Every rule has one or more search terms. You decide whether **one**, **all** or **none** of them must match.

| Option | Meaning |
| --- | --- |
| **Search type** | "contains" also finds the term inside words, "is" only as a whole word. You can also match the start or end of a word, and negate each type. |
| **Source** | text of the document or name of the source file |
| **Upper and lower case** | ignored by default |
| **as a RegEx** | the term is a search pattern, see [RegEx wizard](/en/rules/regex-assistant) |

By default only the first page is searched. Change this in the profile under **Search range for tags**. The larger the range, the more likely rules match by accident.

## Order

If several rules match, they are applied by priority, lowest number first. Each rule puts its tag in front of the existing ones. **A higher priority therefore appears further left in the file name.**

Sort the rules in the editor by drag and drop. Priorities are assigned automatically.

## Link rules

In the advanced settings, a rule can refer to others:

- **requires**: the rule applies only if all selected rules match too.
- **excludes**: the rule is dropped as soon as one of the selected rules matches.

You also define there what happens after a match:

| Setting | Effect |
| --- | --- |
| **Add tags/folders** | default: tags and folders are added to the existing ones |
| **Replace Tags/Folders** | discards what earlier rules set, if this rule sets a tag or folder itself |
| **replace and stop** | replaces and ends processing of rules |
| **No further actions** | ends processing of rules after this one |

Notifications and scripts from earlier rules are kept even when replacing.

## Import an existing YAML file

Create a new, empty rule set and click **Import YAML**. This is possible once synOCR has run at least once after installation.

You can also keep using YAML files directly. If a rule set is selected in the profile, it takes precedence.
