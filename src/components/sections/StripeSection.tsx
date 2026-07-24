import BrandSection from "./BrandSection";

export default function StripeSection({ active }: { active: boolean }) {
  return (
    <BrandSection
      id="stripe"
      active={active}
      catalog="SPECIMEN 09 / STRIPE"
      title="Stripe"
      tagline="金融级精致质感 - 标志性靛蓝紫渐变网格配 Söhne 可变字体，深蓝黑标题色传达可信与专业"
    >
      {/* Specimen bar */}
      <div className="specimen-bar">
        <div>
          <div className="spec-label">Primary Button</div>
          <div
            className="spec-demo-btn"
            style={{
              background: "#635BFF",
              color: "#fff",
              borderRadius: "4px",
              fontFamily: "'Söhne','sohne-var',sans-serif",
            }}
          >
            立即开始
          </div>
        </div>
        <div>
          <div className="spec-label">Body Text</div>
          <div
            className="spec-demo-text"
            style={{ fontFamily: "'Söhne','sohne-var',sans-serif", color: "#0A2540" }}
          >
            Söhne - 正文，行高 1.6，深蓝黑 #0A2540
          </div>
        </div>
        <div>
          <div className="spec-label">Brand Color</div>
          <div className="spec-swatch" style={{ background: "#635BFF" }} />
        </div>
      </div>

      {/* Typography */}
      <div className="design-block">
        <h3>Typography</h3>
        <div
          className="demo-card"
          style={{ background: "#FFFFFF", borderRadius: "6px", border: "1px solid #E3E8EE", boxShadow: "rgba(50,50,93,0.12) 0px 6px 12px 0px" }}
        >
          <p style={{ fontFamily: "'Söhne','sohne-var',sans-serif", fontWeight: 500, fontSize: "28px", margin: "0 0 6px", color: "#0A2540", letterSpacing: "-0.02em" }}>
            Söhne - Display
          </p>
          <p style={{ fontFamily: "'Söhne','sohne-var',sans-serif", fontWeight: 500, fontSize: "18px", margin: "0 0 4px", color: "#0A2540" }}>
            Söhne - Heading
          </p>
          <p style={{ fontFamily: "'Söhne','sohne-var',sans-serif", fontSize: "15px", lineHeight: 1.6, margin: "0 0 4px", color: "#425466" }}>
            Söhne 可变字体，Klim Type Foundry 出品
          </p>
          <p style={{ fontFamily: "'Source Code Pro',monospace", fontSize: "13px", margin: 0, color: "#64748D" }}>
            Source Code Pro - 代码 / 数据
          </p>
        </div>
      </div>

      {/* Gradient mesh (signature) */}
      <div className="design-block">
        <h3>Gradient Mesh（靛蓝渐变网格）</h3>
        <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
          <div
            style={{
              flex: 1,
              minWidth: "160px",
              height: "80px",
              borderRadius: "6px",
              background:
                "linear-gradient(90deg, #7232F1 3.13%, #FB76FA 50%, #FFCF5E 100%)",
              display: "flex",
              alignItems: "flex-end",
              padding: "8px",
            }}
          >
            <span style={{ fontSize: "10px", fontWeight: 500, background: "rgba(255,255,255,0.7)", padding: "1px 5px", borderRadius: "3px" }}>
              indigo → magenta → amber
            </span>
          </div>
          <div
            style={{
              flex: 1,
              minWidth: "160px",
              height: "80px",
              borderRadius: "6px",
              background:
                "radial-gradient(circle at 30% 30%, rgba(83,58,253,0.8), transparent 50%), radial-gradient(circle at 70% 60%, rgba(243,99,243,0.8), transparent 50%), radial-gradient(circle at 50% 90%, rgb(255,207,94), transparent 60%), #1E2064",
            }}
          >
            <span style={{ fontSize: "10px", fontWeight: 500, color: "#fff", padding: "8px 10px", display: "block" }}>
              三色径向叠加 mesh
            </span>
          </div>
        </div>
        <p style={{ fontSize: "12px", color: "var(--d-text-3)", marginTop: "8px" }}>
          #533AFD indigo + #F363F3 magenta + #FFCF5E amber
        </p>
      </div>

      {/* Color roles */}
      <div className="design-block">
        <h3>Color Roles</h3>
        <div className="demo-grid">
          <div className="demo-swatch" style={{ background: "#FFFFFF", border: "1px solid #E3E8EE" }}>
            <p className="sw-name" style={{ color: "#0A2540" }}>white</p>
            <p className="sw-val" style={{ color: "#64748D" }}>#FFFFFF</p>
          </div>
          <div className="demo-swatch" style={{ background: "#F8FAFC" }}>
            <p className="sw-name" style={{ color: "#0A2540" }}>page</p>
            <p className="sw-val" style={{ color: "#64748D" }}>#F8FAFC</p>
          </div>
          <div className="demo-swatch" style={{ background: "#0A2540" }}>
            <p className="sw-name" style={{ color: "#fff" }}>navy</p>
            <p className="sw-val" style={{ color: "rgba(255,255,255,0.7)" }}>#0A2540</p>
          </div>
          <div className="demo-swatch" style={{ background: "#635BFF" }}>
            <p className="sw-name" style={{ color: "#fff" }}>indigo</p>
            <p className="sw-val" style={{ color: "rgba(255,255,255,0.7)" }}>#635BFF</p>
          </div>
          <div className="demo-swatch" style={{ background: "#E8E9FF" }}>
            <p className="sw-name" style={{ color: "#533AFD" }}>light-indigo</p>
            <p className="sw-val" style={{ color: "#533AFD" }}>#E8E9FF</p>
          </div>
          <div className="demo-swatch" style={{ background: "#00D66F" }}>
            <p className="sw-name" style={{ color: "#fff" }}>success</p>
            <p className="sw-val" style={{ color: "rgba(255,255,255,0.7)" }}>#00D66F</p>
          </div>
          <div className="demo-swatch" style={{ background: "#425466" }}>
            <p className="sw-name" style={{ color: "#fff" }}>slate</p>
            <p className="sw-val" style={{ color: "rgba(255,255,255,0.7)" }}>#425466</p>
          </div>
          <div className="demo-swatch" style={{ background: "#E3E8EE" }}>
            <p className="sw-name" style={{ color: "#0A2540" }}>border</p>
            <p className="sw-val" style={{ color: "#64748D" }}>#E3E8EE</p>
          </div>
        </div>
      </div>

      {/* Soft elevation */}
      <div className="design-block">
        <h3>Elevation（柔和蓝灰阴影）</h3>
        <div className="demo-radius-row">
          {[
            { dp: "L1", shadow: "rgba(23,23,23,0.06) 0px 3px 6px 0px" },
            { dp: "L2", shadow: "rgba(23,23,23,0.08) 0px 15px 35px 0px" },
            { dp: "L3", shadow: "rgba(50,50,93,0.12) 0px 16px 32px 0px" },
            { dp: "L4", shadow: "rgba(50,50,93,0.25) 0px 30px 60px -10px" },
          ].map((e) => (
            <div className="demo-radius-item" key={e.dp}>
              <div style={{ width: "56px", height: "56px", background: "#FFFFFF", borderRadius: "6px", boxShadow: e.shadow }} />
              <span>{e.dp}</span>
            </div>
          ))}
        </div>
        <p style={{ fontSize: "12px", color: "var(--d-text-3)", marginTop: "8px" }}>
          用 rgba(50,50,93,...) 蓝灰色调而非纯黑，营造金融级柔和深度
        </p>
      </div>

      {/* Components */}
      <div className="design-block">
        <h3>Components</h3>
        <div
          className="demo-card"
          style={{ background: "#FFFFFF", borderRadius: "6px", border: "1px solid #E3E8EE", padding: "20px", boxShadow: "rgba(50,50,93,0.12) 0px 6px 12px 0px" }}
        >
          <div className="demo-btn-row" style={{ marginBottom: "16px" }}>
            <span className="demo-btn" style={{ background: "#635BFF", color: "#fff", borderRadius: "4px", fontFamily: "'Söhne','sohne-var',sans-serif" }}>
              Primary
            </span>
            <span className="demo-btn" style={{ background: "transparent", color: "#635BFF", border: "1px solid #D6D9FC", borderRadius: "4px", fontFamily: "'Söhne','sohne-var',sans-serif" }}>
              Secondary
            </span>
            <span className="demo-btn" style={{ background: "transparent", color: "#0A2540", borderRadius: "4px", fontFamily: "'Söhne','sohne-var',sans-serif" }}>
              Tertiary
            </span>
          </div>
          <div style={{ background: "#FFFFFF", borderRadius: "6px", padding: "14px 16px", fontFamily: "'Söhne','sohne-var',sans-serif", fontSize: "14px", color: "#425466", boxShadow: "rgba(50,50,93,0.12) 0px 16px 32px 0px" }}>
            金融级卡片 - 靠阴影分层，无显式 border
          </div>
        </div>
      </div>
    </BrandSection>
  );
}
