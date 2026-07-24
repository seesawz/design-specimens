import BrandSection from "./BrandSection";

export default function GitHubSection({ active }: { active: boolean }) {
  return (
    <BrandSection
      id="github"
      active={active}
      catalog="SPECIMEN 08 / PRIMER"
      title="GitHub"
      tagline="Mona Sans 可变字体为核心 - 绿色 primary 按钮，深色模式 #010409 最为人称道的开发者工具设计系统"
    >
      {/* Specimen bar */}
      <div className="specimen-bar">
        <div>
          <div className="spec-label">Primary Button</div>
          <div
            className="spec-demo-btn"
            style={{
              background: "#1F883D",
              color: "#fff",
              borderRadius: "6px",
              fontFamily: "'Mona Sans VF', sans-serif",
            }}
          >
            确认
          </div>
        </div>
        <div>
          <div className="spec-label">Body Text</div>
          <div
            className="spec-demo-text"
            style={{ fontFamily: "'Mona Sans VF', sans-serif", color: "#1F2328" }}
          >
            Mona Sans VF - 正文，行高 1.5，16px
          </div>
        </div>
        <div>
          <div className="spec-label">Brand Color</div>
          <div className="spec-swatch" style={{ background: "#0969DA" }} />
        </div>
      </div>

      {/* Typography */}
      <div className="design-block">
        <h3>Typography</h3>
        <div
          className="demo-card"
          style={{ background: "#F6F8FA", borderRadius: "12px", border: "1px solid #D1D9E0" }}
        >
          <p style={{ fontFamily: "'Mona Sans VF',sans-serif", fontWeight: 600, fontSize: "28px", margin: "0 0 6px", color: "#1F2328" }}>
            Mona Sans VF - Display
          </p>
          <p style={{ fontFamily: "'Mona Sans VF',sans-serif", fontWeight: 600, fontSize: "18px", margin: "0 0 4px", color: "#1F2328" }}>
            Mona Sans VF - Heading
          </p>
          <p style={{ fontFamily: "'Mona Sans VF',sans-serif", fontSize: "15px", lineHeight: 1.5, margin: "0 0 4px", color: "#59636E" }}>
            Mona Sans - 4 轴可变字体 weight 200-900
          </p>
          <p style={{ fontFamily: "ui-monospace,'SFMono-Regular',monospace", fontSize: "13px", margin: 0, color: "#818B98" }}>
            SF Mono - 代码 / 数据
          </p>
        </div>
      </div>

      {/* Color roles */}
      <div className="design-block">
        <h3>Color Roles</h3>
        <div className="demo-grid">
          <div className="demo-swatch" style={{ background: "#FFFFFF", border: "1px solid #D1D9E0" }}>
            <p className="sw-name" style={{ color: "#1F2328" }}>canvas</p>
            <p className="sw-val" style={{ color: "#818B98" }}>#FFFFFF</p>
          </div>
          <div className="demo-swatch" style={{ background: "#F6F8FA" }}>
            <p className="sw-name" style={{ color: "#1F2328" }}>subtle</p>
            <p className="sw-val" style={{ color: "#818B98" }}>#F6F8FA</p>
          </div>
          <div className="demo-swatch" style={{ background: "#0969DA" }}>
            <p className="sw-name" style={{ color: "#fff" }}>accent</p>
            <p className="sw-val" style={{ color: "rgba(255,255,255,0.7)" }}>#0969DA</p>
          </div>
          <div className="demo-swatch" style={{ background: "#1F883D" }}>
            <p className="sw-name" style={{ color: "#fff" }}>success</p>
            <p className="sw-val" style={{ color: "rgba(255,255,255,0.7)" }}>#1F883D</p>
          </div>
          <div className="demo-swatch" style={{ background: "#CF222E" }}>
            <p className="sw-name" style={{ color: "#fff" }}>danger</p>
            <p className="sw-val" style={{ color: "rgba(255,255,255,0.7)" }}>#CF222E</p>
          </div>
          <div className="demo-swatch" style={{ background: "#8250DF" }}>
            <p className="sw-name" style={{ color: "#fff" }}>done</p>
            <p className="sw-val" style={{ color: "rgba(255,255,255,0.7)" }}>#8250DF</p>
          </div>
          <div className="demo-swatch" style={{ background: "#9A6700" }}>
            <p className="sw-name" style={{ color: "#fff" }}>attention</p>
            <p className="sw-val" style={{ color: "rgba(255,255,255,0.7)" }}>#9A6700</p>
          </div>
          <div className="demo-swatch" style={{ background: "#D1D9E0" }}>
            <p className="sw-name" style={{ color: "#1F2328" }}>border</p>
            <p className="sw-val" style={{ color: "#818B98" }}>#D1D9E0</p>
          </div>
        </div>
      </div>

      {/* Issue label states */}
      <div className="design-block">
        <h3>Issue Label States</h3>
        <div className="demo-card" style={{ background: "#F6F8FA", borderRadius: "12px", border: "1px solid #D1D9E0", display: "flex", flexDirection: "column", gap: "8px" }}>
          {[
            { label: "open", fg: "#1A7F37", bg: "#DAFBE1" },
            { label: "closed", fg: "#D1242F", bg: "#FFEBE9" },
            { label: "done", fg: "#8250DF", bg: "#FBEFFF" },
            { label: "attention", fg: "#9A6700", bg: "#FFF8C5" },
            { label: "draft", fg: "#59636E", bg: "#EBEDF0" },
          ].map((s) => (
            <div key={s.label} style={{ display: "flex", gap: "12px", alignItems: "center" }}>
              <span style={{ fontFamily: "ui-monospace,monospace", fontSize: "10px", color: "#818B98", width: "70px" }}>
                {s.label}
              </span>
              <span style={{ background: s.bg, color: s.fg, padding: "3px 10px", borderRadius: "999px", fontFamily: "'Mona Sans VF',sans-serif", fontSize: "13px", fontWeight: 500 }}>
                Label
              </span>
              <span style={{ fontFamily: "ui-monospace,monospace", fontSize: "10px", color: "#818B98" }}>
                {s.fg} / {s.bg}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Radius */}
      <div className="design-block">
        <h3>Radius</h3>
        <div className="demo-radius-row">
          {[
            { r: "3px", label: "s" },
            { r: "6px", label: "m" },
            { r: "12px", label: "l" },
            { r: "999px", label: "full" },
          ].map((item) => (
            <div className="demo-radius-item" key={item.label}>
              <div style={{ borderRadius: item.r, background: "#F6F8FA", border: "1px solid #D1D9E0" }} />
              <span>{item.label}</span>
            </div>
          ))}
        </div>
        <p style={{ fontSize: "12px", color: "var(--d-text-3)", marginTop: "8px" }}>
          按钮用 medium 6px，卡片用 large 12px
        </p>
      </div>

      {/* Components */}
      <div className="design-block">
        <h3>Components</h3>
        <div
          className="demo-card"
          style={{ background: "#F6F8FA", borderRadius: "12px", border: "1px solid #D1D9E0", padding: "20px" }}
        >
          <div className="demo-btn-row" style={{ marginBottom: "16px" }}>
            <span className="demo-btn" style={{ background: "#1F883D", color: "#fff", borderRadius: "6px", fontFamily: "'Mona Sans VF',sans-serif" }}>
              Primary
            </span>
            <span className="demo-btn" style={{ background: "#F6F8FA", color: "#1F2328", border: "1px solid #D1D9E0", borderRadius: "6px", fontFamily: "'Mona Sans VF',sans-serif" }}>
              Default
            </span>
            <span className="demo-btn" style={{ background: "#F6F8FA", color: "#0969DA", border: "1px solid #0969DA", borderRadius: "6px", fontFamily: "'Mona Sans VF',sans-serif" }}>
              Outline
            </span>
            <span className="demo-btn" style={{ background: "transparent", color: "#D1242F", borderRadius: "6px", fontFamily: "'Mona Sans VF',sans-serif" }}>
              Danger
            </span>
          </div>
          <div style={{ background: "#0D1117", borderRadius: "8px", padding: "12px 14px", fontFamily: "ui-monospace,'SFMono-Regular',monospace", fontSize: "12px", color: "#C9D1D9" }}>
            <span style={{ color: "#FF7B72" }}>const</span> <span style={{ color: "#79C0FF" }}>x</span> <span style={{ color: "#FF7B72" }}>=</span> <span style={{ color: "#A5D6FF" }}>&quot;github&quot;</span>;
          </div>
        </div>
      </div>
    </BrandSection>
  );
}
