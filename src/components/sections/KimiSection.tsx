import BrandSection from "./BrandSection";

export default function KimiSection({ active }: { active: boolean }) {
  return (
    <BrandSection
      id="kimi"
      active={active}
      catalog="SPECIMEN 02 / MOONSHOT AI"
      title="Kimi"
      tagline="纯黑暗色优先 - 玻璃态输入框，白色透明度阶梯，胶囊形按钮，M PLUS 1 + MiSans 字体"
    >
      {/* Specimen bar (dark bg / label color handled by #section-kimi CSS) */}
      <div className="specimen-bar">
        <div>
          <div className="spec-label">Primary Button</div>
          <div
            className="spec-demo-btn"
            style={{
              background: "#fff",
              color: "#000",
              borderRadius: "999px",
              fontFamily: "'MiSans',sans-serif",
              fontWeight: 500,
            }}
          >
            开始使用
          </div>
        </div>
        <div>
          <div className="spec-label">Body Text</div>
          <div
            className="spec-demo-text"
            style={{
              fontFamily: "'MiSans',sans-serif",
              color: "rgba(255,255,255,0.84)",
            }}
          >
            MiSans - 正文，行高 1.52，字间距 0.00938em
          </div>
        </div>
        <div>
          <div className="spec-label">Brand Color</div>
          <div
            className="spec-swatch"
            style={{ background: "#fff", border: "1px solid rgba(255,255,255,0.2)" }}
          />
        </div>
      </div>

      {/* Typography */}
      <div className="design-block">
        <h3>Typography</h3>
        <div
          className="demo-card"
          style={{
            background: "#121212",
            borderRadius: "12px",
            border: "0.5px solid rgba(255,255,255,0.12)",
          }}
        >
          <p
            style={{
              fontFamily: "'M PLUS 1',sans-serif",
              fontWeight: 500,
              fontSize: "28px",
              margin: "0 0 6px",
              color: "#fff",
            }}
          >
            M PLUS 1 - 展示标题
          </p>
          <p
            style={{
              fontFamily: "'M PLUS 1',sans-serif",
              fontWeight: 500,
              fontSize: "18px",
              margin: "0 0 4px",
              color: "#fff",
            }}
          >
            M PLUS 1 - 界面标题
          </p>
          <p
            style={{
              fontFamily: "'MiSans',sans-serif",
              fontSize: "15px",
              lineHeight: 1.52,
              margin: "0 0 4px",
              color: "rgba(255,255,255,0.84)",
            }}
          >
            MiSans - 正文，行高 1.52
          </p>
          <p
            style={{
              fontFamily: "'JetBrains Mono',monospace",
              fontSize: "13px",
              margin: 0,
              color: "rgba(255,255,255,0.42)",
            }}
          >
            JetBrains Mono - 代码 / 数据
          </p>
        </div>
      </div>

      {/* Colors */}
      <div className="design-block">
        <h3>Color Roles</h3>
        <div className="demo-grid">
          <div
            className="demo-swatch"
            style={{ background: "#000", border: "0.5px solid rgba(255,255,255,0.12)" }}
          >
            <p className="sw-name" style={{ color: "#fff" }}>surface-0</p>
            <p className="sw-val" style={{ color: "rgba(255,255,255,0.42)" }}>#000</p>
          </div>
          <div className="demo-swatch" style={{ background: "#121212" }}>
            <p className="sw-name" style={{ color: "#fff" }}>surface-1</p>
            <p className="sw-val" style={{ color: "rgba(255,255,255,0.42)" }}>#121212</p>
          </div>
          <div className="demo-swatch" style={{ background: "#1F1F1F" }}>
            <p className="sw-name" style={{ color: "#fff" }}>surface-2</p>
            <p className="sw-val" style={{ color: "rgba(255,255,255,0.42)" }}>#1F1F1F</p>
          </div>
          <div
            className="demo-swatch"
            style={{ background: "rgba(51,51,51,0.5)", backdropFilter: "blur(12px)" }}
          >
            <p className="sw-name" style={{ color: "#fff" }}>glass</p>
            <p className="sw-val" style={{ color: "rgba(255,255,255,0.42)" }}>blur(23px)</p>
          </div>
          <div className="demo-swatch" style={{ background: "#fff" }}>
            <p className="sw-name" style={{ color: "#000" }}>brand</p>
            <p className="sw-val" style={{ color: "#555" }}>#FFFFFF</p>
          </div>
          <div className="demo-swatch" style={{ background: "rgba(74,222,128,0.12)" }}>
            <p className="sw-name" style={{ color: "#4ADE80" }}>success</p>
            <p className="sw-val" style={{ color: "#4ADE80" }}>#4ADE80</p>
          </div>
          <div className="demo-swatch" style={{ background: "rgba(251,191,36,0.12)" }}>
            <p className="sw-name" style={{ color: "#FBBF24" }}>warning</p>
            <p className="sw-val" style={{ color: "#FBBF24" }}>#FBBF24</p>
          </div>
          <div className="demo-swatch" style={{ background: "rgba(248,113,113,0.12)" }}>
            <p className="sw-name" style={{ color: "#F87171" }}>danger</p>
            <p className="sw-val" style={{ color: "#F87171" }}>#F87171</p>
          </div>
        </div>
      </div>

      {/* Text opacity */}
      <div className="design-block">
        <h3>Text Opacity Steps</h3>
        <div
          className="demo-card"
          style={{
            background: "#121212",
            borderRadius: "12px",
            border: "0.5px solid rgba(255,255,255,0.12)",
            display: "flex",
            flexDirection: "column",
            gap: "6px",
          }}
        >
          {[
            { pct: "100%", color: "#fff", label: "Primary - 标题" },
            { pct: "84%", color: "rgba(255,255,255,0.84)", label: "Secondary - 正文" },
            { pct: "56%", color: "rgba(255,255,255,0.56)", label: "Tertiary - 次要菜单" },
            { pct: "42%", color: "rgba(255,255,255,0.42)", label: "Muted - 占位符" },
            { pct: "35%", color: "rgba(255,255,255,0.35)", label: "Disabled - 版权" },
          ].map((step) => (
            <div key={step.pct} style={{ display: "flex", gap: "12px", alignItems: "center" }}>
              <span
                style={{
                  fontFamily: "'JetBrains Mono',monospace",
                  fontSize: "10px",
                  color: "rgba(255,255,255,0.42)",
                  width: "50px",
                }}
              >
                {step.pct}
              </span>
              <span style={{ color: step.color, fontSize: "14px" }}>{step.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Radius */}
      <div className="design-block">
        <h3>Radius</h3>
        <div className="demo-radius-row">
          {[
            { r: "6px", label: "6" },
            { r: "12px", label: "12" },
            { r: "16px", label: "16" },
            { r: "24px", label: "24" },
            { r: "999px", label: "pill" },
          ].map((item) => (
            <div className="demo-radius-item" key={item.label}>
              <div
                style={{
                  borderRadius: item.r,
                  background: "#121212",
                  border: "0.5px solid rgba(255,255,255,0.12)",
                }}
              />
              <span>{item.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Components */}
      <div className="design-block">
        <h3>Components</h3>
        <div
          className="demo-card"
          style={{
            background: "#121212",
            borderRadius: "12px",
            border: "0.5px solid rgba(255,255,255,0.12)",
            padding: "20px",
          }}
        >
          <div className="demo-btn-row" style={{ marginBottom: "16px" }}>
            <span
              className="demo-btn"
              style={{
                background: "#fff",
                color: "#000",
                borderRadius: "999px",
                fontFamily: "'MiSans',sans-serif",
                fontWeight: 500,
              }}
            >
              开始使用
            </span>
            <span
              className="demo-btn"
              style={{
                background: "transparent",
                color: "rgba(255,255,255,0.56)",
                border: "1px solid rgba(255,255,255,0.42)",
                borderRadius: "999px",
                fontFamily: "'MiSans',sans-serif",
              }}
            >
              了解更多
            </span>
          </div>
          <div
            style={{
              background: "rgba(51,51,51,0.3)",
              backdropFilter: "blur(23px) brightness(0.6)",
              borderRadius: "24px",
              padding: "18px 12px 12px",
              border: "1px solid transparent",
              boxShadow:
                "inset 1px 1px 0 -0.5px #333,inset -1px -1px 0 -0.5px #262626,inset 1px 1px 0.5px -1px rgba(255,255,255,0.15),inset 0 0 11px rgba(255,255,255,0.04)",
            }}
          >
            <div
              style={{
                color: "rgba(255,255,255,0.42)",
                fontSize: "15px",
                fontFamily: "'MiSans',sans-serif",
                lineHeight: "36px",
              }}
            >
              输入消息或 @ 选择文件
            </div>
            <div style={{ display: "flex", justifyContent: "flex-end", marginTop: "8px" }}>
              <div
                style={{
                  width: "36px",
                  height: "36px",
                  borderRadius: "23.5px",
                  background: "rgba(255,255,255,0.18)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <i
                  className="ti ti-arrow-up"
                  style={{ color: "rgba(255,255,255,0.56)", fontSize: "14px" }}
                  aria-hidden="true"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Motion */}
      <div className="design-block">
        <h3>Motion</h3>
        <div className="demo-easing-row">
          {[
            {
              name: "reveal",
              d: "M0,40 C19.2,40 28.8,1 120,0",
              val: "cubic-bezier(0.16, 1, 0.3, 1) · 0.9s",
            },
            {
              name: "smooth",
              d: "M0,40 C26.4,40 43.2,1 120,0",
              val: "cubic-bezier(0.22, 1, 0.36, 1) · 0.2s",
            },
            {
              name: "bounce",
              d: "M0,40 C40.8,-18.72 79.2,1 120,0",
              val: "cubic-bezier(0.34, 1.56, 0.64, 1) · 0.25s",
            },
          ].map((item) => (
            <div className="demo-easing-item" key={item.name}>
              <div className="de-curve">
                <svg viewBox="0 0 120 40" preserveAspectRatio="none">
                  <path d={item.d} fill="none" stroke="#999" strokeWidth="1.5" />
                </svg>
              </div>
              <div className="de-info">
                <div className="de-name">{item.name}</div>
                <div className="de-val">{item.val}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </BrandSection>
  );
}
