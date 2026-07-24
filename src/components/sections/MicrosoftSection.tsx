import BrandSection from "./BrandSection";

export default function MicrosoftSection({ active }: { active: boolean }) {
  return (
    <BrandSection
      id="microsoft"
      active={active}
      catalog="SPECIMEN 06 / FLUENT 2"
      title="Microsoft"
      tagline="Mica/Acrylic 半透明材质营造层次深度 - Segoe UI Variable 可变字体，4px 控件圆角，双层柔和阴影"
    >
      {/* Specimen bar */}
      <div className="specimen-bar">
        <div>
          <div className="spec-label">Primary Button</div>
          <div
            className="spec-demo-btn"
            style={{
              background: "#0F6CBD",
              color: "#fff",
              borderRadius: "4px",
              fontFamily: "'Segoe UI Variable', 'Segoe UI', sans-serif",
            }}
          >
            提交
          </div>
        </div>
        <div>
          <div className="spec-label">Body Text</div>
          <div
            className="spec-demo-text"
            style={{ fontFamily: "'Segoe UI Variable', 'Segoe UI', sans-serif", color: "#242424" }}
          >
            Segoe UI Variable - 正文，行高 1.5，14px
          </div>
        </div>
        <div>
          <div className="spec-label">Brand Color</div>
          <div className="spec-swatch" style={{ background: "#0F6CBD" }} />
        </div>
      </div>

      {/* Typography */}
      <div className="design-block">
        <h3>Typography</h3>
        <div
          className="demo-card"
          style={{ background: "#FFFFFF", borderRadius: "8px", border: "1px solid #E0E0E0" }}
        >
          <p style={{ fontFamily: "'Segoe UI Variable',sans-serif", fontWeight: 600, fontSize: "28px", margin: "0 0 6px", color: "#242424" }}>
            Segoe UI Variable - Display
          </p>
          <p style={{ fontFamily: "'Segoe UI Variable',sans-serif", fontWeight: 600, fontSize: "18px", margin: "0 0 4px", color: "#242424" }}>
            Segoe UI Variable - Subtitle
          </p>
          <p style={{ fontFamily: "'Segoe UI Variable',sans-serif", fontSize: "15px", lineHeight: 1.5, margin: "0 0 4px", color: "#424242" }}>
            Segoe UI Variable - Body，Semibold 为主导字重
          </p>
          <p style={{ fontFamily: "Consolas,'Courier New',monospace", fontSize: "13px", margin: 0, color: "#616161" }}>
            Consolas - 代码 / 数据
          </p>
        </div>
      </div>

      {/* Color roles */}
      <div className="design-block">
        <h3>Color Roles</h3>
        <div className="demo-grid">
          <div className="demo-swatch" style={{ background: "#FAFAFA", border: "1px solid #E0E0E0" }}>
            <p className="sw-name" style={{ color: "#242424" }}>background</p>
            <p className="sw-val" style={{ color: "#616161" }}>#FAFAFA</p>
          </div>
          <div className="demo-swatch" style={{ background: "#FFFFFF", border: "1px solid #E0E0E0" }}>
            <p className="sw-name" style={{ color: "#242424" }}>surface</p>
            <p className="sw-val" style={{ color: "#616161" }}>#FFFFFF</p>
          </div>
          <div className="demo-swatch" style={{ background: "#0F6CBD" }}>
            <p className="sw-name" style={{ color: "#fff" }}>brand</p>
            <p className="sw-val" style={{ color: "rgba(255,255,255,0.7)" }}>#0F6CBD</p>
          </div>
          <div className="demo-swatch" style={{ background: "#115EA3" }}>
            <p className="sw-name" style={{ color: "#fff" }}>brand-hover</p>
            <p className="sw-val" style={{ color: "rgba(255,255,255,0.7)" }}>#115EA3</p>
          </div>
          <div className="demo-swatch" style={{ background: "#E0E0E0" }}>
            <p className="sw-name" style={{ color: "#242424" }}>stroke-subtle</p>
            <p className="sw-val" style={{ color: "#616161" }}>#E0E0E0</p>
          </div>
          <div className="demo-swatch" style={{ background: "#D1D1D1" }}>
            <p className="sw-name" style={{ color: "#242424" }}>stroke-1</p>
            <p className="sw-val" style={{ color: "#616161" }}>#D1D1D1</p>
          </div>
          <div className="demo-swatch" style={{ background: "#242424" }}>
            <p className="sw-name" style={{ color: "#fff" }}>foreground</p>
            <p className="sw-val" style={{ color: "rgba(255,255,255,0.7)" }}>#242424</p>
          </div>
          <div className="demo-swatch" style={{ background: "#BDBDBD" }}>
            <p className="sw-name" style={{ color: "#242424" }}>disabled</p>
            <p className="sw-val" style={{ color: "#616161" }}>#BDBDBD</p>
          </div>
        </div>
      </div>

      {/* Acrylic / Mica material */}
      <div className="design-block">
        <h3>Acrylic 材质（磨砂玻璃）</h3>
        <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
          <div
            style={{
              flex: 1,
              minWidth: "200px",
              padding: "20px",
              borderRadius: "8px",
              background:
                "linear-gradient(135deg, #0F6CBD 0%, #6750A4 40%, #D97757 70%, #1DB954 100%)",
            }}
          >
            <div
              style={{
                padding: "14px 16px",
                borderRadius: "6px",
                background: "rgba(252,252,252,0.8)",
                backdropFilter: "blur(40px) saturate(125%)",
                WebkitBackdropFilter: "blur(40px) saturate(125%)",
                fontFamily: "'Segoe UI Variable',sans-serif",
                fontSize: "14px",
                color: "#242424",
              }}
            >
              Acrylic 浮层 - tint #FCFCFC，blur(40px)
            </div>
          </div>
          <div
            style={{
              flex: 1,
              minWidth: "200px",
              padding: "20px",
              borderRadius: "8px",
              background:
                "linear-gradient(135deg, #0F6CBD 0%, #6750A4 40%, #D97757 70%, #1DB954 100%)",
            }}
          >
            <div
              style={{
                padding: "14px 16px",
                borderRadius: "6px",
                background: "rgba(255,255,255,0.5)",
                backdropFilter: "saturate(180%) blur(30px)",
                WebkitBackdropFilter: "saturate(180%) blur(30px)",
                fontFamily: "'Segoe UI Variable',sans-serif",
                fontSize: "14px",
                color: "#242424",
              }}
            >
              Mica 内容层 - rgba(255,255,255,0.5)
            </div>
          </div>
        </div>
      </div>

      {/* Elevation (dual shadow) */}
      <div className="design-block">
        <h3>Elevation（双层阴影）</h3>
        <div className="demo-radius-row">
          {[
            { dp: "2", shadow: "0 0 2px rgba(0,0,0,0.12), 0 1px 2px rgba(0,0,0,0.14)" },
            { dp: "4", shadow: "0 0 2px rgba(0,0,0,0.12), 0 2px 4px rgba(0,0,0,0.14)" },
            { dp: "8", shadow: "0 0 2px rgba(0,0,0,0.12), 0 4px 8px rgba(0,0,0,0.14)" },
            { dp: "16", shadow: "0 0 2px rgba(0,0,0,0.12), 0 8px 16px rgba(0,0,0,0.14)" },
            { dp: "28", shadow: "0 0 8px rgba(0,0,0,0.12), 0 14px 28px rgba(0,0,0,0.14)" },
          ].map((e) => (
            <div className="demo-radius-item" key={e.dp}>
              <div
                style={{
                  width: "56px",
                  height: "56px",
                  background: "#FFFFFF",
                  borderRadius: "8px",
                  boxShadow: e.shadow,
                  border: "1px solid #E0E0E0",
                }}
              />
              <span>{e.dp}</span>
            </div>
          ))}
        </div>
        <p style={{ fontSize: "12px", color: "var(--d-text-3)", marginTop: "8px" }}>
          ambient + key 双层阴影，ambient rgba(0,0,0,0.12) / key rgba(0,0,0,0.14)
        </p>
      </div>

      {/* Radius scale */}
      <div className="design-block">
        <h3>Corner Radius（圆角阶梯）</h3>
        <div className="demo-radius-row">
          {[
            { r: "2px", label: "s" },
            { r: "4px", label: "m" },
            { r: "6px", label: "l" },
            { r: "8px", label: "xl" },
            { r: "12px", label: "2xl" },
            { r: "16px", label: "3xl" },
          ].map((item) => (
            <div className="demo-radius-item" key={item.label}>
              <div style={{ borderRadius: item.r, background: "#FFFFFF", border: "1px solid #E0E0E0" }} />
              <span>{item.label}</span>
            </div>
          ))}
        </div>
        <p style={{ fontSize: "12px", color: "var(--d-text-3)", marginTop: "8px" }}>
          控件默认 4px (medium)，卡片 8px (xlarge)
        </p>
      </div>

      {/* Components */}
      <div className="design-block">
        <h3>Components</h3>
        <div
          className="demo-card"
          style={{ background: "#FFFFFF", borderRadius: "8px", border: "1px solid #E0E0E0", padding: "20px" }}
        >
          <div className="demo-btn-row" style={{ marginBottom: "16px" }}>
            <span
              className="demo-btn"
              style={{ background: "#0F6CBD", color: "#fff", borderRadius: "4px", fontFamily: "'Segoe UI Variable',sans-serif" }}
            >
              Accent
            </span>
            <span
              className="demo-btn"
              style={{ background: "#F3F3F3", color: "#242424", border: "1px solid #E0E0E0", borderRadius: "4px", fontFamily: "'Segoe UI Variable',sans-serif" }}
            >
              Standard
            </span>
            <span
              className="demo-btn"
              style={{ background: "transparent", color: "#0F6CBD", borderRadius: "4px", fontFamily: "'Segoe UI Variable',sans-serif" }}
            >
              Subtle
            </span>
          </div>
          <div
            style={{
              background: "#FFFFFF",
              borderRadius: "8px",
              padding: "14px 16px",
              fontFamily: "'Segoe UI Variable',sans-serif",
              fontSize: "14px",
              color: "#242424",
              boxShadow: "0 0 2px rgba(0,0,0,0.12), 0 4px 8px rgba(0,0,0,0.14)",
            }}
          >
            Card - 8px 圆角，shadow8 双层阴影
          </div>
        </div>
      </div>
    </BrandSection>
  );
}
