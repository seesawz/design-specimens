import BrandSection from "./BrandSection";

export default function VercelSection({ active }: { active: boolean }) {
  return (
    <BrandSection
      id="vercel"
      active={active}
      catalog="SPECIMEN 03 / VERCEL"
      title="Vercel"
      tagline="极简黑白策略 - 纯黑即品牌色，极小圆角，Geist 可变字体，高饱和渐变仅用于营销装饰"
    >
      {/* Specimen bar */}
      <div className="specimen-bar">
        <div>
          <div className="spec-label">Primary Button</div>
          <div
            className="spec-demo-btn"
            style={{
              background: "#000",
              color: "#fff",
              borderRadius: "6px",
              fontFamily: "'Geist',sans-serif",
              fontWeight: 500,
            }}
          >
            Deploy
          </div>
        </div>
        <div>
          <div className="spec-label">Body Text</div>
          <div
            className="spec-demo-text"
            style={{ fontFamily: "'Geist',sans-serif", color: "#000" }}
          >
            Geist Regular - 字重仅用 400 和 500
          </div>
        </div>
        <div>
          <div className="spec-label">Brand Color</div>
          <div className="spec-swatch" style={{ background: "#000" }} />
        </div>
      </div>

      {/* Typography */}
      <div className="design-block">
        <h3>Typography</h3>
        <div
          className="demo-card"
          style={{
            background: "#FAFAFA",
            borderRadius: "6px",
            border: "1px solid rgba(0,0,0,0.08)",
          }}
        >
          <p
            style={{
              fontFamily: "'Geist',sans-serif",
              fontWeight: 600,
              fontSize: "28px",
              margin: "0 0 6px",
              color: "#000",
            }}
          >
            Geist - 标题
          </p>
          <p
            style={{
              fontFamily: "'Geist',sans-serif",
              fontWeight: 500,
              fontSize: "18px",
              margin: "0 0 4px",
              color: "#000",
            }}
          >
            Geist Medium - 小标题
          </p>
          <p
            style={{
              fontFamily: "'Geist',sans-serif",
              fontWeight: 400,
              fontSize: "15px",
              margin: "0 0 4px",
              color: "#666",
            }}
          >
            Geist Regular - 正文
          </p>
          <p
            style={{
              fontFamily: "'Geist Mono',monospace",
              fontSize: "13px",
              margin: 0,
              color: "#999",
            }}
          >
            Geist Mono - 代码 / 数据
          </p>
        </div>
      </div>

      {/* Colors */}
      <div className="design-block">
        <h3>Color Roles</h3>
        <div className="demo-grid">
          <div
            className="demo-swatch"
            style={{ background: "#fff", border: "1px solid rgba(0,0,0,0.08)" }}
          >
            <p className="sw-name" style={{ color: "#000" }}>surface-0</p>
            <p className="sw-val" style={{ color: "#999" }}>#FFFFFF</p>
          </div>
          <div
            className="demo-swatch"
            style={{ background: "#FAFAFA", border: "1px solid rgba(0,0,0,0.08)" }}
          >
            <p className="sw-name" style={{ color: "#000" }}>surface-1</p>
            <p className="sw-val" style={{ color: "#999" }}>#FAFAFA</p>
          </div>
          <div className="demo-swatch" style={{ background: "#000" }}>
            <p className="sw-name" style={{ color: "#fff" }}>brand</p>
            <p className="sw-val" style={{ color: "rgba(255,255,255,0.5)" }}>#000000</p>
          </div>
          <div className="demo-swatch" style={{ background: "#ECFDF5" }}>
            <p className="sw-name" style={{ color: "#0070F3" }}>success</p>
            <p className="sw-val" style={{ color: "#0070F3" }}>#ECFDF5</p>
          </div>
          <div className="demo-swatch" style={{ background: "#FFFBEB" }}>
            <p className="sw-name" style={{ color: "#92400E" }}>warning</p>
            <p className="sw-val" style={{ color: "#92400E" }}>#FFFBEB</p>
          </div>
          <div className="demo-swatch" style={{ background: "#FEF2F2" }}>
            <p className="sw-name" style={{ color: "#DC2626" }}>danger</p>
            <p className="sw-val" style={{ color: "#DC2626" }}>#FEF2F2</p>
          </div>
        </div>
      </div>

      {/* Gradients */}
      <div className="design-block">
        <h3>Marketing Gradients</h3>
        <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
          <div
            style={{
              flex: 1,
              minWidth: "140px",
              height: "48px",
              borderRadius: "6px",
              background:
                "linear-gradient(to top,#00E5FF 0%,#9500FF 25%,#FF1744 50%,#FFD000 75%,#00FF95 100%)",
              display: "flex",
              alignItems: "flex-end",
              padding: "6px",
            }}
          >
            <span
              style={{
                fontSize: "10px",
                fontWeight: 500,
                background: "rgba(255,255,255,0.7)",
                padding: "1px 4px",
                borderRadius: "3px",
              }}
            >
              rainbow
            </span>
          </div>
          <div
            style={{
              flex: 1,
              minWidth: "140px",
              height: "48px",
              borderRadius: "6px",
              background: "linear-gradient(to right,#FFDC30 0%,#38A2FF 100%)",
              display: "flex",
              alignItems: "flex-end",
              padding: "6px",
            }}
          >
            <span
              style={{
                fontSize: "10px",
                fontWeight: 500,
                background: "rgba(255,255,255,0.7)",
                padding: "1px 4px",
                borderRadius: "3px",
              }}
            >
              yellow -&gt; blue
            </span>
          </div>
        </div>
      </div>

      {/* Radius */}
      <div className="design-block">
        <h3>Radius</h3>
        <div className="demo-radius-row">
          {[
            { r: "0", label: "0" },
            { r: "2px", label: "2" },
            { r: "4px", label: "4" },
            { r: "6px", label: "6" },
            { r: "8px", label: "8" },
            { r: "999px", label: "full" },
          ].map((item) => (
            <div className="demo-radius-item" key={item.label}>
              <div
                style={{
                  borderRadius: item.r,
                  background: "#FAFAFA",
                  border: "1px solid rgba(0,0,0,0.08)",
                }}
              />
              <span>{item.label}</span>
            </div>
          ))}
        </div>
        <p style={{ fontSize: "12px", color: "var(--site-ink-3)", marginTop: "8px" }}>
          主力值 6px (rounded-md)，近乎直角
        </p>
      </div>

      {/* Components */}
      <div className="design-block">
        <h3>Components</h3>
        <div
          className="demo-card"
          style={{
            background: "#FAFAFA",
            borderRadius: "6px",
            border: "1px solid rgba(0,0,0,0.08)",
            padding: "20px",
          }}
        >
          <div className="demo-btn-row" style={{ marginBottom: "16px" }}>
            <span
              className="demo-btn"
              style={{
                background: "#000",
                color: "#fff",
                borderRadius: "6px",
                fontFamily: "'Geist',sans-serif",
                fontWeight: 500,
              }}
            >
              Deploy
            </span>
            <span
              className="demo-btn"
              style={{
                background: "transparent",
                color: "#000",
                border: "1px solid rgba(0,0,0,0.2)",
                borderRadius: "6px",
                fontFamily: "'Geist',sans-serif",
                fontWeight: 500,
              }}
            >
              Read docs
            </span>
            <span
              className="demo-btn"
              style={{
                background: "transparent",
                color: "#666",
                fontFamily: "'Geist',sans-serif",
                fontWeight: 500,
              }}
            >
              Cancel
            </span>
          </div>
          <div style={{ position: "relative" }}>
            <input
              className="focus-ring-demo"
              style={{
                width: "100%",
                padding: "6px 14px",
                borderRadius: "6px",
                border: "1px solid rgba(0,0,0,0.2)",
                outline: "none",
                fontSize: "14px",
                fontFamily: "'Geist',sans-serif",
                background: "#fff",
              }}
              placeholder="Focus ring: #0070F3"
            />
          </div>
        </div>
      </div>
    </BrandSection>
  );
}
