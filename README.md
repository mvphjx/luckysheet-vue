# luckysheet-vue

luckysheet 封装：把原来必须在 `index.html` 里用 `link/script` 全局引入的方式，改为纯 Vue 组件 + ES Module 引入。

## 背景

luckysheet 官方发布包要求页面里写：

```html
<link rel='stylesheet' href='./plugins/css/pluginsCss.css' />
<link rel='stylesheet' href='./plugins/plugins.css' />
<link rel='stylesheet' href='./css/luckysheet.css' />
<link rel='stylesheet' href='./assets/iconfont/iconfont.css' />
<script src="./plugins/js/plugin.js"></script>
<script src="./luckysheet.umd.js"></script>
```

`luckysheet.esm.js` 本身支持 ES6 import，但它内部仍按**全局变量**访问外部依赖（`jQuery/$`、`jStat`、`CryptoApi`、`html2canvas`、`localforage`，以及 jQuery 插件 `$.fn.spectrum`、`$.fn.mousewheel`、`$.fn.sPage`）。
原仓库把这些库用 gulp 合并成 `public/luckysheet/plugin.js`，并要求业务页面用 `<script>` 引入。

## 改造后的模块化方式

业务页面 **不需要任何 link/script 标签**，组件自己完成依赖注入：

- `src/plugins/jquery-global.js`：npm 引入 jquery，挂到 `window.$ / window.jQuery`。
- `src/plugins/jquery.sPage.js`：从原 `plugin.js` 拆出的 `$.fn.sPage`，改为 `import $ from 'jquery'` 后注册。
- `src/luckysheet-plugins.js`：统一入口，按 npm 依赖引入 `spectrum-colorpicker`、`jquery.mousewheel`、`jstat`、`localforage`、`html2canvas`、`crypto-api`、`lodash`、`clipboard-js`、`uuid` 并设置对应全局变量。
- `src/components/searchinlist.vue`：组件顶部先 `import '@/luckysheet-plugins'`，再 `import luckySheet from 'luckysheet'`，CSS 全部从 npm 包 import。
- `vue.config.js`：增加 `.ico` loader（`luckysheet.css` 里引用了 `paint_24px.ico`，vue-cli 默认不认识该格式）。
- 已删除 `public/luckysheet/`（原 plugin.js 与 CSS/字体静态副本）和 `public/search_inlist.css`，组件资源全部走 webpack。

## 在业务项目中使用

```js
// 只需要在业务组件里引入，index.html 不需要任何 luckysheet 标签
import SearchInList from '@/components/searchinlist.vue'

export default {
  components: { SearchInList },
  methods: {
    getWhere() {
      const where = this.$refs.searchInList.getWhereParam()
      console.log(where)
    }
  }
}
```

```html
<SearchInList tableName="TP_CARD_VIEW" ref="searchInList" />
<el-button @click="getWhere">获取检索条件</el-button>
```

`tableName` 目前支持：`TP_CARD_VIEW`、`LP_CASE_VIEW`、`LP_CARD_VIEW`、`MATCH_VIEW`（见组件内 `supportColsConfig`）。

对外方法：`getWhereParam()` 返回 `[{ colName, dataType: 0, values: [] }]`。

组件容器 id 按实例 `_uid` 生成（`luckysheet-<uid>`），销毁时会自动移除粘贴监听并调用 `luckySheet.destroy()`。

## 本地验证

```bash
npm install
npm run build      # 产物在 dist/，不再包含 plugin.js
```

已用无头浏览器验证：页面无 JS 报错，luckysheet 表格正常渲染。

## 异常处理

考虑到不同项目弹窗提示存在差异，组件中的异常、错误通过 `throw` 抛出，需要调用者捕获并按自身业务处理：

```js
Vue.config.errorHandler = function (error, vm) {
  console.warn('VUE 抛出全局异常', error)
  alert(error)
}
```
