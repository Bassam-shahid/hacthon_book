"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = HomepageFeatures;
const jsx_runtime_1 = require("react/jsx-runtime");
const clsx_1 = __importDefault(require("clsx"));
const Heading_1 = __importDefault(require("@theme/Heading"));
const styles_module_css_1 = __importDefault(require("./styles.module.css"));
const FeatureList = [
    {
        title: 'Easy to Use',
        Svg: require('@site/static/img/undraw_docusaurus_mountain.svg').default,
        description: ((0, jsx_runtime_1.jsx)(jsx_runtime_1.Fragment, { children: "Docusaurus was designed from the ground up to be easily installed and used to get your website up and running quickly." })),
    },
    {
        title: 'Focus on What Matters',
        Svg: require('@site/static/img/undraw_docusaurus_tree.svg').default,
        description: ((0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: ["Docusaurus lets you focus on your docs, and we'll do the chores. Go ahead and move your docs into the ", (0, jsx_runtime_1.jsx)("code", { children: "docs" }), " directory."] })),
    },
    {
        title: 'Powered by React',
        Svg: require('@site/static/img/undraw_docusaurus_react.svg').default,
        description: ((0, jsx_runtime_1.jsx)(jsx_runtime_1.Fragment, { children: "Extend or customize your website layout by reusing React. Docusaurus can be extended while reusing the same header and footer." })),
    },
];
function Feature({ title, Svg, description }) {
    return ((0, jsx_runtime_1.jsxs)("div", { className: (0, clsx_1.default)('col col--4'), children: [(0, jsx_runtime_1.jsx)("div", { className: "text--center", children: (0, jsx_runtime_1.jsx)(Svg, { className: styles_module_css_1.default.featureSvg, role: "img" }) }), (0, jsx_runtime_1.jsxs)("div", { className: "text--center padding-horiz--md", children: [(0, jsx_runtime_1.jsx)(Heading_1.default, { as: "h3", children: title }), (0, jsx_runtime_1.jsx)("p", { children: description })] })] }));
}
function HomepageFeatures() {
    return ((0, jsx_runtime_1.jsx)("section", { className: styles_module_css_1.default.features, children: (0, jsx_runtime_1.jsx)("div", { className: "container", children: (0, jsx_runtime_1.jsx)("div", { className: "row", children: FeatureList.map((props, idx) => ((0, jsx_runtime_1.jsx)(Feature, { ...props }, idx))) }) }) }));
}
//# sourceMappingURL=index.js.map