import BrandSection from "./BrandSection";

export default function AppleSection({ active }: { active: boolean }) {
  return (
    <BrandSection
      id="apple"
      active={active}
      catalog="SPECIMEN 04 / APPLE"
      title="Apple"
      tagline="SF Pro 双族分工 - Apple Blue 品牌色，毛玻璃导航栏，胶囊形按钮，细腻灰度阶梯"
    >
      {/* Specimen bar (box-shadow handled by #section-apple CSS) */}
      <div className="specimen-bar">
        <div>
          <div className="spec-label">Primary Button</div>
          <div
            className="spec-demo-btn"
            style={{
              background: "#0071E3",
              color: "#fff",
              borderRadius: "999px",
              fontFamily: "'SF Pro Text',sans-serif",
              fontWeight: 400,
            }}
          >
            购买
          </div>
        </div>
        <div>
          <div className="spec-label">Body Text</div>
          <div
            className="spec-demo-text"
            style={{ fontFamily: "'SF Pro Text',sans-serif", color: "#1D1D1F" }}
          >
            SF Pro Text - 正文 17px，行高 1.47
          </div>
        </div>
        <div>
          <div className="spec-label">Brand Color</div>
          <div className="spec-swatch" style={{ background: "#0071E3" }} />
        </div>
      </div>

      {/* Typography */}
      <div className="design-block">
        <h3>Typography</h3>
        <div
          className="demo-card"
          style={{
            background: "#F5F5F7",
            borderRadius: "12px",
            border: "1px solid #D2D2D7",
            boxShadow: "0 4px 24px rgba(0,0,0,0.04)",
          }}
        >
          <p
            style={{
              fontFamily: "'SF Pro Display',sans-serif",
              fontWeight: 600,
              fontSize: "28px",
              margin: "0 0 6px",
              color: "#1D1D1F",
              letterSpacing: "-0.01em",
            }}
          >
            SF Pro Display - 标题
          </p>
          <p
            style={{
              fontFamily: "'SF Pro Display',sans-serif",
              fontWeight: 500,
              fontSize: "18px",
              margin: "0 0 4px",
              color: "#1D1D1F",
            }}
          >
            SF Pro Display Medium - 章节标题
          </p>
          <p
            style={{
              fontFamily: "'SF Pro Text',sans-serif",
              fontWeight: 400,
              fontSize: "15px",
              margin: "0 0 4px",
              color: "#6E6E73",
            }}
          >
            SF Pro Text - 正文，行高 1.47
          </p>
          <p
            style={{
              fontFamily: "'SF Mono',monospace",
              fontSize: "13px",
              margin: 0,
              color: "#86868B",
            }}
          >
            SF Mono - 代码 / 数据
          </p>
        </div>
      </div>

      {/* Colors */}
      <div className="design-block">
        <h3>Color Roles</h3>
        <div className="demo-grid">
          <div className="demo-swatch" style={{ background: "#fff", border: "1px solid #D2D2D7" }}>
            <p className="sw-name" style={{ color: "#1D1D1F" }}>surface-0</p>
            <p className="sw-val" style={{ color: "#86868B" }}>#FFFFFF</p>
          </div>
          <div className="demo-swatch" style={{ background: "#F5F5F7" }}>
            <p className="sw-name" style={{ color: "#1D1D1F" }}>surface-1</p>
            <p className="sw-val" style={{ color: "#86868B" }}>#F5F5F7</p>
          </div>
          <div className="demo-swatch" style={{ background: "#0071E3" }}>
            <p className="sw-name" style={{ color: "#fff" }}>blue</p>
            <p className="sw-val" style={{ color: "rgba(255,255,255,0.7)" }}>#0071E3</p>
          </div>
          <div className="demo-swatch" style={{ background: "#1D1D1F" }}>
            <p className="sw-name" style={{ color: "#fff" }}>label</p>
            <p className="sw-val" style={{ color: "rgba(255,255,255,0.5)" }}>#1D1D1F</p>
          </div>
          <div className="demo-swatch" style={{ background: "#86868B" }}>
            <p className="sw-name" style={{ color: "#fff" }}>secondary</p>
            <p className="sw-val" style={{ color: "rgba(255,255,255,0.7)" }}>#86868B</p>
          </div>
          <div className="demo-swatch" style={{ background: "#E30000" }}>
            <p className="sw-name" style={{ color: "#fff" }}>red</p>
            <p className="sw-val" style={{ color: "rgba(255,255,255,0.7)" }}>#E30000</p>
          </div>
          <div className="demo-swatch" style={{ background: "#03A10E" }}>
            <p className="sw-name" style={{ color: "#fff" }}>green</p>
            <p className="sw-val" style={{ color: "rgba(255,255,255,0.7)" }}>#03A10E</p>
          </div>
          <div className="demo-swatch" style={{ background: "#AF1E2D" }}>
            <p className="sw-name" style={{ color: "#fff" }}>Product(RED)</p>
            <p className="sw-val" style={{ color: "rgba(255,255,255,0.7)" }}>#AF1E2D</p>
          </div>
        </div>
      </div>

      {/* Radius */}
      <div className="design-block">
        <h3>Radius</h3>
        <div className="demo-radius-row">
          {[
            { r: "5px", label: "5" },
            { r: "8px", label: "8" },
            { r: "10px", label: "10" },
            { r: "12px", label: "12" },
            { r: "999px", label: "pill" },
          ].map((item) => (
            <div className="demo-radius-item" key={item.label}>
              <div
                style={{
                  borderRadius: item.r,
                  background: "#F5F5F7",
                  border: "1px solid #D2D2D7",
                }}
              />
              <span>{item.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Font weights */}
      <div className="design-block">
        <h3>Font Weights</h3>
        <div
          className="demo-card"
          style={{
            background: "#F5F5F7",
            borderRadius: "12px",
            border: "1px solid #D2D2D7",
            display: "flex",
            flexDirection: "column",
            gap: "6px",
          }}
        >
          <div className="demo-type-row" style={{ borderColor: "#D2D2D7" }}>
            <span className="dt-label">400</span>
            <span style={{ fontFamily: "'SF Pro Text',sans-serif", fontSize: "15px", color: "#1D1D1F" }}>
              Regular - 正文默认
            </span>
          </div>
          <div className="demo-type-row" style={{ borderColor: "#D2D2D7" }}>
            <span className="dt-label">500</span>
            <span style={{ fontFamily: "'SF Pro Text',sans-serif", fontSize: "15px", fontWeight: 500, color: "#1D1D1F" }}>
              Medium - 次级强调
            </span>
          </div>
          <div className="demo-type-row" style={{ borderColor: "#D2D2D7" }}>
            <span className="dt-label">600</span>
            <span style={{ fontFamily: "'SF Pro Display',sans-serif", fontSize: "15px", fontWeight: 600, color: "#1D1D1F" }}>
              Semibold - 标题首选
            </span>
          </div>
          <div className="demo-type-row">
            <span className="dt-label">700</span>
            <span style={{ fontFamily: "'SF Pro Display',sans-serif", fontSize: "15px", fontWeight: 700, color: "#1D1D1F" }}>
              Bold - 强调标题
            </span>
          </div>
        </div>
      </div>

      {/* Components */}
      <div className="design-block">
        <h3>Components</h3>
        <div
          className="demo-card"
          style={{
            background: "#F5F5F7",
            borderRadius: "12px",
            border: "1px solid #D2D2D7",
            padding: "20px",
            boxShadow: "0 4px 24px rgba(0,0,0,0.04)",
          }}
        >
          <div className="demo-btn-row" style={{ marginBottom: "16px" }}>
            <span
              className="demo-btn"
              style={{
                background: "#0071E3",
                color: "#fff",
                borderRadius: "999px",
                fontFamily: "'SF Pro Text',sans-serif",
              }}
            >
              购买
            </span>
            <span
              className="demo-btn"
              style={{
                background: "transparent",
                color: "#0071E3",
                borderRadius: "999px",
                fontFamily: "'SF Pro Text',sans-serif",
              }}
            >
              了解更多 ›
            </span>
            <span
              className="demo-btn"
              style={{
                background: "#1D1D1F",
                color: "#fff",
                borderRadius: "999px",
                fontFamily: "'SF Pro Text',sans-serif",
              }}
            >
              深色按钮
            </span>
          </div>
          {/* Apple nav bar demo */}
          <div
            style={{
              background: "rgba(0,0,0,0.8)",
              backdropFilter: "saturate(180%) blur(20px)",
              WebkitBackdropFilter: "saturate(180%) blur(20px)",
              borderRadius: "8px",
              padding: "0 22px",
              height: "44px",
              display: "flex",
              alignItems: "center",
              gap: "20px",
            }}
          >
            <span style={{ color: "#F5F5F7", fontWeight: 600, fontSize: "16px" }} />
            <span style={{ color: "rgba(245,245,247,0.8)", fontSize: "12px" }}>Store</span>
            <span style={{ color: "rgba(245,245,247,0.8)", fontSize: "12px" }}>Mac</span>
            <span style={{ color: "rgba(245,245,247,0.8)", fontSize: "12px" }}>iPad</span>
            <span style={{ color: "rgba(245,245,247,0.8)", fontSize: "12px" }}>iPhone</span>
            <span style={{ color: "rgba(245,245,247,0.8)", fontSize: "12px", marginLeft: "auto" }}>
              <i className="ti ti-search" style={{ fontSize: "14px" }} aria-hidden="true" />
            </span>
            <span style={{ color: "rgba(245,245,247,0.8)", fontSize: "12px" }}>
              <i className="ti ti-shopping-bag" style={{ fontSize: "14px" }} aria-hidden="true" />
            </span>
          </div>
          <p
            style={{
              fontFamily: "'JetBrains Mono',monospace",
              fontSize: "10px",
              color: "#86868B",
              marginTop: "8px",
            }}
          >
            backdrop-filter: saturate(180%) blur(20px)
          </p>
        </div>
      </div>
    </BrandSection>
  );
}
