import BrandSection from "./BrandSection";

export default function GoogleSection({ active }: { active: boolean }) {
  return (
    <BrandSection
      id="google"
      active={active}
      catalog="SPECIMEN 05 / MATERIAL 3"
      title="Google"
      tagline="动态取色与圆润形态融合 - Material You 随用户壁纸自适应生成专属配色，药丸形按钮 + 12dp 卡片"
    >
      {/* Specimen bar */}
      <div className="specimen-bar">
        <div>
          <div className="spec-label">Primary Button</div>
          <div
            className="spec-demo-btn"
            style={{
              background: "#6750A4",
              color: "#fff",
              borderRadius: "999px",
              fontFamily: "'Google Sans', Roboto, sans-serif",
            }}
          >
            确认
          </div>
        </div>
        <div>
          <div className="spec-label">Body Text</div>
          <div
            className="spec-demo-text"
            style={{ fontFamily: "'Google Sans Text', 'Google Sans', Roboto, sans-serif", color: "#1D1B20" }}
          >
            Google Sans Text - 正文，行高 1.5，16sp
          </div>
        </div>
        <div>
          <div className="spec-label">Brand Color</div>
          <div className="spec-swatch" style={{ background: "#6750A4" }} />
        </div>
      </div>

      {/* Typography */}
      <div className="design-block">
        <h3>Typography</h3>
        <div
          className="demo-card"
          style={{ background: "#F3EDF7", borderRadius: "12px", border: "1px solid #CAC4D0" }}
        >
          <p
            style={{
              fontFamily: "'Google Sans', Roboto, sans-serif",
              fontWeight: 400,
              fontSize: "28px",
              margin: "0 0 6px",
              color: "#1D1B20",
            }}
          >
            Google Sans - Display
          </p>
          <p
            style={{
              fontFamily: "'Google Sans', Roboto, sans-serif",
              fontWeight: 500,
              fontSize: "18px",
              margin: "0 0 4px",
              color: "#1D1B20",
            }}
          >
            Google Sans - Title Medium
          </p>
          <p
            style={{
              fontFamily: "'Google Sans Text', Roboto, sans-serif",
              fontSize: "15px",
              lineHeight: 1.5,
              margin: "0 0 4px",
              color: "#49454F",
            }}
          >
            Google Sans Text - Body Large
          </p>
          <p
            style={{
              fontFamily: "'Roboto Mono', monospace",
              fontSize: "13px",
              margin: 0,
              color: "#79747E",
            }}
          >
            Roboto Mono - 代码 / 数据
          </p>
        </div>
      </div>

      {/* Color roles */}
      <div className="design-block">
        <h3>Color Roles</h3>
        <div className="demo-grid">
          <div className="demo-swatch" style={{ background: "#FEF7FF" }}>
            <p className="sw-name" style={{ color: "#1D1B20" }}>surface</p>
            <p className="sw-val" style={{ color: "#79747E" }}>#FEF7FF</p>
          </div>
          <div className="demo-swatch" style={{ background: "#F3EDF7" }}>
            <p className="sw-name" style={{ color: "#1D1B20" }}>surface-container</p>
            <p className="sw-val" style={{ color: "#79747E" }}>#F3EDF7</p>
          </div>
          <div className="demo-swatch" style={{ background: "#6750A4" }}>
            <p className="sw-name" style={{ color: "#fff" }}>primary</p>
            <p className="sw-val" style={{ color: "rgba(255,255,255,0.7)" }}>#6750A4</p>
          </div>
          <div className="demo-swatch" style={{ background: "#EADDFF" }}>
            <p className="sw-name" style={{ color: "#21005D" }}>primary-container</p>
            <p className="sw-val" style={{ color: "#21005D" }}>#EADDFF</p>
          </div>
          <div className="demo-swatch" style={{ background: "#625B71" }}>
            <p className="sw-name" style={{ color: "#fff" }}>secondary</p>
            <p className="sw-val" style={{ color: "rgba(255,255,255,0.7)" }}>#625B71</p>
          </div>
          <div className="demo-swatch" style={{ background: "#7D5260" }}>
            <p className="sw-name" style={{ color: "#fff" }}>tertiary</p>
            <p className="sw-val" style={{ color: "rgba(255,255,255,0.7)" }}>#7D5260</p>
          </div>
          <div className="demo-swatch" style={{ background: "#B3261E" }}>
            <p className="sw-name" style={{ color: "#fff" }}>error</p>
            <p className="sw-val" style={{ color: "rgba(255,255,255,0.7)" }}>#B3261E</p>
          </div>
          <div className="demo-swatch" style={{ background: "#79747E" }}>
            <p className="sw-name" style={{ color: "#fff" }}>outline</p>
            <p className="sw-val" style={{ color: "rgba(255,255,255,0.7)" }}>#79747E</p>
          </div>
        </div>
      </div>

      {/* Dynamic color (tone system) */}
      <div className="design-block">
        <h3>Material You 动态取色（Tone 阶梯）</h3>
        <div
          className="demo-card"
          style={{ background: "#F3EDF7", borderRadius: "12px", border: "1px solid #CAC4D0" }}
        >
          <p style={{ fontSize: "12px", color: "#49454F", marginBottom: "10px" }}>
            以 seed #6750A4 为源，HCT 色彩空间生成 primary 调色板 tone 0-100
          </p>
          <div style={{ display: "flex", gap: "2px", flexWrap: "wrap" }}>
            {[
              { tone: "100", hex: "#FFFFFF" },
              { tone: "90", hex: "#EADDFF" },
              { tone: "80", hex: "#D0BCFF" },
              { tone: "60", hex: "#9A82DB" },
              { tone: "40", hex: "#6750A4" },
              { tone: "30", hex: "#4F378B" },
              { tone: "20", hex: "#381E72" },
              { tone: "10", hex: "#21005D" },
              { tone: "0", hex: "#000000" },
            ].map((s) => (
              <div key={s.tone} style={{ textAlign: "center" }}>
                <div
                  style={{
                    width: "52px",
                    height: "52px",
                    background: s.hex,
                    border: "1px solid #CAC4D0",
                    borderRadius: "4px",
                  }}
                />
                <span style={{ fontFamily: "'Roboto Mono',monospace", fontSize: "9px", color: "#79747E" }}>
                  {s.tone}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Shape scale */}
      <div className="design-block">
        <h3>Shape Scale（圆角阶梯）</h3>
        <div className="demo-radius-row">
          {[
            { r: "4px", label: "xs" },
            { r: "8px", label: "s" },
            { r: "12px", label: "m" },
            { r: "16px", label: "l" },
            { r: "28px", label: "xl" },
            { r: "999px", label: "full" },
          ].map((item) => (
            <div className="demo-radius-item" key={item.label}>
              <div style={{ borderRadius: item.r, background: "#F3EDF7", border: "1px solid #CAC4D0" }} />
              <span>{item.label}</span>
            </div>
          ))}
        </div>
        <p style={{ fontSize: "12px", color: "var(--d-text-3)", marginTop: "8px" }}>
          按钮用 full（StadiumBorder 药丸形），卡片 12dp
        </p>
      </div>

      {/* Elevation */}
      <div className="design-block">
        <h3>Elevation（高度层级）</h3>
        <div className="demo-radius-row">
          {[
            { dp: "0", shadow: "none" },
            { dp: "1", shadow: "0 1px 2px rgba(0,0,0,0.30), 0 1px 3px 1px rgba(0,0,0,0.15)" },
            { dp: "3", shadow: "0 1px 3px rgba(0,0,0,0.26), 0 4px 8px 3px rgba(0,0,0,0.15)" },
            { dp: "6", shadow: "0 3px 6px rgba(0,0,0,0.28), 0 10px 14px 4px rgba(0,0,0,0.15)" },
          ].map((e) => (
            <div className="demo-radius-item" key={e.dp}>
              <div
                style={{
                  width: "56px",
                  height: "56px",
                  background: "#FFFFFF",
                  borderRadius: "12px",
                  boxShadow: e.shadow,
                  border: "1px solid #CAC4D0",
                }}
              />
              <span>L{e.dp}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Components */}
      <div className="design-block">
        <h3>Components</h3>
        <div
          className="demo-card"
          style={{ background: "#F3EDF7", borderRadius: "12px", border: "1px solid #CAC4D0", padding: "20px" }}
        >
          <div className="demo-btn-row" style={{ marginBottom: "16px" }}>
            <span
              className="demo-btn"
              style={{
                background: "#6750A4",
                color: "#fff",
                borderRadius: "999px",
                fontFamily: "'Google Sans', Roboto, sans-serif",
              }}
            >
              Filled
            </span>
            <span
              className="demo-btn"
              style={{
                background: "#EADDFF",
                color: "#21005D",
                borderRadius: "999px",
                fontFamily: "'Google Sans', Roboto, sans-serif",
              }}
            >
              Tonal
            </span>
            <span
              className="demo-btn"
              style={{
                background: "transparent",
                color: "#6750A4",
                border: "1px solid #79747E",
                borderRadius: "999px",
                fontFamily: "'Google Sans', Roboto, sans-serif",
              }}
            >
              Outlined
            </span>
            <span
              className="demo-btn"
              style={{
                background: "transparent",
                color: "#6750A4",
                borderRadius: "999px",
                fontFamily: "'Google Sans', Roboto, sans-serif",
              }}
            >
              Text
            </span>
          </div>
          <div
            style={{
              background: "#FFFFFF",
              borderRadius: "12px",
              padding: "14px 16px",
              fontFamily: "'Google Sans Text', Roboto, sans-serif",
              fontSize: "14px",
              color: "#1D1B20",
              boxShadow: "0 1px 2px rgba(0,0,0,0.30), 0 1px 3px 1px rgba(0,0,0,0.15)",
            }}
          >
            Card - 1dp elevation，圆角 12dp
          </div>
        </div>
      </div>
    </BrandSection>
  );
}
