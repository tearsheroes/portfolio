'use client'

import { useState, useEffect } from 'react'

export default function Loading() {
  const [show, setShow] = useState(true)

  useEffect(() => {
    // Minimum 3 seconds loading
    const timer = setTimeout(() => {
      setShow(false)
    }, 3000)
    return () => clearTimeout(timer)
  }, [])

  if (!show) return null

  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center p-4 overflow-hidden">
      <div className="w-full max-w-2xl aspect-[2027:1426] relative">
        <svg 
          viewBox="0 0 2027 1426" 
          fill="none" 
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full animate-pulse"
        >
          <defs>
            <linearGradient id="liquidGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#C026D3">
                <animate attributeName="stop-color" values="#C026D3; #8B5CF6; #ec4899; #C026D3" dur="5s" repeatCount="indefinite"/>
              </stop>
              <stop offset="50%" stopColor="#ec4899">
                <animate attributeName="stop-color" values="#ec4899; #C026D3; #3b82f6; #ec4899" dur="5s" repeatCount="indefinite"/>
              </stop>
              <stop offset="100%" stopColor="#3b82f6">
                <animate attributeName="stop-color" values="#3b82f6; #ec4899; #8B5CF6; #3b82f6" dur="5s" repeatCount="indefinite"/>
              </stop>
            </linearGradient>

            <g id="tool-figma">
              <path d="M-15,-25 L-15,30 L-2,18 L10,38 L18,34 L5,15 L20,15 Z" fill="url(#liquidGrad)" stroke="#ffffff" strokeWidth="4" strokeLinejoin="round"/>
            </g>

            <g id="tool-comfy">
              <rect x="-40" y="-25" width="80" height="50" rx="8" fill="url(#liquidGrad)" stroke="#ffffff" strokeWidth="4"/>
              <circle cx="-40" cy="-10" r="6" fill="#ffffff"/>
              <circle cx="-40" cy="10" r="6" fill="#ffffff"/>
              <circle cx="40" cy="0" r="6" fill="#ffffff"/>
              <line x1="-30" y1="-12" x2="15" y2="-12" stroke="#ffffff" strokeWidth="4" strokeLinecap="round"/>
              <line x1="-30" y1="5" x2="-5" y2="5" stroke="#ffffff" strokeWidth="4" strokeLinecap="round"/>
            </g>

            <g id="tool-ae">
              <path d="M0,-35 L35,0 L0,35 L-35,0 Z" fill="url(#liquidGrad)" stroke="#ffffff" strokeWidth="4" strokeLinejoin="round"/>
              <path d="M0,-15 L15,0 L0,15 L-15,0 Z" fill="#ffffff" opacity="0.8"/>
            </g>

            <g id="tool-pen">
              <path d="M0,-40 L20,-10 L10,-10 L10,20 L-10,20 L-10,-10 L-20,-10 Z" fill="url(#liquidGrad)" stroke="#ffffff" strokeWidth="4" strokeLinejoin="round"/>
              <circle cx="0" cy="-5" r="4" fill="#ffffff"/>
              <line x1="0" y1="-40" x2="0" y2="-15" stroke="#ffffff" strokeWidth="4"/>
            </g>

            <style>{`
              .master-container {
                transform-origin: center;
                animation: floatBreath 6s ease-in-out infinite alternate;
              }
              .p1 { --tx: 100px; --ty: -100px; --rot: 25deg; --delay: 0.0s; }
              .p2 { --tx: 140px; --ty: -20px; --rot: 15deg; --delay: 0.1s; }
              .p3 { --tx: 120px; --ty: 120px; --rot: -20deg; --delay: 0.2s; }
              .p4 { --tx: -50px; --ty: 50px; --rot: -5deg; --delay: 0.05s;}
              .p5 { --tx: -120px; --ty: 120px; --rot: -25deg; --delay: 0.15s;}
              .p6 { --tx: -150px; --ty: -30px; --rot: 15deg; --delay: 0.25s;}
              .piece {
                fill: url(#liquidGrad);
                transform-box: fill-box;
                transform-origin: center;
                animation: morphSnap 6s cubic-bezier(0.87, 0, 0.13, 1) infinite;
                animation-delay: var(--delay);
              }
              .shape-logo {
                transform-box: fill-box;
                transform-origin: center;
                animation: fadeLogo 6s cubic-bezier(0.87, 0, 0.13, 1) infinite;
                animation-delay: var(--delay);
              }
              .shape-tool {
                opacity: 0;
                animation: fadeTool 6s cubic-bezier(0.87, 0, 0.13, 1) infinite;
                animation-delay: var(--delay);
              }
              @keyframes morphSnap {
                0%, 15% { transform: translate(0, 0) rotate(0) scale(1) skew(0); opacity: 1; }
                30% { transform: translate(calc(var(--tx) * 0.8), calc(var(--ty) * 0.8)) rotate(var(--rot)) scale(0.9) skew(15deg); opacity: 0.9; }
                35% { transform: translate(var(--tx), var(--ty)) rotate(calc(var(--rot) * 1.2)) scale(0.85) skew(20deg); opacity: 0; }
                40% { transform: translate(calc(var(--tx) * -0.2), calc(var(--ty) * -0.2)) rotate(calc(var(--rot) * -0.5)) scale(1.05) skew(-5deg); opacity: 1; }
                45%, 100% { transform: translate(0, 0) rotate(0) scale(1) skew(0); opacity: 1; }
              }
              @keyframes fadeLogo {
                0%, 15% { opacity: 1; transform: scale(1); }
                25% { opacity: 0; transform: scale(0.5); }
                30%, 35% { opacity: 0; transform: scale(0); }
                40%, 100% { opacity: 1; transform: scale(1); }
              }
              @keyframes fadeTool {
                0%, 15% { opacity: 0; transform: scale(0.5) rotate(-45deg); }
                25% { opacity: 1; transform: scale(1.5) rotate(-10deg); filter: drop-shadow(0 0 15px #C026D3); }
                30% { opacity: 1; transform: scale(2.2) rotate(0deg); filter: drop-shadow(0 0 25px rgba(192, 38, 211, 1)); }
                35%, 100% { opacity: 0; transform: scale(0.5) rotate(0deg); }
              }
              @keyframes floatBreath {
                0% { transform: scale(0.98) translateY(10px); }
                100% { transform: scale(1.02) translateY(-20px); filter: drop-shadow(0 30px 40px rgba(192, 38, 211, 0.15));}
              }
            `}</style>
          </defs>

          <g className="master-container">
            <g className="piece p1">
              <path className="shape-logo" fillRule="evenodd" clipRule="evenodd" d="M1478 55.0999C1613.99 55.0999 1750.01 55.0999 1885.1 55.0999C1920.66 55.0999 1955.34 55.0999 1989.1 55.0999C1999.73 55.0999 2021.24 53.0259 2026.1 57.0999C2026.67 144.658 2026.33 231.342 2025.1 318C1933.01 318 1839.99 318 1747 318C1708.55 245.261 1634.19 168.072 1569.1 119.1C1557.83 110.89 1480.3 63.9519 1478 55.0999Z"/>
              <g transform="translate(1750, 180)">
                <use href="#tool-figma" className="shape-tool"/>
              </g>
            </g>
            
            <g className="piece p2">
              <path className="shape-logo" fillRule="evenodd" clipRule="evenodd" d="M1044.1 0.100098C1048.62 1.4391 1059.51 -0.364902 1062.1 2.1001C1063.33 68.6601 1063.67 134.34 1064 200C1064 219.516 1068.93 252.643 1061.1 267.1C1023.18 267.341 980.796 277.837 944 291C927.668 297.666 911.332 304.334 895 311C884.668 296.335 874.332 281.665 863.1 266.1C833.577 227.733 794.838 189.833 754.1 159.1C744.952 152.475 695.051 121.163 693.1 113.1C713.665 102.668 733.335 91.3321 752.1 79.1001C792.549 59.6901 836.533 43.9671 880.1 28.1001C916.44 17.0711 956.315 13.8251 999 4.1001C1014.33 3.6671 1029.67 2.3331 1044.1 0.100098Z"/>
              <g transform="translate(880, 150)">
                <use href="#tool-comfy" className="shape-tool"/>
              </g>
            </g>
            
            <path className="piece p3" fillRule="evenodd" clipRule="evenodd" d="M1120 1.00005C1170.71 -0.788953 1210.59 5.77605 1245 17C1283.51 29.559 1327.81 36.531 1368 53C1458.33 90.014 1535.98 143.35 1600.1 206C1619.33 223.662 1689.46 294.165 1692.1 317.1C1502.02 317.1 1310.98 317.1 1120 317.1C1120 212.344 1120 106.656 1120 1.00005Z"/>
            
            <path className="piece p4" fillRule="evenodd" clipRule="evenodd" d="M1404.1 386C1487.99 386.333 1571.01 386.667 1654 387C1671.92 388.724 1727.3 381.018 1736 389C1757.84 408.64 1778.56 491.102 1789.1 526C1805.64 573.713 1808.98 622.518 1815.1 670C1821.93 710.123 1818.15 763.574 1812 796C1802.39 846.7 1799.02 887.363 1784 933C1760.55 1004.24 1724.26 1057.52 1691.1 1116.1C1697.6 1135.84 1740.54 1167.09 1754.1 1182C1805.1 1233.66 1859.15 1282.28 1907.1 1334.1C1923.44 1351.66 1958.79 1394.36 1976.1 1403.1C1976.1 1405.33 1976.1 1406.67 1976.1 1407.1C1844.68 1407.67 1712.32 1407.33 1580 1407C1549 1376 1518 1345 1487 1313.1C1486.67 1313.1 1486.33 1313.1 1486 1313.1C1465.51 1331.96 1436.33 1343.37 1411 1355.1C1346.35 1388.22 1272.25 1410.34 1192 1425.1C1155.67 1425.1 1119.33 1425.1 1083 1425.1C1051.34 1425.1 1019.66 1425.1 987.1 1425.1C929.359 1416.38 856.232 1398.49 802 1372.1C773.954 1359.82 742.999 1350.39 720 1331.1C720 1331.67 720 1331.33 720 1330.1C740.331 1315.33 760.669 1299.66 780.1 1284C810.486 1260.49 836.086 1229.23 860.1 1200.1C871.477 1189.13 900.494 1135.45 911.1 1131.1C982.694 1167.85 1110.18 1182.17 1201 1155C1233.05 1145.41 1262.86 1132.02 1292 1120.1C1274.67 1103.33 1257.33 1085.66 1240 1067.1C1197.5 1027.39 1156.58 984.58 1115 943C1097 924.668 1079 906.332 1061 888C1063.33 885.334 1065.67 882.666 1067.1 880C1132.33 816.34 1196.67 752.66 1260.1 688.1C1338.66 766.659 1416.34 844.341 1493.1 922C1494.1 921.333 1496 920.667 1496.1 920C1503 907.335 1509 894.665 1515 881.1C1522.33 858.336 1529.67 834.664 1537 811C1562.86 712.325 1539.7 590.79 1494.1 508C1477.42 475.441 1455.33 445.947 1433 418C1423 408.001 1413 397.999 1402.1 387.1C1403.67 387.333 1404.33 386.667 1404.1 386Z"/>
            
            <g className="piece p5">
              <path className="shape-logo" fillRule="evenodd" clipRule="evenodd" d="M423.1 1111.1C424.1 1111.1 426 1111.1 427 1111.1C441.999 1133 457.002 1154 472 1175C509.099 1219.94 549.144 1261.76 595 1298C607.596 1307.95 619.885 1322.01 634.1 1329C634.1 1330.33 634.1 1331.67 634.1 1332.1C619.335 1340.67 603.665 1348.33 588 1355.1C553.054 1372.57 516.301 1382.03 474.1 1392C460.687 1395.46 440.479 1401.35 428 1401C408.812 1400.47 374.756 1415.92 354 1405.1C354 1312.68 354 1219.32 354 1126C375.114 1120.25 405.876 1124.05 423.1 1111.1Z"/>
              <g transform="translate(500, 1250)">
                <use href="#tool-ae" className="shape-tool"/>
              </g>
            </g>
            
            <g className="piece p6">
              <path className="shape-logo" fillRule="evenodd" clipRule="evenodd" d="M432.1 399.1C516.702 422.091 622.341 531.744 639.1 618.1C641.272 625.287 630.547 680.563 629 694C622.235 752.763 635.222 817.003 652.1 862.1C684.772 945.204 732.961 1011.14 795 1063C817.758 1082.02 848.007 1093.91 869.1 1113.1C832.682 1171.73 788.802 1216.08 738.1 1261C723.783 1274.73 699.461 1302.11 677 1306C560.334 1233.04 480.456 1126.94 417.1 999C402.569 967.391 366.631 872.461 369.1 845C368 835.668 365.1 826.332 364 816.1C358.065 790.303 353.387 746.112 358 710C358 697.668 358 685.332 358 672.1C363.687 630.577 365.486 597.61 375 564.1C391.052 509.981 403.519 448.718 432.1 399.1Z"/>
              <g transform="translate(600, 830)">
                <use href="#tool-pen" className="shape-tool"/>
              </g>
            </g>

            <path className="piece p4" fillRule="evenodd" clipRule="evenodd" d="M649.1 143C668.246 145.047 684.992 163.813 697.1 173C739.599 202.379 779.654 234.421 811 273.1C845.769 317.901 876.815 362.128 905.1 413C972.108 528.233 1000.77 737.564 962.1 883.1C950.049 934.215 935.853 980.471 917.1 1024.1C909.668 1041.66 901.332 1058.33 893 1074.1C868.661 1068.88 849.527 1047.07 830.1 1033.1C778.584 997.007 701.583 903.131 689 832C690.667 823.001 692.334 813.999 693.1 804.1C698.957 784.453 703.27 739.893 697.1 706C687.499 638.458 677.953 577.352 642.1 520.1C614.539 475.114 577.057 429.024 530.1 401C522.487 395.82 456.042 362.598 455 358.1C489.234 292.306 544.766 228.651 600 182C616.665 169.001 633.335 155.999 649.1 143Z"/>
            <path className="piece p6" fillRule="evenodd" clipRule="evenodd" d="M354.1 56.1C422.85 55.847 487.702 71.463 541 92C562.909 100.442 591.897 105.232 608 119.1C608 120.667 608 121.333 608 122C553.132 153.898 485.112 234.315 449 287C436.699 304.946 428.984 327.928 414.1 344.1C412.71 347.796 357.299 344.761 352.1 339C352.667 245.676 352.333 152.324 351.1 58.1C352.1 58.333 354 57.667 354.1 56.1Z"/>
            <path className="piece p6" fillRule="evenodd" clipRule="evenodd" d="M2 56C99.657 56.333 197.343 56.667 294.1 56.1C295.667 399.299 296.333 741.701 296.1 1083.1C296.1 1164.32 296.1 1244.67 296.1 1324.1C297.001 1339 300.405 1400.78 294.1 1407C198.01 1407.33 100.99 1407.67 4 1407.1C2.667 958.712 1.333 509.288 0 59.1C0.667 58.667 1.333 57.333 2 56Z"/>
          </g>
        </svg>
      </div>
    </div>
  )
}
