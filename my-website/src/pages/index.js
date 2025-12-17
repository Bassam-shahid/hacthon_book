"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = Home;
const jsx_runtime_1 = require("react/jsx-runtime");
const clsx_1 = __importDefault(require("clsx"));
const Link_1 = __importDefault(require("@docusaurus/Link"));
const useDocusaurusContext_1 = __importDefault(require("@docusaurus/useDocusaurusContext"));
const Layout_1 = __importDefault(require("@theme/Layout"));
const HomepageFeatures_1 = __importDefault(require("@site/src/components/HomepageFeatures"));
const Heading_1 = __importDefault(require("@theme/Heading"));
const index_module_css_1 = __importDefault(require("./index.module.css"));
function HomepageHeader() {
    const { siteConfig } = (0, useDocusaurusContext_1.default)();
    return ((0, jsx_runtime_1.jsx)("header", { className: (0, clsx_1.default)('hero hero--primary', index_module_css_1.default.heroBanner), children: (0, jsx_runtime_1.jsxs)("div", { className: "container", children: [(0, jsx_runtime_1.jsx)(Heading_1.default, { as: "h1", className: "hero__title", children: siteConfig.title }), (0, jsx_runtime_1.jsx)("p", { className: "hero__subtitle", children: siteConfig.tagline }), (0, jsx_runtime_1.jsx)("div", { className: index_module_css_1.default.buttons, children: (0, jsx_runtime_1.jsx)(Link_1.default, { className: "button button--secondary button--lg", to: "/docs/intro", children: "Docusaurus Tutorial - 5min \u23F1\uFE0F" }) })] }) }));
}
function Home() {
    const { siteConfig } = (0, useDocusaurusContext_1.default)();
    return ((0, jsx_runtime_1.jsxs)(Layout_1.default, { title: `Hello from ${siteConfig.title}`, description: "Description will go into a meta tag in <head />", children: [(0, jsx_runtime_1.jsx)(HomepageHeader, {}), (0, jsx_runtime_1.jsx)("main", { children: (0, jsx_runtime_1.jsx)(HomepageFeatures_1.default, {}) })] }));
}
//# sourceMappingURL=index.js.map