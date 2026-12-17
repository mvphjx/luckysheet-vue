module.exports = {
  lintOnSave: false,
  chainWebpack: config => {
    // luckysheet.css 中引用了 paint_24px.ico，vue-cli 默认没有 ico 的 loader
    config.module
      .rule('ico')
      .test(/\.ico$/)
      .use('url-loader')
      .loader('url-loader')
      .options({ limit: 4096, name: 'img/[name].[hash:8].[ext]' })
      .end()
  },
  configureWebpack:{

  }
  // module:{
  //   rules: [
  //     {
  //       test: /\.css$/,
  //       use: ['style-loader','css-loader']
  //     }
  //   ]
  // }
}
