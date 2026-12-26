# RegEx wizard

Regular expressions (RegEx) find text that changes from document to document, such as invoice numbers or license plates. The wizard builds these patterns from blocks and immediately shows what they find in your document.

![RegEx wizard with a sample document (German interface)](/img/regex-assistant.png)

## How to use it

1. In the rule editor, open the wizard at a search term or at the RegEx field for the tag or folder.
2. Load a sample with **Last Document** or **Load Document**.
3. Select a piece of text and choose the matching block.
4. Check the matches and click **Apply**.

It is best to test the pattern with several documents.

## Blocks

| Block | Finds |
| --- | --- |
| **Fixed** (labelled *Festival* in version 2.2.0) | exactly this text, optionally with flexible spaces |
| **Variable** | any text, as short or as long as possible, or white space |
| **Class** | characters of one kind, for example four digits |
| **Alternative** | one of several terms |
| **Anchor** | word boundary, start of line or end of line |
| **Context** | nothing extra, but checks what must or must not come before or after |

In the picture above, the wizard looks for a date preceded by "Angebot gültig bis:" (offer valid until). Only the date is extracted.

Hover over the finished pattern to see explanations. If you know RegEx, use **Edit Expert RegEx** to edit the pattern directly.

## Use a match in a tag or folder

A match can become part of the tag or the target folder. Enter the pattern in the corresponding RegEx field and insert the RegEx placeholder into the tag or target folder.

Example: the tag `Invoice_§tagname_RegEx` with the pattern `RE-\d{5}` results in `Invoice_RE-20417`.
