/* The night road from the GEOS template, split into layers so it can drive. Decoration only. */

const SKYLINE_COPIES = [0, 1440, 2880]
const LAMPS = Array.from({ length: 9 }, (_, i) => i * 340)
const WHEELS = [668, 800]

const CABLES = [
  [905, [775, 800, 825, 850, 875, 935, 960, 985, 1010, 1035]],
  [1181, [1051, 1076, 1101, 1126, 1151, 1211, 1236, 1261, 1286, 1311]],
] as const

const CABLE_PATH = CABLES.map(([tower, feet]) => feet.map((x) => `M${tower} 108L${x} 212`).join('')).join('')

function Skyline() {
  return (
    <svg className="road-layer road-skyline" viewBox="0 0 4320 360" preserveAspectRatio="none">
      <defs>
        <g id="geos-skyline">
          <path
            d="M40 236v-44q0-12 46-12t46 12v44zM150 236v-34q0-10 38-10t38 10v34zM262 236V112h12v124zM292 236v-96h10v96zM226 206h110v4H226zM340 236V184h44v-22h36v40h40v-64h52v62h34v-20h46v34h40v-24h56v46zM700 236L760 212H1440L1480 236h-12L1438 219H762L720 236zM899 236V104h12v132zM1175 236V104h12v132zM1330 236v-50h40v-26h44v76z"
            fill="#152851"
          />
          <path d={CABLE_PATH} stroke="#2a427a" strokeWidth="1.4" fill="none" />
          <path d="M268 109h.01M297 137h.01M905 101h.01M1181 101h.01" stroke="#e23a4e" strokeWidth="6" strokeLinecap="round" />
          <path
            d="M470 150h5v6h-5zM484 150h5v6h-5zM470 166h5v6h-5zM498 166h5v6h-5zM396 172h5v6h-5zM556 190h5v6h-5zM644 200h5v6h-5zM660 200h5v6h-5zM350 196h5v6h-5zM366 210h5v6h-5zM1344 196h5v6h-5zM1384 172h5v6h-5zM1398 188h5v6h-5z"
            fill="#ffd24a"
            opacity=".75"
          />
        </g>
      </defs>
      {SKYLINE_COPIES.map((x) => (
        <use key={x} href="#geos-skyline" x={x} />
      ))}
    </svg>
  )
}

function Lamps() {
  return (
    <svg className="road-layer road-lamps" viewBox="0 0 3060 360" preserveAspectRatio="none">
      <path d="M0 288H3060" stroke="#f6c21c" strokeWidth="5" strokeDasharray="38 30" />
      {LAMPS.map((x) => (
        <g key={x} transform={`translate(${x + 100} 0)`}>
          <path d="M27 117L-20 244H90L43 117z" fill="#ffd24a" opacity=".08" />
          <path d="M0 124h4v120h-4zM26 110h18v5h-18z" fill="#3b4c78" />
          <path d="M2 126q0-14 30-14" stroke="#3b4c78" strokeWidth="4" fill="none" />
          <path d="M30 117h10" stroke="#ffe9a3" strokeWidth="4" strokeLinecap="round" />
        </g>
      ))}
    </svg>
  )
}

function Van() {
  return (
    <svg className="road-van" viewBox="600 170 520 130">
      <defs>
        <linearGradient id="geos-beam" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#ffd24a" stopOpacity=".46" />
          <stop offset="1" stopColor="#ffd24a" stopOpacity="0" />
        </linearGradient>
      </defs>
      <ellipse cx="732" cy="284" rx="128" ry="5" fill="#050a16" opacity=".55" />
      <path className="van-beam" d="M850 246L1110 200V310L850 252z" fill="url(#geos-beam)" />
      <g className="van-body">
        <circle cx="612" cy="231" r="12" fill="#e23a4e" opacity=".22" />
        <path d="M612 264V198Q612 186 624 186H794L836 218Q850 222 850 236V256Q850 264 842 264z" fill="#f4f6fa" />
        <path d="M628 196h48v24h-48zM682 196h48v24h-48zM736 196h48v24h-48zM792 196H802L829 217H792z" fill="#1d3b75" />
        <rect x="612" y="232" width="236" height="5" fill="#143f90" />
        <rect x="612" y="240" width="237" height="2" fill="#f6c21c" />
        <path d="M708 226V258" stroke="#c3cad8" strokeWidth="1.5" />
        <rect x="842" y="245" width="8" height="7" rx="2" fill="#ffe07a" />
        <rect x="610" y="224" width="4" height="14" fill="#e23a4e" />
        <path d="M645 264a23 23 0 0 1 46 0zM777 264a23 23 0 0 1 46 0z" fill="#0e1730" />
      </g>
      {WHEELS.map((x) => (
        <g key={x} className="van-wheel">
          <circle cx={x} cy="264" r="17" fill="#0a0f1c" stroke="#3b4664" strokeWidth="3" />
          <path d={`M${x} 252v24M${x - 12} 264h24`} stroke="#3b4664" strokeWidth="2" />
          <circle cx={x} cy="264" r="6" fill="#aab3c6" />
        </g>
      ))}
    </svg>
  )
}

export function NightRoad() {
  return (
    <div aria-hidden className="night-road">
      <svg className="inset-0 h-full w-full" viewBox="0 0 1440 360" preserveAspectRatio="xMidYMax slice">
        <path
          d="M80 40h.01M190 96h.01M330 30h.01M410 84h.01M480 120h.01M560 28h.01M700 150h.01M760 52h.01M840 130h.01M980 40h.01M1100 76h.01M1250 34h.01M1390 96h.01"
          stroke="#dfe6f3"
          strokeWidth="2"
          strokeLinecap="round"
          opacity=".6"
        />
        <g className="lg:hidden">
          <circle cx="640" cy="66" r="78" fill="#f3e7b8" opacity=".05" />
          <circle cx="640" cy="66" r="52" fill="#f3e7b8" opacity=".09" />
          <circle cx="640" cy="66" r="30" fill="#f3e7b8" />
          <circle cx="630" cy="58" r="6" fill="#e0d09a" />
          <circle cx="651" cy="75" r="4" fill="#e0d09a" />
        </g>
      </svg>
      <Skyline />
      <svg className="inset-0 h-full w-full" viewBox="0 0 1440 360" preserveAspectRatio="none">
        <rect y="236" width="1440" height="8" fill="#0d1a38" />
        <rect y="244" width="1440" height="86" fill="#1c2743" />
        <path d="M0 244h1440v2H0zM0 328h1440v2H0z" fill="#33426a" />
        <rect y="330" width="1440" height="30" fill="#070f22" />
      </svg>
      <Lamps />
      <Van />
    </div>
  )
}
