<script setup lang="ts">
import { withBase } from 'vitepress'
defineProps<{ name: string; label: string }>()
</script>

<template>
  <figure class="demo">
    <video controls muted playsinline preload="none"
      :poster="withBase(`/img/${name}.jpg`)" :aria-label="label">
      <source :src="withBase(`/img/${name}.mp4`)" type="video/mp4" />
    </video>
    <figcaption>{{ label }}</figcaption>
  </figure>
</template>
