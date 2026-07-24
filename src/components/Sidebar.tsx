"use client";

import { BRANDS, type Target } from "@/lib/brands";

interface SidebarProps {
  active: Target;
  onSwitch: (target: Target) => void;
}

export default function Sidebar({ active, onSwitch }: SidebarProps) {
  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <h1>
          Design<br />
          Specimens
        </h1>
        <p>品牌设计系统对比档案</p>
      </div>

      <p className="sidebar-section-label">Brands</p>
      <nav className="sidebar-nav" role="tablist" aria-label="品牌选择">
        {BRANDS.map((brand) => {
          const isActive = active === brand.id;
          return (
            <button
              key={brand.id}
              className={`sidebar-item${isActive ? " active" : ""}`}
              data-target={brand.id}
              role="tab"
              aria-selected={isActive ? "true" : "false"}
              aria-controls={`section-${brand.id}`}
              onClick={() => onSwitch(brand.id)}
            >
              <span
                className="dot"
                style={{
                  background: brand.color,
                  ...(brand.dotBorder ? { border: brand.dotBorder } : {}),
                }}
                aria-hidden="true"
              />
              {brand.name}
              <span className="num" aria-hidden="true">
                {brand.num}
              </span>
            </button>
          );
        })}
      </nav>

      <div className="sidebar-divider" />

      <p className="sidebar-section-label">Compare</p>
      <nav className="sidebar-nav" aria-label="对比视图">
        <button
          className={`sidebar-item${active === "compare" ? " active" : ""}`}
          data-target="compare"
          role="tab"
          aria-selected={active === "compare" ? "true" : "false"}
          aria-controls="section-compare"
          onClick={() => onSwitch("compare")}
        >
          <i
            className="ti ti-arrows-horizontal"
            style={{ fontSize: "16px" }}
            aria-hidden="true"
          />
          横向对比
        </button>
      </nav>

      <div className="sidebar-footer">
        数据提取自各品牌官网<br />
        仅供参考与学习用途
      </div>
    </aside>
  );
}
