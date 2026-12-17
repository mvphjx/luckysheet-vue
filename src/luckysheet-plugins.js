/**
 * luckysheet 外部依赖的模块化入口
 *
 * luckysheet@2.1.13 的 ESM 包内部仍以「全局变量」方式访问以下依赖：
 *   $ / jQuery, jStat, CryptoApi, html2canvas, localforage, $.fn.spectrum,
 *   $.fn.mousewheel, $.fn.sPage 等。
 * 原仓库把这些库用 gulp 拼成一个 public/luckysheet/plugin.js，
 * 并要求业务方在 index.html 里用 <script> 全局引入。
 *
 * 本模块用 npm import 逐个引入同样的库并挂到 window 上，
 * 从而在组件内部完成依赖注入，业务页面无需任何 link/script 标签。
 *
 * 注意：本模块必须在使用 luckysheet 之前 import（见 components/searchinlist.vue 顶部）。
 */
import $ from './plugins/jquery-global' // 必须先执行：注册 window.$ / window.jQuery

import 'spectrum-colorpicker' // 注册 $.fn.spectrum（模块内部 require('jquery')，与上面的 $ 是同一实例）
import mousewheelFactory from 'jquery.mousewheel' // CommonJS 分支只导出 factory，需要手动调用
import './plugins/jquery.sPage' // 从原 plugin.js 拆出的 $.fn.sPage

import jStat from 'jstat'
import localforage from 'localforage'
import html2canvas from 'html2canvas'
import CryptoApi from 'crypto-api/src/crypto-api.mjs'
import lodash from 'lodash'
import clipboard from 'clipboard-js'
import * as uuid from 'uuid'

// jquery.mousewheel 的 CommonJS 导出是 factory($) 本身
if (typeof mousewheelFactory === 'function') {
  mousewheelFactory($)
}

if (typeof window !== 'undefined') {
  window.jStat = jStat
  window.localforage = localforage
  window.html2canvas = html2canvas && (html2canvas.default || html2canvas)
  window.CryptoApi = CryptoApi
  window._ = lodash
  window.clipboard = clipboard
  window.uuid = uuid
}

export default $
