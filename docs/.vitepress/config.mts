import { defineConfig, type DefaultTheme } from 'vitepress'

const repo = 'https://github.com/geimist/synOCR'

type Labels = Record<
  | 'start' | 'download' | 'installation' | 'profile' | 'usage' | 'automation' | 'naming' | 'ocr' | 'notifications'
  | 'rules' | 'editor' | 'assistant' | 'advanced' | 'yaml' | 'regex' | 'examples' | 'postscripts'
  | 'help' | 'faq' | 'trouble' | 'changelog' | 'forum' | 'guide', string>

const nav = (p: string, l: Labels): DefaultTheme.NavItem[] => [
  { text: l.guide, link: `${p}/guide/installation`, activeMatch: `^${p}/guide/` },
  { text: l.rules, link: `${p}/rules/`, activeMatch: `^${p}/(rules|reference)/` },
  { text: l.help, link: `${p}/help/faq`, activeMatch: `^${p}/help/` },
  { text: l.download, link: `${p}/download` }
]

const sidebar = (p: string, l: Labels, reference: boolean): DefaultTheme.SidebarItem[] => [
  { text: l.start, items: [
    { text: l.download, link: `${p}/download` },
    { text: l.installation, link: `${p}/guide/installation` },
    { text: l.profile, link: `${p}/guide/first-profile` }
  ] },
  { text: l.usage, items: [
    { text: l.automation, link: `${p}/guide/automation` },
    { text: l.naming, link: `${p}/guide/naming` },
    { text: l.ocr, link: `${p}/guide/ocr` },
    { text: l.notifications, link: `${p}/guide/notifications` }
  ] },
  { text: l.rules, items: [
    { text: l.editor, link: `${p}/rules/` },
    { text: l.assistant, link: `${p}/rules/regex-assistant` }
  ] },
  { text: l.advanced, items: [
    ...(reference ? [
      { text: l.yaml, link: `${p}/reference/yaml` },
      { text: l.regex, link: `${p}/reference/regex` },
      { text: l.examples, link: `${p}/reference/regex-examples` }
    ] : [{ text: l.yaml, link: `${p}/reference/yaml` }]),
    { text: l.postscripts, link: `${p}/reference/postscripts` }
  ] },
  { text: l.help, items: [
    { text: l.faq, link: `${p}/help/faq` },
    { text: l.trouble, link: `${p}/help/troubleshooting` },
    { text: l.changelog, link: `${repo}/blob/master/PKG_DSM7/CHANGELOG` },
    { text: l.forum, link: 'https://www.synology-forum.de/threads/synocr-gui-fuer-ocrmypdf.99647/' }
  ] }
]

const de: Labels = {
  guide: 'Anleitung', start: 'Einstieg', download: 'Download', installation: 'Installation und Update', profile: 'Das erste Profil',
  usage: 'Nutzung', automation: 'Automatisch verarbeiten', naming: 'Umbenennen und ablegen', ocr: 'OCR und Scan-Aufbereitung',
  notifications: 'Benachrichtigungen', rules: 'Regeln', editor: 'Regeleditor', assistant: 'RegEx-Assistent',
  advanced: 'Für Fortgeschrittene', yaml: 'YAML-Referenz', regex: 'RegEx-Grundlagen', examples: 'RegEx-Beispiele',
  postscripts: 'Eigene Skripte', help: 'Hilfe', faq: 'Häufige Fragen', trouble: 'Fehlersuche', changelog: 'Änderungsprotokoll', forum: 'Supportforum'
}
const en: Labels = {
  guide: 'Guide', start: 'Getting started', download: 'Download', installation: 'Installation and updates', profile: 'Your first profile',
  usage: 'Using synOCR', automation: 'Automatic processing', naming: 'Renaming and filing', ocr: 'OCR and scan clean-up',
  notifications: 'Notifications', rules: 'Rules', editor: 'Rule editor', assistant: 'RegEx wizard',
  advanced: 'Advanced', yaml: 'YAML reference (German)', regex: '', examples: '',
  postscripts: 'Custom scripts', help: 'Help', faq: 'FAQ', trouble: 'Troubleshooting', changelog: 'Changelog', forum: 'Support forum (German)'
}

export default defineConfig({
  title: 'synOCR',
  base: '/synOCR/',
  cleanUrls: true,
  sitemap: { hostname: 'https://geimist.github.io/synOCR/' },
  srcExclude: ['README.md'],
  head: [
    ['link', { rel: 'icon', type: 'image/png', href: '/synOCR/logo.png' }],
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:site_name', content: 'synOCR' }],
    ['meta', { property: 'og:image', content: 'https://geimist.github.io/synOCR/logo.png' }]
  ],
  locales: {
    root: {
      label: 'Deutsch', lang: 'de-DE',
      description: 'OCR und Dokumentenablage für deine Synology DiskStation. Deine Dateien bleiben Dateien.',
      themeConfig: {
        nav: nav('', de), sidebar: sidebar('', de, true),
        editLink: { pattern: `${repo}/edit/master/docs/:path`, text: 'Diese Seite auf GitHub bearbeiten' },
        outline: { level: [2, 3], label: 'Auf dieser Seite' },
        docFooter: { prev: 'Zurück', next: 'Weiter' },
        darkModeSwitchLabel: 'Darstellung', lightModeSwitchTitle: 'Helles Design', darkModeSwitchTitle: 'Dunkles Design',
        sidebarMenuLabel: 'Menü', returnToTopLabel: 'Nach oben', langMenuLabel: 'Sprache wechseln', skipToContentLabel: 'Zum Inhalt springen',
        notFound: { title: 'Seite nicht gefunden', quote: 'Diese Seite gibt es nicht oder nicht mehr.', linkLabel: 'Zur Startseite', linkText: 'Zur Startseite' },
        footer: { message: 'Veröffentlicht unter der <a href="https://github.com/geimist/synOCR/blob/master/LICENSE.md">GPL-3.0</a>. synOCR ist kein Produkt von Synology.' }
      }
    },
    en: {
      label: 'English', lang: 'en-US', link: '/en/',
      description: 'OCR and document filing for your Synology DiskStation. Your files stay files.',
      themeConfig: {
        nav: nav('/en', en), sidebar: sidebar('/en', en, false),
        editLink: { pattern: `${repo}/edit/master/docs/:path`, text: 'Edit this page on GitHub' },
        outline: { level: [2, 3] },
        footer: { message: 'Released under the <a href="https://github.com/geimist/synOCR/blob/master/LICENSE.md">GPL-3.0</a>. synOCR is not a Synology product.' }
      }
    }
  },
  themeConfig: {
    logo: { src: '/logo.png', alt: '' },
    socialLinks: [
      { icon: 'github', link: repo },
      { icon: 'youtube', link: 'https://www.youtube.com/channel/UCGvUyVaALmUbiKI28e4Zxpg' }
    ],
    search: {
      provider: 'local',
      options: { locales: { root: { translations: {
        button: { buttonText: 'Suchen', buttonAriaLabel: 'Suchen' },
        modal: {
          displayDetails: 'Details anzeigen', resetButtonTitle: 'Suche zurücksetzen', backButtonTitle: 'Suche schließen',
          noResultsText: 'Keine Ergebnisse für',
          footer: { selectText: 'auswählen', navigateText: 'navigieren', closeText: 'schließen' }
        }
      } } } }
    }
  }
})
