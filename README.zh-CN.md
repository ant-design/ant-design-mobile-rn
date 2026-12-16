[English](./README.md) | 简体中文

<p align="center">
  <a href="http://rn.mobile.ant.design">
    <img width="320" src="https://zos.alipayobjects.com/rmsportal/wIjMDnsrDoPPcIV.png">
  </a>
</p>

# Ant Design Mobile RN

[![](https://img.shields.io/travis/ant-design/ant-design-mobile-rn.svg?style=flat-square)](https://travis-ci.org/ant-design/ant-design-mobile-rn)
[![Codecov](https://img.shields.io/codecov/c/github/ant-design/ant-design-mobile-rn.svg?style=flat-square)](https://codecov.io/gh/ant-design/ant-design-mobile-rn)
[![npm package](https://img.shields.io/npm/v/@ant-design/react-native.svg?style=flat-square)](https://www.npmjs.org/package/@ant-design/react-native)
[![NPM downloads](http://img.shields.io/npm/dm/@ant-design/react-native.svg?style=flat-square)](https://npmjs.org/package/@ant-design/react-native)
[![Dependency Status](https://david-dm.org/ant-design/ant-design-mobile-rn.svg?style=flat-square)](https://david-dm.org/ant-design/ant-design-mobile-rn)
[![Percentage of issues still open](http://isitmaintained.com/badge/open/ant-design/ant-design-mobile-rn.svg)](http://isitmaintained.com/project/ant-design/ant-design-mobile-rn 'Percentage of issues still open')
[![Join the chat at https://gitter.im/ant-design/ant-design](https://img.shields.io/gitter/room/ant-design/ant-design.svg?style=flat-square)](https://gitter.im/ant-design/ant-design?utm_source=badge&utm_medium=badge&utm_campaign=pr-badge&utm_content=badge)

Ant Design 移动端设计规范。`@ant-design/react-native` 是 Ant Design 的移动规范的 React 实现，服务于蚂蚁及口碑无线业务。

## 特性

- 基于 Ant Design 移动设计规范。
- 规则化的视觉样式配置，适应各类产品风格。
- 基于 React Native 的多平台支持。
- 使用 TypeScript 开发，提供类型定义文件。

## Expo

> [!TIP]
> Expo Go 已无法通过原先的公开二维码打开本项目的演示。可打开 [Web 在线演示](https://1uokun.github.io/ant-design-mobile-rn/index.html) 或运行本地示例。

### 启动本地示例

建议使用 Node.js 22.13+（22.x）。首次运行先在仓库根目录执行 `npm install`，再到 `example` 执行 `yarn install`。

从仓库根目录启动本地示例。

```bash
cd example && npm start
```

按 `w` 打开浏览器，按 `a` 打开 Android 模拟器，macOS 上按 `i` 打开 iOS 模拟器。参见 [Expo SDK 58 文档](https://docs.expo.dev/versions/v58.0.0/)。

### 开发示例

在 `example` 运行 `npx expo start --web`，从首页打开 `Button` 演示。把 [`components/button/demo/basic.tsx`](./components/button/demo/basic.tsx) 中第一个主按钮的文案改为 `提交`，保存后查看效果。

想继续用 AI 开发，可运行 `codex plugin add expo2@openai-curated-remote` 安装 Expo 官方插件，再把下面的提示词交给 Codex。参见 [Expo 的 Codex 接入指南](https://docs.expo.dev/agents/codex/)。

```bash
给 `components/button/demo/basic.tsx` 里的「提交」按钮加上加载状态，点击后显示 `loading`，1 秒后恢复。在已打开的 `Button` 演示页验证效果。
```

## 安装 & 使用

```bash
npm install @ant-design/react-native @ant-design/icons-react-native
```

### 安装peer依赖
接下来安装来自 `peerDependencies` 管理的依赖：

 - 如果使用Expo来构建项目的，请使用 `expo`（**推荐，这能安装到最合适的版本**）：
   ```bash
   npx expo install react-native-gesture-handler react-native-reanimated react-native-worklets
   ```

 - 如果使用 React Native CLI 原生构建项目的，请使用 `npm` ：
   ```bash
   npm install react-native-gesture-handler react-native-reanimated react-native-worklets
   ```
   你还需要手动将 `react-native-worklets/plugin` 插件添加到你的 `babel.config.js` 中：

   ```js
   module.exports = {
     presets: [
       ... // 不要把它加在这里 :)
     ],
     plugins: [
       ...
       'react-native-worklets/plugin',
     ],
   };
   ```
   更多详情请参见 [react-native-reanimated 安装文档](https://docs.swmansion.com/react-native-reanimated/docs/fundamentals/getting-started/)

 - 对于 iOS 的 React Native CLI裸项目，请确保已安装 CocoaPods。然后执行 `pods` (auto linking)，
   <br/>Android 不需要手动处理：
   ```bash
   cd ios
   pod install
   cd ..
   ```

### 链接字体图标
将字体资源路径配置到根目录下的 `react-native.config.js` 文件中 ( 如果没有，请创建 )
```js
module.exports = {
  assets: ['node_modules/@ant-design/icons-react-native/fonts'],
};
```
然后执行 [react-native-asset](https://github.com/unimonkiez/react-native-asset) 的命令
```bash
npx react-native-asset
```

## 链接

- [首页](http://rn.mobile.ant.design)
- [更详细的安装说明 >](docs/react/introduce.zh-CN.md)
- [开发者文档](development.zh-CN.md)

## 本地演示

 - **使用 expo-cli 运行**

```bash
# go to expo example folder
cd example

# install dependencies
yarn

# start expo
yarn expo
```

 - **使用 react-native-cli 运行**

```bash
# clone
git clone git@github.com:ant-design/ant-design-mobile-rn.git

# go to ant rn folder
cd ant-design-mobile-rn

# install dependencies
yarn

# start ios
cd rn-kitchen-sink/ios && pod install
yarn ios

# start android
yarn android
```

## 欢迎贡献

有任何建议或意见您可以进行 [提问](http://github.com/ant-design/ant-design-mobile-rn/issues)。

---

感谢@ant-design/react-native的所有贡献者：

<a href="https://github.com/ant-design/ant-design-mobile-rn/graphs/contributors">
  <img src="https://opencollective.com/ant-design-mobile-rn/contributors.svg?width=960&button=false" alt="contributors" />
</a>
