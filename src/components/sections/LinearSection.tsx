import BrandSection from "./BrandSection";

export default function LinearSection({ active }: { active: boolean }) {
  return (
    <BrandSection
      id="linear"
      active={active}
      catalog="SPECIMEN 10 / LINEAR"
      title="Linear"
      tagline="开发者工具美学 - 靛蓝辉光配玻璃拟态，Inter 字体加克制圆角，深色底上的高对比极简"
    >
      {/* Specimen bar */}
      <div className="specimen-bar">
        <div>
          <div className="spec-label">Primary Button</div>
          <div
            className="spec-demo-btn"
            style={{
              background: "#E5E5E6",
              color: "#08090A",
              borderRadius: "8px",
              fontFamily: "'Inter','SF Pro Display',sans-serif",
            }}
          >
            Get started
          </div>
        </div>
        <div>
          <div className="spec-label">Body Text</div>
          <div
            className="spec-demo-text"
            style={{ fontFamily: "'Inter',sans-serif", color: "#F7F8F8" }}
          >
            Inter - 正文，行高 1.5，高对比白色 #F7F8F8
          </div>
        </div>
        <div>
          <div className="spec-label">Brand Color</div>
          <div className="spec-swatch" style={{ background: "#5E6AD2" }} />
        </div>
      </div>

      {/* Typography */}
      <div className="design-block">
        <h3>Typography</h3>
        <div
          className="demo-card"
          style={{
            background: "rgba(255,255,255,0.03)",
            borderRadius: "8px",
            border: "1px solid rgba(255,255,255,0.08)",
          }}
        >
          <p style={{ fontFamily: "'Inter','SF Pro Display',sans-serif", fontWeight: 600, fontSize: "28px", margin: "0 0 6px", color: "#F7F8F8", letterSpacing: "-0.02em" }}>
            Inter - Display
          </p>
          <p style={{ fontFamily: "'Inter',sans-serif", fontWeight: 600, fontSize: "18px", margin: "0 0 4px", color: "#F7F8F8" }}>
            Inter - Heading
          </p>
          <p style={{ fontFamily: "'Inter',sans-serif", fontSize: "15px", lineHeight: 1.5, margin: "0 0 4px", color: "#8A8F98" }}>
            Inter 为界面而生的现代字体，遍布 Linear 全站
          </p>
          <p style={{ fontFamily: "'Berkeley Mono',ui-monospace,monospace", fontSize: "13px", margin: 0, color: "#8A8F98" }}>
            Berkeley Mono - 代码 / 标识符
          </p>
        </div>
      </div>

      {/* Indigo glow (signature) */}
      <div className="design-block">
        <h3>Indigo Glow（靛蓝辉光）</h3>
        <div
          style={{
            position: "relative",
            height: "140px",
            borderRadius: "12px",
            background: "#08090A",
            border: "1px solid rgba(255,255,255,0.08)",
            overflow: "hidden",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              position: "absolute",
              width: "260px",
              height: "260px",
              borderRadius: "50%",
              background:
                "radial-gradient(circle, rgba(94,106,210,0.45) 0%, rgba(94,106,210,0) 60%)",
              filter: "blur(20px)",
            }}
          />
          <span style={{ position: "relative", fontFamily: "'Inter',sans-serif", fontWeight: 600, fontSize: "18px", color: "#F7F8F8" }}>
            linear.app
          </span>
        </div>
        <p style={{ fontSize: "12px", color: "var(--d-text-3)", marginTop: "8px" }}>
          #5E6AD2 径向辉光 + blur(20px) 模糊，深色底上的品牌氛围光
        </p>
      </div>

      {/* Glass nav (signature) */}
      <div className="design-block">
        <h3>Glass Nav（玻璃导航）</h3>
        <div
          style={{
            background: "rgba(255,255,255,0.05)",
            backdropFilter: "blur(20px)",
            WebkitBackdropFilter: "blur(20px)",
            border: "1px solid rgba(255,255,255,0.08)",
            borderRadius: "10px",
            padding: "12px 16px",
            display: "flex",
            gap: "16px",
            alignItems: "center",
            fontFamily: "'Inter',sans-serif",
          }}
        >
          {["Product", "Method", "Customers", "Pricing", "Company"].map((t, i) => (
            <span
              key={t}
              style={{
                fontSize: "13px",
                fontWeight: i === 0 ? 600 : 400,
                color: i === 0 ? "#F7F8F8" : "#8A8F98",
              }}
            >
              {t}
            </span>
          ))}
          <span
            style={{
              marginLeft: "auto",
              fontSize: "13px",
              fontWeight: 500,
              background: "#E5E5E6",
              color: "#08090A",
              padding: "5px 10px",
              borderRadius: "8px",
            }}
          >
            Log in
          </span>
        </div>
        <p style={{ fontSize: "12px", color: "var(--d-text-3)", marginTop: "8px" }}>
          backdrop-filter: blur(20px) + rgba(255,255,255,0.05) 半透明，玻璃拟态导航
        </p>
      </div>

      {/* Color roles */}
      <div className="design-block">
        <h3>Color Roles</h3>
        <div className="demo-grid">
          <div className="demo-swatch" style={{ background: "#08090A", border: "1px solid rgba(255,255,255,0.08)" }}>
            <p className="sw-name" style={{ color: "#F7F8F8" }}>bg</p>
            <p className="sw-val" style={{ color: "#8A8F98" }}>#08090A</p>
          </div>
          <div className="demo-swatch" style={{ background: "#1C1C1F" }}>
            <p className="sw-name" style={{ color: "#F7F8F8" }}>surface</p>
            <p className="sw-val" style={{ color: "#8A8F98" }}>#1C1C1F</p>
          </div>
          <div className="demo-swatch" style={{ background: "#5E6AD2" }}>
            <p className="sw-name" style={{ color: "#fff" }}>accent</p>
            <p className="sw-val" style={{ color: "rgba(255,255,255,0.7)" }}>#5E6AD2</p>
          </div>
          <div className="demo-swatch" style={{ background: "#F7F8F8" }}>
            <p className="sw-name" style={{ color: "#08090A" }}>text</p>
            <p className="sw-val" style={{ color: "#62666D" }}>#F7F8F8</p>
          </div>
          <div className="demo-swatch" style={{ background: "#8A8F98" }}>
            <p className="sw-name" style={{ color: "#08090A" }}>text-2</p>
            <p className="sw-val" style={{ color: "#08090A" }}>#8A8F98</p>
          </div>
          <div className="demo-swatch" style={{ background: "#62666D" }}>
            <p className="sw-name" style={{ color: "#08090A" }}>text-3</p>
            <p className="sw-val" style={{ color: "#08090A" }}>#62666D</p>
          </div>
          <div className="demo-swatch" style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)" }}>
            <p className="sw-name" style={{ color: "#F7F8F8" }}>glass</p>
            <p className="sw-val" style={{ color: "#8A8F98" }}>w5%</p>
          </div>
          <div className="demo-swatch" style={{ background: "#26262D" }}>
            <p className="sw-name" style={{ color: "#F7F8F8" }}>border</p>
            <p className="sw-val" style={{ color: "#8A8F98" }}>w8%</p>
          </div>
        </div>
      </div>

      {/* Components - button hierarchy */}
      <div className="design-block">
        <h3>Components（按钮层级）</h3>
        <div
          className="demo-card"
          style={{ background: "rgba(255,255,255,0.03)", borderRadius: "8px", border: "1px solid rgba(255,255,255,0.08)", padding: "20px" }}
        >
          <div className="demo-btn-row" style={{ marginBottom: "16px" }}>
            <span className="demo-btn" style={{ background: "#E5E5E6", color: "#08090A", borderRadius: "8px", fontFamily: "'Inter',sans-serif", fontWeight: 500 }}>
              Primary
            </span>
            <span className="demo-btn" style={{ background: "#08090A", color: "#F7F8F8", border: "1px solid #1C1C1F", borderRadius: "8px", fontFamily: "'Inter',sans-serif", fontWeight: 500 }}>
              Secondary
            </span>
            <span className="demo-btn" style={{ background: "rgba(255,255,255,0.04)", color: "#F7F8F8", borderRadius: "8px", fontFamily: "'Inter',sans-serif", fontWeight: 500 }}>
              Tertiary
            </span>
          </div>
          <div
            style={{
              background: "rgba(255,255,255,0.03)",
              borderRadius: "8px",
              padding: "14px 16px",
              fontFamily: "'Inter',sans-serif",
              fontSize: "14px",
              color: "#F7F8F8",
              border: "1px solid rgba(255,255,255,0.08)",
            }}
          >
            深色卡片 - 半透明叠加 + 极细边框
          </div>
        </div>
      </div>
    </BrandSection>
  );
}
