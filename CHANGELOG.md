# 变更日志

## [1.0.189] - 2026-12-01 19:25
### 变更
- 微信联系用户名由 lunjack 改为 AtFlun;

## [1.0.188] - 2026-11-21 21:16
### 变更
- 本仓库地址中的用户名由 OpenFlun 改为 AtFlun,请注意!!!;

## [1.0.187] - 2026-11-14 16:23
### 修复
- `.gitattributes` 由单行 `* text=auto` 重写为“默认 LF、Windows 脚本 CRLF、二进制”三段式;
  规则改为每行一个 pattern,git 才能正确解析;原写法把多个通配符放在同一行,git 只把第一个当 pattern,
  其余被当成 attribute 名,规则实际未生效;
- `.vscodeign`(少写 `ore`)统一为 `.vscodeignore`,vsce 打包时忽略规则才生效;
- 三个 `.ps1` 脚本的写文件操作统一为 `[IO.File]::WriteAllText` + 无 BOM + 写前规范化 CRLF 为 LF;
  `Out-File`、`Set-Content` 在 Windows 上按平台换行符输出,会把 CRLF 写进 `README.md`、`package.json`、
  `.vscode/settings.json`;
- `package.ps1` 移除 BOM 后又用 `[Encoding]::UTF8` 写回,会重新加 BOM;改为 `UTF8Encoding($false)`;

### 优化
- `modules/constants.js`、`modules/tagDetailsTemplate.js`、`modules/tagUtils.js` 的导入、声明、导出按字母序重排;
  `CONFIG_KEYS` 补 `@see`;
- `index.d.ts` 的导入区、代码块、`@see` 三处按同一字母序同步;
- `index.js` 导入区按字母序重排,`activate`、`deactivate`、`getActiveHtmlEditor` 由 `function` 声明改为 `const`
  箭头函数,两处导出函数的 JSDoc 补 `@see` 与 `@returns`;
- `package.json` 的 `description` 改为中文并控制在 123 列内;
- 项目内文本文件换行统一为 LF;

## [1.0.186] - 2026-10-24 19:25
### 优化
- 项目标点已改为以英文标点为主;
- 行宽改为以 123 为主,部分超宽表格改为了列表;