import DefaultTheme from 'vitepress/theme-without-fonts'
import type { Theme } from 'vitepress'
import HomePage from './HomePage.vue'
import DownloadLinks from './DownloadLinks.vue'
import DemoVideo from './DemoVideo.vue'
import './style.css'

export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    app.component('HomePage', HomePage)
    app.component('DownloadLinks', DownloadLinks)
    app.component('DemoVideo', DemoVideo)
  }
} satisfies Theme
