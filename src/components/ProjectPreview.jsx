export default function ProjectPreview({ type, title }) {
  if (type === 'feedback') {
    return (
      <div className="project-preview" aria-hidden="true">
        <svg viewBox="0 0 360 170" fill="none" xmlns="http://www.w3.org/2000/svg" className="project-preview-svg">
          <rect width="360" height="170" fill="#171717" />
          {/* Browser Chrome */}
          <rect x="24" y="18" width="312" height="134" rx="10" fill="#242424" stroke="#3D3D3D" strokeWidth="1.2" />
          <line x1="24" y1="42" x2="336" y2="42" stroke="#3D3D3D" strokeWidth="1.2" />
          <circle cx="40" cy="30" r="3.5" fill="#525252" />
          <circle cx="52" cy="30" r="3.5" fill="#525252" />
          <circle cx="64" cy="30" r="3.5" fill="#FF7A1A" />
          <rect x="92" y="25" width="150" height="10" rx="5" fill="#2B2B2B" />

          {/* Feedback Form UI Mock */}
          <rect x="40" y="56" width="136" height="80" rx="8" fill="#171717" stroke="#3D3D3D" />
          <rect x="52" y="68" width="78" height="7" rx="3.5" fill="#FF963D" fillOpacity="0.88" />
          <rect x="52" y="83" width="110" height="14" rx="4" fill="#2B2B2B" />
          <rect x="52" y="103" width="110" height="14" rx="4" fill="#2B2B2B" />
          <rect x="52" y="122" width="56" height="8" rx="4" fill="#FF7A1A" />

          {/* Feedback Summary Cards */}
          <rect x="190" y="56" width="130" height="36" rx="8" fill="#171717" stroke="#3D3D3D" />
          <circle cx="206" cy="74" r="7" fill="#FF7A1A" fillOpacity="0.22" stroke="#FF963D" strokeWidth="1.2" />
          <rect x="222" y="68" width="66" height="5" rx="2.5" fill="#F5F5F5" fillOpacity="0.88" />
          <rect x="222" y="77" width="84" height="4" rx="2" fill="#A3A3A3" fillOpacity="0.65" />

          <rect x="190" y="100" width="130" height="36" rx="8" fill="#171717" stroke="#3D3D3D" />
          <circle cx="206" cy="118" r="7" fill="#FF7A1A" fillOpacity="0.22" stroke="#FF963D" strokeWidth="1.2" />
          <rect x="222" y="112" width="76" height="5" rx="2.5" fill="#F5F5F5" fillOpacity="0.88" />
          <rect x="222" y="121" width="62" height="4" rx="2" fill="#A3A3A3" fillOpacity="0.65" />
        </svg>
        <span className="sr-only">{title} preview</span>
      </div>
    )
  }

  if (type === 'ecommerce') {
    return (
      <div className="project-preview" aria-hidden="true">
        <svg viewBox="0 0 360 170" fill="none" xmlns="http://www.w3.org/2000/svg" className="project-preview-svg">
          <rect width="360" height="170" fill="#171717" />
          {/* Desktop Window Frame */}
          <rect x="24" y="18" width="312" height="134" rx="10" fill="#242424" stroke="#3D3D3D" strokeWidth="1.2" />
          <line x1="24" y1="42" x2="336" y2="42" stroke="#3D3D3D" strokeWidth="1.2" />
          <rect x="38" y="26" width="88" height="8" rx="4" fill="#FF963D" fillOpacity="0.55" />
          <rect x="288" y="25" width="34" height="10" rx="5" fill="#FF7A1A" fillOpacity="0.45" />

          {/* Cart Items List */}
          <rect x="38" y="54" width="174" height="24" rx="6" fill="#171717" stroke="#3D3D3D" />
          <rect x="48" y="62" width="72" height="6" rx="3" fill="#F5F5F5" fillOpacity="0.88" />
          <rect x="164" y="62" width="36" height="6" rx="3" fill="#FF963D" />

          <rect x="38" y="84" width="174" height="24" rx="6" fill="#171717" stroke="#3D3D3D" />
          <rect x="48" y="92" width="84" height="6" rx="3" fill="#F5F5F5" fillOpacity="0.88" />
          <rect x="164" y="92" width="36" height="6" rx="3" fill="#FF963D" />

          <rect x="38" y="114" width="174" height="24" rx="6" fill="#171717" stroke="#3D3D3D" />
          <rect x="48" y="122" width="64" height="6" rx="3" fill="#F5F5F5" fillOpacity="0.88" />
          <rect x="164" y="122" width="36" height="6" rx="3" fill="#FF963D" />

          {/* Receipt / Calculation Panel */}
          <rect x="224" y="54" width="98" height="84" rx="8" fill="#171717" stroke="#FF7A1A" strokeOpacity="0.6" />
          <rect x="236" y="66" width="54" height="6" rx="3" fill="#FF963D" />
          <rect x="236" y="82" width="74" height="5" rx="2.5" fill="#A3A3A3" fillOpacity="0.65" />
          <rect x="236" y="94" width="60" height="5" rx="2.5" fill="#A3A3A3" fillOpacity="0.65" />
          <line x1="236" y1="108" x2="310" y2="108" stroke="#3D3D3D" />
          <rect x="236" y="117" width="74" height="12" rx="4" fill="#FF7A1A" />
        </svg>
        <span className="sr-only">{title} preview</span>
      </div>
    )
  }

  return (
    <div className="project-preview" aria-hidden="true">
      <svg viewBox="0 0 360 170" fill="none" xmlns="http://www.w3.org/2000/svg" className="project-preview-svg">
        <rect width="360" height="170" fill="#171717" />
        {/* 2D Workflow Canvas Grid */}
        <rect x="24" y="18" width="312" height="134" rx="10" fill="#242424" stroke="#3D3D3D" strokeWidth="1.2" />

        {/* Connector Lines */}
        <path d="M98 85 H140" stroke="#FF7A1A" strokeWidth="2" />
        <path d="M214 85 C232 85 232 58 250 58" stroke="#FF963D" strokeWidth="1.8" />
        <path d="M214 85 C232 85 232 112 250 112" stroke="#FF7A1A" strokeWidth="1.8" />

        {/* Trigger Node */}
        <rect x="42" y="64" width="56" height="42" rx="9" fill="#171717" stroke="#FF7A1A" strokeWidth="1.5" />
        <circle cx="56" cy="80" r="4" fill="#FF963D" />
        <rect x="52" y="92" width="36" height="5" rx="2.5" fill="#A3A3A3" fillOpacity="0.75" />

        {/* Process Node */}
        <rect x="140" y="62" width="74" height="46" rx="9" fill="#171717" stroke="#FF963D" strokeOpacity="0.75" strokeWidth="1.5" />
        <circle cx="156" cy="79" r="4.5" fill="#FF7A1A" />
        <rect x="166" y="76" width="36" height="6" rx="3" fill="#F5F5F5" />
        <rect x="152" y="93" width="48" height="5" rx="2.5" fill="#A3A3A3" fillOpacity="0.75" />

        {/* Output Nodes */}
        <rect x="250" y="40" width="66" height="36" rx="8" fill="#171717" stroke="#3D3D3D" strokeWidth="1.4" />
        <circle cx="264" cy="58" r="3.5" fill="#FF963D" />
        <rect x="274" y="55" width="30" height="5" rx="2.5" fill="#F5F5F5" fillOpacity="0.88" />

        <rect x="250" y="94" width="66" height="36" rx="8" fill="#171717" stroke="#3D3D3D" strokeWidth="1.4" />
        <circle cx="264" cy="112" r="3.5" fill="#FF7A1A" />
        <rect x="274" y="109" width="30" height="5" rx="2.5" fill="#F5F5F5" fillOpacity="0.88" />
      </svg>
      <span className="sr-only">{title} preview</span>
    </div>
  )
}
