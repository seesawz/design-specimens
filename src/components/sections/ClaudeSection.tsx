import BrandSection from "./BrandSection";

export default function ClaudeSection({ active }: { active: boolean }) {
  return (
    <BrandSection
      id="claude"
      active={active}
      catalog="SPECIMEN 01 / ANTHROPIC"
      title="Claude"
      tagline="暖色调编辑风格 - clay 橙色品牌色，米色背景，Anthropic 自研字体族"
    >
      {/* Specimen bar */}
      <div className="specimen-bar">
        <div>
          <div className="spec-label">Primary Button</div>
          <div
            className="spec-demo-btn"
            style={{
              background: "#D97757",
              color: "#fff",
              borderRadius: "8px",
              fontFamily: "'Anthropic Sans',sans-serif",
            }}
          >
            开始对话
          </div>
        </div>
        <div>
          <div className="spec-label">Body Text</div>
          <div
            className="spec-demo-text"
            style={{ fontFamily: "'Anthropic Sans',sans-serif", color: "#201F1B" }}
          >
            Anthropic Sans - 正文，行高 1.7，阅读舒适
          </div>
        </div>
        <div>
          <div className="spec-label">Brand Color</div>
          <div className="spec-swatch" style={{ background: "#D97757" }} />
        </div>
      </div>

      {/* Typography */}
      <div className="design-block">
        <h3>Typography</h3>
        <div
          className="demo-card"
          style={{
            background: "#ECE9E1",
            borderRadius: "8px",
            border: "1px solid rgba(0,0,0,0.08)",
          }}
        >
          <p
            style={{
              fontFamily: "'Anthropic Serif',serif",
              fontWeight: 500,
              fontSize: "28px",
              margin: "0 0 6px",
              color: "#201F1B",
            }}
          >
            Anthropic Serif - 展示 / 对话
          </p>
          <p
            style={{
              fontFamily: "'Anthropic Sans',sans-serif",
              fontWeight: 500,
              fontSize: "18px",
              margin: "0 0 4px",
              color: "#201F1B",
            }}
          >
            Anthropic Sans - 界面标题
          </p>
          <p
            style={{
              fontFamily: "'Anthropic Sans',sans-serif",
              fontSize: "15px",
              lineHeight: 1.7,
              margin: "0 0 4px",
              color: "#5F5E5A",
            }}
          >
            Anthropic Sans - 正文，行高 1.7
          </p>
          <p
            style={{
              fontFamily: "'Anthropic Mono',monospace",
              fontSize: "13px",
              margin: 0,
              color: "#888780",
            }}
          >
            Anthropic Mono - 代码 / 数据
          </p>
        </div>
      </div>

      {/* Colors */}
      <div className="design-block">
        <h3>Color Roles</h3>
        <div className="demo-grid">
          <div className="demo-swatch" style={{ background: "#F4F1EA" }}>
            <p className="sw-name" style={{ color: "#201F1B" }}>surface-0</p>
            <p className="sw-val" style={{ color: "#888780" }}>#F4F1EA</p>
          </div>
          <div className="demo-swatch" style={{ background: "#ECE9E1" }}>
            <p className="sw-name" style={{ color: "#201F1B" }}>surface-1</p>
            <p className="sw-val" style={{ color: "#888780" }}>#ECE9E1</p>
          </div>
          <div className="demo-swatch" style={{ background: "#D97757" }}>
            <p className="sw-name" style={{ color: "#fff" }}>brand</p>
            <p className="sw-val" style={{ color: "rgba(255,255,255,0.7)" }}>#D97757</p>
          </div>
          <div className="demo-swatch" style={{ background: "#E6F1FB" }}>
            <p className="sw-name" style={{ color: "#0C447C" }}>accent</p>
            <p className="sw-val" style={{ color: "#0C447C" }}>#E6F1FB</p>
          </div>
          <div className="demo-swatch" style={{ background: "#EAF3DE" }}>
            <p className="sw-name" style={{ color: "#27500A" }}>success</p>
            <p className="sw-val" style={{ color: "#27500A" }}>#EAF3DE</p>
          </div>
          <div className="demo-swatch" style={{ background: "#FAEEDA" }}>
            <p className="sw-name" style={{ color: "#633806" }}>warning</p>
            <p className="sw-val" style={{ color: "#633806" }}>#FAEEDA</p>
          </div>
          <div className="demo-swatch" style={{ background: "#FCEBEB" }}>
            <p className="sw-name" style={{ color: "#791F1F" }}>danger</p>
            <p className="sw-val" style={{ color: "#791F1F" }}>#FCEBEB</p>
          </div>
          <div className="demo-swatch" style={{ background: "#EEEDFE" }}>
            <p className="sw-name" style={{ color: "#3C3489" }}>pro</p>
            <p className="sw-val" style={{ color: "#3C3489" }}>#EEEDFE</p>
          </div>
        </div>
      </div>

      {/* Radius */}
      <div className="design-block">
        <h3>Radius</h3>
        <div className="demo-radius-row">
          <div className="demo-radius-item">
            <div
              style={{
                borderRadius: "8px",
                background: "#ECE9E1",
                border: "1px solid rgba(0,0,0,0.08)",
              }}
            />
            <span>8px</span>
          </div>
        </div>
        <p style={{ fontSize: "12px", color: "var(--site-ink-3)", marginTop: "8px" }}>
          单一圆角值 8px，用于卡片、按钮等所有组件
        </p>
      </div>

      {/* Spacing */}
      <div className="design-block">
        <h3>Spacing</h3>
        <div className="demo-spacing-row">
          <div className="demo-spacing-item">
            <div style={{ width: "8px", height: "8px" }} />
            <span>8</span>
          </div>
          <div className="demo-spacing-item">
            <div style={{ width: "12px", height: "12px" }} />
            <span>12</span>
          </div>
          <div className="demo-spacing-item">
            <div style={{ width: "16px", height: "16px" }} />
            <span>16</span>
          </div>
          <div className="demo-spacing-item">
            <div style={{ width: "24px", height: "24px" }} />
            <span>24</span>
          </div>
          <div className="demo-spacing-item">
            <div style={{ width: "32px", height: "32px" }} />
            <span>32</span>
          </div>
        </div>
      </div>

      {/* Components */}
      <div className="design-block">
        <h3>Components</h3>
        <div
          className="demo-card"
          style={{
            background: "#ECE9E1",
            borderRadius: "8px",
            border: "1px solid rgba(0,0,0,0.08)",
            padding: "20px",
          }}
        >
          <div className="demo-btn-row" style={{ marginBottom: "16px" }}>
            <span
              className="demo-btn"
              style={{
                background: "#D97757",
                color: "#fff",
                borderRadius: "8px",
                fontFamily: "'Anthropic Sans',sans-serif",
              }}
            >
              主操作
            </span>
            <span
              className="demo-btn"
              style={{
                background: "transparent",
                color: "#201F1B",
                border: "1px solid rgba(0,0,0,0.2)",
                borderRadius: "8px",
                fontFamily: "'Anthropic Sans',sans-serif",
              }}
            >
              次操作
            </span>
            <span
              className="demo-btn"
              style={{
                background: "transparent",
                color: "#5F5E5A",
                fontFamily: "'Anthropic Sans',sans-serif",
              }}
            >
              幽灵按钮
            </span>
          </div>
          <div
            style={{
              background: "#F4F1EA",
              borderRadius: "8px",
              padding: "12px 16px",
              fontFamily: "'Anthropic Sans',sans-serif",
              fontSize: "14px",
              color: "#5F5E5A",
              border: "1px solid rgba(0,0,0,0.06)",
            }}
          >
            卡片容器 - 暖米色背景
          </div>
        </div>
      </div>
    </BrandSection>
  );
}
