<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { useData } from 'vitepress'

// Version, Datum und Link kommen zur Laufzeit aus der Datei VERSION auf master.
const VERSION_URL = 'https://raw.githubusercontent.com/geimist/synOCR/master/VERSION'
const RELEASES = 'https://github.com/geimist/synOCR/releases'

type Entry = { version: string; releaseDate: string; downloadUrl: string }
type Dsm = { release: Entry; beta: Entry }

const props = defineProps<{ compact?: boolean }>()
const { lang } = useData()
const dsm = ref<{ dsm7?: Dsm; dsm6?: Dsm }>({})
const failed = ref(false)

const t = computed(() => lang.value.startsWith('de')
  ? { get: 'herunterladen', from: 'vom', beta: 'Beta', all: 'Alle Versionen auf GitHub',
      failed: 'Die aktuelle Version konnte nicht abgerufen werden. Die Buttons führen zur Übersicht auf GitHub.' }
  : { get: 'Download', from: 'released', beta: 'Beta', all: 'All versions on GitHub',
      failed: 'The current version could not be loaded. The buttons lead to the overview on GitHub.' })

const rows = computed(() => (props.compact ? ['dsm7'] as const : ['dsm7', 'dsm6'] as const).map((key) => {
  const d = dsm.value[key]
  const hasBeta = !!d?.beta?.version && d.beta.version !== d.release?.version
  return { key, name: key === 'dsm7' ? 'DSM 7' : 'DSM 6', release: d?.release, beta: hasBeta ? d!.beta : undefined }
}))

const href = (e?: Entry) =>
  e?.downloadUrl?.startsWith(`${RELEASES}/download/`) ? e.downloadUrl : RELEASES
const date = (e: Entry) => {
  const d = new Date(e.releaseDate)
  return isNaN(d.getTime()) ? '' : d.toLocaleDateString(lang.value, { dateStyle: 'long' })
}
const label = (name: string) =>
  lang.value.startsWith('de') ? `Für ${name} ${t.value.get}` : `${t.value.get} for ${name}`

onMounted(async () => {
  try {
    const res = await fetch(VERSION_URL)
    if (!res.ok) throw new Error(String(res.status))
    const data = await res.json()
    if (!data.dsm?.dsm7?.release) throw new Error('unexpected format')
    dsm.value = data.dsm
  } catch {
    failed.value = true
  }
})
</script>

<template>
  <div class="dl" :class="{ compact }">
    <div v-for="r in rows" :key="r.key" class="dl-row">
      <a class="btn" :class="{ secondary: r.key === 'dsm6' }" :href="href(r.release)">{{ label(r.name) }}</a>
      <span v-if="r.release" class="dl-meta">Version {{ r.release.version }}<template v-if="date(r.release)">, {{ t.from }} {{ date(r.release) }}</template></span>
      <a v-if="r.beta && !compact" class="dl-beta" :href="href(r.beta)">{{ t.beta }} {{ r.beta.version }}</a>
    </div>
    <p v-if="failed && !compact" class="dl-failed" role="status">{{ t.failed }}</p>
    <p v-if="!compact"><a :href="RELEASES">{{ t.all }}</a></p>
  </div>
</template>
