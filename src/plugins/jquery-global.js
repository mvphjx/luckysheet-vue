// 让 jQuery 以全局变量的方式暴露，供 luckysheet 及其 jQuery 插件使用。
// 原来的做法是在 index.html 里 <script src="luckysheet/plugin.js"></script>，
// 这里改为 ES Module 引入，组件自身即可完成初始化，不再依赖页面 link/script 标签。
import $ from 'jquery'

if (typeof window !== 'undefined') {
  window.jQuery = $
  window.$ = $
}

export default $
