import DefaultTheme from 'vitepress/theme'
import type { Theme } from 'vitepress'
import Layout from './Layout.vue'
import GiscusComment from './components/GiscusComment.vue'
import HomeLayout from './components/HomeLayout.vue'
import './custom.css'

export default {
  extends: DefaultTheme,
  Layout,
  enhanceApp({ app }) {
    // 注册全局组件，Markdown 中可直接使用 <GiscusComment />
    app.component('GiscusComment', GiscusComment)
    app.component('HomeLayout', HomeLayout)
  },
} satisfies Theme
