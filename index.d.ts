import {
    CONFIG_KEYS, OPENING_TAG_REGEX, RECOMMENDED_THEME, TAG_DISPLAY_NAMES, TAG_REGEX, TAG_TYPES, TEXT_SNIPPET_RANGE
} from './modules/constants.js';
import { generateTagDetailsHTML } from './modules/tagDetailsTemplate.js';
import { isInsideTagPosition, sanitizeTagName } from './modules/tagUtils.js';

// =================================== modules/constants.js ===================================
/**
 * ```js
 * // 文件导出内容
 * const CONFIG_KEYS = {};       // 用于定义配置键
 * const OPENING_TAG_REGEX;      // 用于匹配HTML自定义标签(仅开标签)的正则表达式
 * const RECOMMENDED_THEME;      // 用于定义推荐的主题
 * const TAG_DISPLAY_NAMES = {}; // 用于定义标签显示名称(开标签/闭标签)
 * const TAG_REGEX;              // 用于匹配HTML自定义标签(开闭标签)的正则表达式
 * const TAG_TYPES = {};         // 用于定义标签类型(OPENING/CLOSING)
 * const TEXT_SNIPPET_RANGE;     // 用于定义文本片段的范围
 * ```
 * >查看定义:@see {@link CONFIG_KEYS}、{@link OPENING_TAG_REGEX}、{@link RECOMMENDED_THEME}、
 * {@link TAG_DISPLAY_NAMES}、{@link TAG_REGEX}、{@link TAG_TYPES}、{@link TEXT_SNIPPET_RANGE}
 *
 */
declare module './modules/constants.js' {
    export * from './modules/constants.js';
}

// =================================== modules/tagDetailsTemplate.js ===================================
/**
 * ```js
 * // 文件导出内容
 * generateTagDetailsHTML(); // 用于生成HTML自定义标签的详细信息(包含标签类型、标签名称、标签属性、个数等)的HTML字符串
 * ```
 * >查看定义:@see {@link generateTagDetailsHTML}
 */
declare module './modules/tagDetailsTemplate.js' {
    export * from './modules/tagDetailsTemplate.js';
}

// =================================== modules/tagUtils.js ===================================
/**
 * ```js
 * // 文件导出内容
 * isInsideTagPosition(); // 用于检查位置是否在标签内部
 * sanitizeTagName();     // 用于清理和转义标签名称
 * ```
 * >查看定义:@see {@link isInsideTagPosition}、{@link sanitizeTagName}
 */
declare module './modules/tagUtils.js' {
    export * from './modules/tagUtils.js';
}