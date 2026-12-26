# Custom scripts

A rule can run a command or script after processing, for example to hand the finished file to another program.

Enter the command in the advanced settings of the rule. In a YAML file, use `postscript`:

```yaml
invoice:
    tagname: Invoice
    postscript: /volume1/scripts/invoice.sh "${output}"
    condition: any
    subrules:
    - searchstring: invoice number
```

`${output}` contains the full path of the finished PDF. Always put the variable in quotes, because file names can contain spaces.

## Good to know

- Scripts run after the file has been renamed and filed.
- They run as the user `synOCR`. If you start synOCR as `root` through Task Scheduler, the scripts run as `root` too.
- If several rules match, all their scripts are run.
- Your script must be executable and use Unix line endings.
- The command and its output appear in the log, so do not put passwords in it.

::: danger
The command is run without any checks. Only use scripts you understand, and restrict write access to rule and script files.
:::
