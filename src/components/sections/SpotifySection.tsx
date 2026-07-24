import BrandSection from "./BrandSection";

export default function SpotifySection({ active }: { active: boolean }) {
  return (
    <BrandSection
      id="spotify"
      active={active}
      catalog="SPECIMEN 11 / SPOTIFY"
      title="Spotify"
      tagline="音乐流媒体品牌 - 标志性绿色配深色分层高度，Spotify Circular 字体与药丸按钮，全圆角几何"
    >
      {/* Specimen bar */}
      <div className="specimen-bar">
        <div>
          <div className="spec-label">Primary Button</div>
          <div
            className="spec-demo-btn"
            style={{
              background: "#1ED760",
              color: "#000000",
              borderRadius: "999px",
              fontFamily: "'Spotify Circular','Circular',sans-serif",
              fontWeight: 700,
            }}
          >
            Play
          </div>
        </div>
        <div>
          <div className="spec-label">Body Text</div>
          <div
            className="spec-demo-text"
            style={{ fontFamily: "'Spotify Circular',sans-serif", color: "#FFFFFF" }}
          >
            Spotify Circular - 正文，行高 1.5，纯白 #FFFFFF
          </div>
        </div>
        <div>
          <div className="spec-label">Brand Color</div>
          <div className="spec-swatch" style={{ background: "#1ED760" }} />
        </div>
      </div>

      {/* Typography */}
      <div className="design-block">
        <h3>Typography</h3>
        <div
          className="demo-card"
          style={{
            background: "#181818",
            borderRadius: "8px",
            border: "1px solid rgba(255,255,255,0.1)",
          }}
        >
          <p style={{ fontFamily: "'Spotify Circular','Circular',sans-serif", fontWeight: 700, fontSize: "28px", margin: "0 0 6px", color: "#FFFFFF", letterSpacing: "-0.02em" }}>
            Circular - Display
          </p>
          <p style={{ fontFamily: "'Spotify Circular','Circular',sans-serif", fontWeight: 700, fontSize: "18px", margin: "0 0 4px", color: "#FFFFFF" }}>
            Circular - Heading
          </p>
          <p style={{ fontFamily: "'Spotify Circular','Circular',sans-serif", fontWeight: 400, fontSize: "15px", lineHeight: 1.5, margin: "0 0 4px", color: "#B3B3B3" }}>
            Spotify Circular - 自定义无衬线，字重阶梯 400/600/700
          </p>
          <p style={{ fontFamily: "Menlo,Monaco,Consolas,monospace", fontSize: "13px", margin: 0, color: "#A7A7A7" }}>
            Menlo - 代码 / 元数据
          </p>
        </div>
      </div>

      {/* Dark elevation layers (signature) */}
      <div className="design-block">
        <h3>Dark Elevation（深色分层高度）</h3>
        <div className="demo-radius-row">
          {[
            { dp: "L0", bg: "#121212", label: "base" },
            { dp: "L1", bg: "#181818", label: "card" },
            { dp: "L2", bg: "#1F1F1F", label: "raised" },
            { dp: "L3", bg: "#282828", label: "hover" },
            { dp: "L4", bg: "#333333", label: "overlay" },
          ].map((e) => (
            <div className="demo-radius-item" key={e.dp}>
              <div style={{ width: "56px", height: "56px", background: e.bg, borderRadius: "8px", border: "1px solid rgba(255,255,255,0.06)" }} />
              <span>{e.dp}</span>
              <span style={{ fontSize: "10px", color: "var(--d-text-3)" }}>{e.label}</span>
            </div>
          ))}
        </div>
        <p style={{ fontSize: "12px", color: "var(--d-text-3)", marginTop: "8px" }}>
          通过灰阶递进 (#121212 -&gt; #333) 表达高度，而非阴影；越亮层级越高
        </p>
      </div>

      {/* Button geometry (signature) */}
      <div className="design-block">
        <h3>Button Geometry（药丸几何）</h3>
        <div style={{ display: "flex", gap: "12px", flexWrap: "wrap", alignItems: "center" }}>
          <span className="demo-btn" style={{ background: "#1ED760", color: "#000", borderRadius: "999px", fontFamily: "'Spotify Circular',sans-serif", fontWeight: 700, padding: "12px 32px" }}>
            Green
          </span>
          <span className="demo-btn" style={{ background: "#FFFFFF", color: "#000", borderRadius: "999px", fontFamily: "'Spotify Circular',sans-serif", fontWeight: 700, padding: "12px 32px" }}>
            White
          </span>
          <span className="demo-btn" style={{ background: "rgba(255,255,255,0.1)", color: "#FFFFFF", borderRadius: "999px", fontFamily: "'Spotify Circular',sans-serif", fontWeight: 700, padding: "12px 32px", border: "1px solid rgba(255,255,255,0.2)" }}>
            Ghost
          </span>
          <span
            style={{
              width: "48px",
              height: "48px",
              borderRadius: "50%",
              background: "#1ED760",
              color: "#000",
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              fontWeight: 700,
            }}
          >
            ▶
          </span>
        </div>
        <p style={{ fontSize: "12px", color: "var(--d-text-3)", marginTop: "8px" }}>
          全圆角 border-radius: 999px 药丸 / 50% 圆形，主色 #1DB954 hover #1ED760
        </p>
      </div>

      {/* Color roles */}
      <div className="design-block">
        <h3>Color Roles</h3>
        <div className="demo-grid">
          <div className="demo-swatch" style={{ background: "#121212" }}>
            <p className="sw-name" style={{ color: "#FFFFFF" }}>base</p>
            <p className="sw-val" style={{ color: "#A7A7A7" }}>#121212</p>
          </div>
          <div className="demo-swatch" style={{ background: "#181818" }}>
            <p className="sw-name" style={{ color: "#FFFFFF" }}>card</p>
            <p className="sw-val" style={{ color: "#A7A7A7" }}>#181818</p>
          </div>
          <div className="demo-swatch" style={{ background: "#282828" }}>
            <p className="sw-name" style={{ color: "#FFFFFF" }}>raised</p>
            <p className="sw-val" style={{ color: "#A7A7A7" }}>#282828</p>
          </div>
          <div className="demo-swatch" style={{ background: "#1ED760" }}>
            <p className="sw-name" style={{ color: "#000" }}>green</p>
            <p className="sw-val" style={{ color: "rgba(0,0,0,0.6)" }}>#1ED760</p>
          </div>
          <div className="demo-swatch" style={{ background: "#1DB954" }}>
            <p className="sw-name" style={{ color: "#000" }}>green-base</p>
            <p className="sw-val" style={{ color: "rgba(0,0,0,0.6)" }}>#1DB954</p>
          </div>
          <div className="demo-swatch" style={{ background: "#FFFFFF" }}>
            <p className="sw-name" style={{ color: "#000" }}>white</p>
            <p className="sw-val" style={{ color: "#000" }}>#FFFFFF</p>
          </div>
          <div className="demo-swatch" style={{ background: "#B3B3B3" }}>
            <p className="sw-name" style={{ color: "#000" }}>subdued</p>
            <p className="sw-val" style={{ color: "#000" }}>#B3B3B3</p>
          </div>
          <div className="demo-swatch" style={{ background: "#535353" }}>
            <p className="sw-name" style={{ color: "#FFFFFF" }}>decorative</p>
            <p className="sw-val" style={{ color: "#A7A7A7" }}>#535353</p>
          </div>
        </div>
      </div>

      {/* Components - player card (signature) */}
      <div className="design-block">
        <h3>Components（播放器卡片）</h3>
        <div
          style={{
            background: "#181818",
            borderRadius: "8px",
            padding: "16px",
            fontFamily: "'Spotify Circular',sans-serif",
            display: "flex",
            gap: "14px",
            alignItems: "center",
            border: "1px solid rgba(255,255,255,0.06)",
            transition: "background 0.2s",
          }}
        >
          <div style={{ width: "60px", height: "60px", borderRadius: "6px", background: "linear-gradient(135deg, #1ED760, #1DB954 60%, #1a1a1a)", flexShrink: 0 }} />
          <div style={{ flex: 1, minWidth: 0 }}>
            <p style={{ margin: 0, fontWeight: 700, fontSize: "15px", color: "#FFFFFF" }}>Track Title</p>
            <p style={{ margin: "2px 0 0", fontSize: "13px", color: "#B3B3B3" }}>Artist Name</p>
          </div>
          <span
            style={{
              width: "40px",
              height: "40px",
              borderRadius: "50%",
              background: "#1ED760",
              color: "#000",
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              fontWeight: 700,
              flexShrink: 0,
            }}
          >
            ▶
          </span>
        </div>
        <p style={{ fontSize: "12px", color: "var(--d-text-3)", marginTop: "8px" }}>
          典型播放器卡 - 圆角方形封面 + 圆形播放按钮 + hover 变亮交互
        </p>
      </div>
    </BrandSection>
  );
}
