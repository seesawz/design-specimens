import BrandSection from "./BrandSection";

export default function IBMSection({ active }: { active: boolean }) {
  return (
    <BrandSection
      id="ibm"
      active={active}
      catalog="SPECIMEN 07 / CARBON"
      title="IBM"
      tagline="IBM Plex 多语言字体族 + 严谨 8px 基准网格 + 近乎零圆角的工程化克制，服务数据密集型企业界面"
    >
      {/* Specimen bar */}
      <div className="specimen-bar">
        <div>
          <div className="spec-label">Primary Button</div>
          <div
            className="spec-demo-btn"
            style={{
              background: "#0F62FE",
              color: "#fff",
              borderRadius: "0px",
              fontFamily: "'IBM Plex Sans', sans-serif",
            }}
          >
            按钮
          </div>
        </div>
        <div>
          <div className="spec-label">Body Text</div>
          <div
            className="spec-demo-text"
            style={{ fontFamily: "'IBM Plex Sans', sans-serif", color: "#161616" }}
          >
            IBM Plex Sans - 正文，行高 1.5，16px
          </div>
        </div>
        <div>
          <div className="spec-label">Brand Color</div>
          <div className="spec-swatch" style={{ background: "#0F62FE", borderRadius: "0px" }} />
        </div>
      </div>

      {/* Typography */}
      <div className="design-block">
        <h3>Typography</h3>
        <div
          className="demo-card"
          style={{ background: "#F4F4F4", borderRadius: "0px", border: "1px solid #E0E0E0" }}
        >
          <p style={{ fontFamily: "'IBM Plex Sans',sans-serif", fontWeight: 600, fontSize: "28px", margin: "0 0 6px", color: "#161616" }}>
            IBM Plex Sans - Display
          </p>
          <p style={{ fontFamily: "'IBM Plex Sans',sans-serif", fontWeight: 400, fontSize: "18px", margin: "0 0 4px", color: "#161616" }}>
            IBM Plex Sans - Heading
          </p>
          <p style={{ fontFamily: "'IBM Plex Sans',sans-serif", fontSize: "15px", lineHeight: 1.5, margin: "0 0 4px", color: "#525252" }}>
            IBM Plex Sans - Body，字重仅 light/regular/semibold
          </p>
          <p style={{ fontFamily: "'IBM Plex Mono',monospace", fontSize: "13px", margin: 0, color: "#A8A8A8" }}>
            IBM Plex Mono - 代码 / 数据
          </p>
        </div>
      </div>

      {/* Plex family */}
      <div className="design-block">
        <h3>IBM Plex 多语言字体族</h3>
        <div className="demo-grid">
          <div className="demo-swatch" style={{ background: "#F4F4F4" }}>
            <p className="sw-name" style={{ fontFamily: "'IBM Plex Sans',sans-serif", color: "#161616" }}>Sans</p>
            <p className="sw-val" style={{ color: "#A8A8A8" }}>正文 / 界面</p>
          </div>
          <div className="demo-swatch" style={{ background: "#F4F4F4" }}>
            <p className="sw-name" style={{ fontFamily: "'IBM Plex Serif',serif", color: "#161616" }}>Serif</p>
            <p className="sw-val" style={{ color: "#A8A8A8" }}>长文 / 引用</p>
          </div>
          <div className="demo-swatch" style={{ background: "#F4F4F4" }}>
            <p className="sw-name" style={{ fontFamily: "'IBM Plex Mono',monospace", color: "#161616" }}>Mono</p>
            <p className="sw-val" style={{ color: "#A8A8A8" }}>代码</p>
          </div>
          <div className="demo-swatch" style={{ background: "#F4F4F4" }}>
            <p className="sw-name" style={{ fontFamily: "'IBM Plex Sans Condensed',sans-serif", color: "#161616" }}>Condensed</p>
            <p className="sw-val" style={{ color: "#A8A8A8" }}>紧凑表格</p>
          </div>
        </div>
      </div>

      {/* Color roles */}
      <div className="design-block">
        <h3>Color Roles</h3>
        <div className="demo-grid">
          <div className="demo-swatch" style={{ background: "#FFFFFF", border: "1px solid #E0E0E0" }}>
            <p className="sw-name" style={{ color: "#161616" }}>background</p>
            <p className="sw-val" style={{ color: "#A8A8A8" }}>#FFFFFF</p>
          </div>
          <div className="demo-swatch" style={{ background: "#F4F4F4" }}>
            <p className="sw-name" style={{ color: "#161616" }}>layer</p>
            <p className="sw-val" style={{ color: "#A8A8A8" }}>#F4F4F4</p>
          </div>
          <div className="demo-swatch" style={{ background: "#E0E0E0" }}>
            <p className="sw-name" style={{ color: "#161616" }}>layer-accent</p>
            <p className="sw-val" style={{ color: "#A8A8A8" }}>#E0E0E0</p>
          </div>
          <div className="demo-swatch" style={{ background: "#0F62FE" }}>
            <p className="sw-name" style={{ color: "#fff" }}>interactive</p>
            <p className="sw-val" style={{ color: "rgba(255,255,255,0.7)" }}>#0F62FE</p>
          </div>
          <div className="demo-swatch" style={{ background: "#D0E2FF" }}>
            <p className="sw-name" style={{ color: "#161616" }}>highlight</p>
            <p className="sw-val" style={{ color: "#A8A8A8" }}>#D0E2FF</p>
          </div>
          <div className="demo-swatch" style={{ background: "#DA1E28" }}>
            <p className="sw-name" style={{ color: "#fff" }}>danger</p>
            <p className="sw-val" style={{ color: "rgba(255,255,255,0.7)" }}>#DA1E28</p>
          </div>
          <div className="demo-swatch" style={{ background: "#198038" }}>
            <p className="sw-name" style={{ color: "#fff" }}>success</p>
            <p className="sw-val" style={{ color: "rgba(255,255,255,0.7)" }}>#198038</p>
          </div>
          <div className="demo-swatch" style={{ background: "#161616" }}>
            <p className="sw-name" style={{ color: "#fff" }}>text</p>
            <p className="sw-val" style={{ color: "rgba(255,255,255,0.7)" }}>#161616</p>
          </div>
        </div>
      </div>

      {/* Radius (zero) */}
      <div className="design-block">
        <h3>Radius（近乎零圆角）</h3>
        <div className="demo-radius-row">
          <div className="demo-radius-item">
            <div style={{ borderRadius: "0px", background: "#F4F4F4", border: "1px solid #E0E0E0" }} />
            <span>0px</span>
          </div>
        </div>
        <p style={{ fontSize: "12px", color: "var(--d-text-3)", marginTop: "8px" }}>
          Carbon 无圆角 token 体系 - 按钮、卡片、输入框一律直角，是其最显著的工程化克制特征
        </p>
      </div>

      {/* 8px grid spacing */}
      <div className="design-block">
        <h3>Spacing（8px 基准网格）</h3>
        <div className="demo-spacing-row">
          {[
            { w: "2px", label: "2" },
            { w: "4px", label: "4" },
            { w: "8px", label: "8" },
            { w: "12px", label: "12" },
            { w: "16px", label: "16" },
            { w: "24px", label: "24" },
            { w: "32px", label: "32" },
            { w: "48px", label: "48" },
          ].map((s) => (
            <div className="demo-spacing-item" key={s.label}>
              <div style={{ width: s.w, height: s.w }} />
              <span>{s.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Components */}
      <div className="design-block">
        <h3>Components</h3>
        <div
          className="demo-card"
          style={{ background: "#F4F4F4", borderRadius: "0px", border: "1px solid #E0E0E0", padding: "20px" }}
        >
          <div className="demo-btn-row" style={{ marginBottom: "16px" }}>
            <span
              className="demo-btn"
              style={{ background: "#0F62FE", color: "#fff", borderRadius: "0px", fontFamily: "'IBM Plex Sans',sans-serif" }}
            >
              Primary
            </span>
            <span
              className="demo-btn"
              style={{ background: "#393939", color: "#fff", borderRadius: "0px", fontFamily: "'IBM Plex Sans',sans-serif" }}
            >
              Secondary
            </span>
            <span
              className="demo-btn"
              style={{ background: "transparent", color: "#0F62FE", border: "1px solid #0F62FE", borderRadius: "0px", fontFamily: "'IBM Plex Sans',sans-serif" }}
            >
              Tertiary
            </span>
          </div>
          <div
            style={{
              background: "#FFFFFF",
              borderRadius: "0px",
              padding: "12px 16px",
              fontFamily: "'IBM Plex Sans',sans-serif",
              fontSize: "14px",
              color: "#525252",
              border: "1px solid #E0E0E0",
            }}
          >
            Tile - 直角，layer 层级用灰阶递进表达
          </div>
        </div>
      </div>
    </BrandSection>
  );
}
