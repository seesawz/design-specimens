import { Fragment, type CSSProperties, type ReactNode } from "react";
import BrandSection from "./BrandSection";

type CompareBrand = {
  id: string;
  name: string;
  dot: CSSProperties;
  primaryHex: string;
  displayFontName: string;
  btnText: string;
  btnRadius: string;
  cardRadius: string;
  bgHex: string;
  isDark: boolean;
  darkMode: string;
};

const COMPARE_BRANDS: CompareBrand[] = [
  { id: "claude", name: "Claude", dot: { background: "#D97757" }, primaryHex: "#D97757", displayFontName: "Anthropic Serif", btnText: "按钮", btnRadius: "8px", cardRadius: "8px", bgHex: "#F4F1EA", isDark: false, darkMode: "支持" },
  { id: "kimi", name: "Kimi", dot: { background: "#fff", border: "1px solid #ccc" }, primaryHex: "#FFFFFF", displayFontName: "M PLUS 1", btnText: "按钮", btnRadius: "999px", cardRadius: "12px", bgHex: "#000000", isDark: true, darkMode: "默认" },
  { id: "vercel", name: "Vercel", dot: { background: "#000" }, primaryHex: "#000000", displayFontName: "Geist", btnText: "Deploy", btnRadius: "6px", cardRadius: "6px", bgHex: "#FFFFFF", isDark: false, darkMode: "支持" },
  { id: "apple", name: "Apple", dot: { background: "#0071E3" }, primaryHex: "#0071E3", displayFontName: "SF Pro Display", btnText: "购买", btnRadius: "999px", cardRadius: "12px", bgHex: "#FFFFFF", isDark: false, darkMode: "支持" },
  { id: "google", name: "Google", dot: { background: "#6750A4" }, primaryHex: "#6750A4", displayFontName: "Google Sans", btnText: "Button", btnRadius: "999px", cardRadius: "12px", bgHex: "#FEF7FF", isDark: false, darkMode: "支持" },
  { id: "microsoft", name: "Microsoft", dot: { background: "#0F6CBD" }, primaryHex: "#0F6CBD", displayFontName: "Segoe UI Variable", btnText: "Button", btnRadius: "4px", cardRadius: "8px", bgHex: "#FAFAFA", isDark: false, darkMode: "支持" },
  { id: "ibm", name: "IBM", dot: { background: "#0F62FE" }, primaryHex: "#0F62FE", displayFontName: "IBM Plex Sans", btnText: "Button", btnRadius: "0px", cardRadius: "0px", bgHex: "#FFFFFF", isDark: false, darkMode: "支持" },
  { id: "github", name: "GitHub", dot: { background: "#1F883D" }, primaryHex: "#1F883D", displayFontName: "Mona Sans", btnText: "Button", btnRadius: "6px", cardRadius: "12px", bgHex: "#FFFFFF", isDark: false, darkMode: "支持" },
  { id: "stripe", name: "Stripe", dot: { background: "#635BFF" }, primaryHex: "#635BFF", displayFontName: "Söhne", btnText: "立即开始", btnRadius: "4px", cardRadius: "6px", bgHex: "#FFFFFF", isDark: false, darkMode: "支持" },
  { id: "linear", name: "Linear", dot: { background: "#5E6AD2" }, primaryHex: "#5E6AD2", displayFontName: "Inter", btnText: "Get started", btnRadius: "8px", cardRadius: "8px", bgHex: "#08090A", isDark: true, darkMode: "默认" },
  { id: "spotify", name: "Spotify", dot: { background: "#1ED760" }, primaryHex: "#1ED760", displayFontName: "Spotify Circular", btnText: "Play", btnRadius: "999px", cardRadius: "8px", bgHex: "#121212", isDark: true, darkMode: "默认" },
];

const monoStyle = (b: CompareBrand): CSSProperties =>
  b.isDark ? { color: "rgba(255,255,255,0.75)" } : {};

type Row = { label: string; render: (b: CompareBrand) => ReactNode };

const ROWS: Row[] = [
  {
    label: "品牌主色",
    render: (b) => (
      <div className="compare-cell" data-brand={b.id}>
        <div className="compare-swatch" style={{ background: "var(--d-brand)", border: "1px solid var(--d-border)" }} />
      </div>
    ),
  },
  {
    label: "色值",
    render: (b) => (
      <div className="compare-cell" data-brand={b.id}>
        <span className="compare-mono" style={monoStyle(b)}>{b.primaryHex}</span>
      </div>
    ),
  },
  {
    label: "展示字体",
    render: (b) => (
      <div className="compare-cell" data-brand={b.id}>
        <span className="compare-display-sample">Aa</span>
      </div>
    ),
  },
  {
    label: "字体名称",
    render: (b) => (
      <div className="compare-cell" data-brand={b.id}>
        <span className="compare-mono" style={monoStyle(b)}>{b.displayFontName}</span>
      </div>
    ),
  },
  {
    label: "正文字体",
    render: (b) => (
      <div className="compare-cell" data-brand={b.id}>
        <span className="compare-text-sample">正文示例</span>
      </div>
    ),
  },
  {
    label: "主按钮",
    render: (b) => (
      <div className="compare-cell" data-brand={b.id}>
        <span className="compare-btn">{b.btnText}</span>
      </div>
    ),
  },
  {
    label: "按钮圆角",
    render: (b) => (
      <div className="compare-cell" data-brand={b.id}>
        <span className="compare-mono" style={monoStyle(b)}>{b.btnRadius}</span>
      </div>
    ),
  },
  {
    label: "卡片圆角",
    render: (b) => (
      <div className="compare-cell" data-brand={b.id}>
        <span className="compare-mono" style={monoStyle(b)}>{b.cardRadius}</span>
      </div>
    ),
  },
  {
    label: "卡片示例",
    render: (b) => (
      <div className="compare-cell" data-brand={b.id}>
        <div className="compare-radius-demo" style={{ borderRadius: "var(--d-radius)" }} />
      </div>
    ),
  },
  {
    label: "背景色",
    render: (b) => (
      <div className="compare-cell" data-brand={b.id}>
        <span className="compare-mono" style={monoStyle(b)}>{b.bgHex}</span>
      </div>
    ),
  },
  {
    label: "暗色模式",
    render: (b) => (
      <div className="compare-cell" data-brand={b.id}>
        <span className="compare-mono" style={monoStyle(b)}>{b.darkMode}</span>
      </div>
    ),
  },
];

export default function CompareSection({ active }: { active: boolean }) {
  return (
    <BrandSection
      id="compare"
      active={active}
      catalog="SPECIMEN 00 / COMPARATIVE"
      title="横向对比"
      tagline="同一设计维度，十一家科技品牌的实际渲染效果并排呈现"
    >
      <div className="compare-grid">
        {/* Header row */}
        <div className="compare-header">Dimension</div>
        {COMPARE_BRANDS.map((brand) => (
          <div className="compare-header brand-header" key={brand.id}>
            <span className="dot" style={brand.dot} />
            {brand.name}
          </div>
        ))}

        {/* Data rows */}
        {ROWS.map((row, ri) => (
          <Fragment key={ri}>
            <div className="compare-row-label">{row.label}</div>
            {COMPARE_BRANDS.map((brand) => (
              <Fragment key={brand.id}>{row.render(brand)}</Fragment>
            ))}
          </Fragment>
        ))}
      </div>

      <div
        style={{
          marginTop: "32px",
          padding: "20px",
          background: "var(--site-surface)",
          border: "1px solid var(--site-line)",
          borderRadius: "8px",
        }}
      >
        <h3
          style={{
            fontFamily: "var(--site-font-display)",
            fontWeight: 500,
            fontSize: "20px",
            marginBottom: "12px",
            letterSpacing: "-0.02em",
          }}
        >
          关键差异
        </h3>
        <p style={{ fontSize: "14px", lineHeight: 1.8, color: "var(--site-ink-2)" }}>
          <strong style={{ color: "var(--site-ink)" }}>暖色系</strong> - Claude（clay 橙 + 米色底，8px 单一圆角，自研 Anthropic 字体族）。<br />
          <strong style={{ color: "var(--site-ink)" }}>深色系</strong> - Kimi / Linear / Spotify 默认暗色，靠灰阶分层与半透明玻璃替代显式色值；Kimi 纯黑极简，Linear 靛蓝辉光，Spotify 绿色品牌点睛。<br />
          <strong style={{ color: "var(--site-ink)" }}>克制黑白</strong> - Vercel（纯黑白，6px 极小圆角，字重仅 400/500）、GitHub（Mona Sans，绿色仅用于状态，圆角分级 3/6/12/full）。<br />
          <strong style={{ color: "var(--site-ink)" }}>系统字体大厂</strong> - Apple（SF Pro 双族 + 毛玻璃导航，字号阶梯最宽 12→80px）、Microsoft（Segoe UI Variable + Acrylic/Mica 材质）、IBM（Plex 多语言族，0px 直角硬边）。<br />
          <strong style={{ color: "var(--site-ink)" }}>金融级精致</strong> - Stripe（Söhne 可变字 + 靛蓝渐变 mesh + 蓝灰柔和阴影）、Google（Google Sans + Material You 动态取色阶梯）。<br />
          圆角光谱从 IBM 的 0px 直角，到 Apple / Google / Spotify 的 999px 全圆角药丸；按钮几何是区分品牌气质最直观的维度。
        </p>
      </div>
    </BrandSection>
  );
}
