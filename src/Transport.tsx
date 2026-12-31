import { useEffect, useState } from "react";

const FONT_CSS = `
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;600;700&family=Plus+Jakarta+Sans:wght@500&family=Poppins:wght@300&family=M+PLUS+Rounded+1c:wght@100;500;700;800&display=swap');
.tr-root{font-family:'Inter',sans-serif}
.tr-round{font-family:'M PLUS Rounded 1c','Inter',sans-serif}
`;

const pad = (n: number) => String(n).padStart(2, "0");
const formatDate = (d: Date) => `${pad(d.getDate())}-${pad(d.getMonth() + 1)}-${d.getFullYear()}`;
const formatTime = (d: Date) => `${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;

function useNow() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const tick = () => setNow(new Date());
    const id = window.setInterval(tick, 1000);
    const onVisible = () => {
      if (document.visibilityState === "visible") tick();
    };
    document.addEventListener("visibilitychange", onVisible);
    window.addEventListener("focus", tick);
    window.addEventListener("pageshow", tick);
    return () => {
      window.clearInterval(id);
      document.removeEventListener("visibilitychange", onVisible);
      window.removeEventListener("focus", tick);
      window.removeEventListener("pageshow", tick);
    };
  }, []);
  return now;
}

function goBackToDashboard() {
  window.history.pushState(null, "", window.location.pathname + window.location.search);
  window.dispatchEvent(new HashChangeEvent("hashchange"));
}

const abs = "absolute";

export default function Transport() {
  const now = useNow();
  const scale = 424 / 412; // design frame is 412 x 865, fitted to 424 x 924

  return (
    <div className="tr-root relative overflow-hidden bg-[#e7e7e7]" style={{ width: 430, height: 894 }}>
      <style>{FONT_CSS}</style>
      <div className={abs} style={{ left: 4, top: 0, width: 412, height: 865, transform: `scale(${scale})`, transformOrigin: "top left" }}>
        {/* Header */}
        <div className={`${abs} bg-black`} style={{ left: -4, top: 0, width: 417, height: 64 }} />
        <button
          type="button"
          aria-label="Back"
          onClick={goBackToDashboard}
          className={`${abs} flex items-center justify-start bg-transparent p-0`}
          style={{ left: 22, top: 16, width: 40, height: 32 }}
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginLeft: 12 }}>
            <path d="M15 8H2M8 2L2 8l6 6" />
          </svg>
        </button>
        <div className={`${abs} tr-round text-white`} style={{ left: 62, top: 21, fontSize: 19, fontWeight: 800, lineHeight: "22px", whiteSpace: "nowrap" }}>
          Transport Summary
        </div>
        <div className={`${abs} tr-round text-white`} style={{ left: 329, top: 21, fontSize: 16, fontWeight: 500, lineHeight: "22px", whiteSpace: "nowrap" }}>
          Pay Fees
        </div>

        {/* Tabs
        <div className={`${abs} tr-round text-black`} style={{ left: 16, top: 72, fontSize: 18, fontWeight: 500, lineHeight: "27px" }}>Bus Pass</div>
        <div className={`${abs} bg-black`} style={{ left: 17, top: 105, width: 74, height: 2 }} />
        <div className={abs} style={{ left: 124, top: 77, fontSize: 13, lineHeight: "17px",fontWeight: 500, color: "rgba(25, 41, 67, 0.5)" }}>Receipt</div>
        <div className={`${abs} flex items-center justify-center rounded-full text-white`} style={{ left: 181, top: 74, width: 21, height: 21, background: "#2c354d", fontSize: 14, fontWeight: 700 }}>2</div> */}

{/* Tabs */}
<div
  className={`${abs} tr-round text-black`}
  style={{
    left: 16,
    top: 72,
    fontSize: 18,
    fontWeight: 500,
    lineHeight: '27px',
  }}
>
  Bus Pass
</div>

<div
  className={`${abs} bg-black`}
  style={{ left: 17, top: 105, width: 74, height: 2 }}
/>

<a
  href="#/transport/receipt"
  aria-label="Open receipts, 2 receipts"
  className={`${abs} block text-decoration-none`}
  style={{
    left: 124,
    top: 74,
    width: 78,
    height: 21,
    color: 'rgba(25, 41, 67, 0.5)',
    textDecoration: 'none',
  }}
>
  <span
    style={{
      position: 'absolute',
      left: 0,
      top: 3,
      fontSize: 13,
      lineHeight: '17px',
      fontWeight: 500,
      whiteSpace: 'nowrap',
    }}
  >
    Receipt
  </span>

  <span
    className="flex items-center justify-center rounded-full text-white"
    style={{
      position: 'absolute',
      left: 57,
      top: 0,
      width: 21,
      height: 21,
      background: '#2c354d',
      fontSize: 14,
      fontWeight: 700,
    }}
  >
    2
  </span>
</a>
        {/* Bus pass card */}
        <div className={`${abs} overflow-hidden`} style={{ left: 5, top: 112, width: 402, height: 500, borderRadius: 12 }}>
          <img src="/assets/pass-bg.png" alt="" className={abs} style={{ left: -2, top: 0, width: 409, height: 500, objectFit: "cover" }} />

          {/* Ellipse 34635: dark blurred glow, strongest blur at top/outer edge */}
          <div
            className={abs}
            style={{
              left: -40, top: -90, width: 480, height: 190, borderRadius: "50%", background: "#908a8a",
              filter: "blur(45px)",
              WebkitMaskImage: "linear-gradient(to top, transparent 0%, #000 65%)",
              maskImage: "linear-gradient(to top, transparent 0%, #000 65%)",
            }}
          />

          {/* white blend layer blur: top/left fade out, right/bottom subtle white lines */}
          <div
  className={abs}
  style={{
    left: 70,
    top: 245,
    width: 332,
    height: 57,
    boxSizing: "border-box",
    zIndex: 0,
    pointerEvents: "none",
    background:
      "linear-gradient(100deg, rgba(255,255,255,0) 0%, rgba(255,255,255,.3) 30%, rgba(255,255,255,.72) 70%, rgba(255,255,255,.72) 100%)",
    borderRight: "1px solid rgba(255,255,255,.7)",
    borderBottom: "1px solid rgba(255,255,255,.7)",
    WebkitMaskImage: "linear-gradient(to bottom, transparent 0%, #000 45%)",
    maskImage: "linear-gradient(to bottom, transparent 0%, #000 45%)",
  }}
/>

          <img src="/assets/avatar.png" alt="Student" className={abs} style={{ left: 7, top: 15, width: 77, height: 103, borderRadius: 15, objectFit: "cover" }} />

          <div
  className={`${abs} bg-black`}
  style={{
    left: 176,
    top: 78,
    width: 220,
    height: 32,
    borderRadius: "15px 0px 0px 15px",
  }}
/>
          <div className={abs} style={{ left: 201, top: 86, width: 191, height: 16, fontSize: 13, lineHeight: "16px", color: "#fff", whiteSpace: "nowrap" }}>
            Bus Pass No.<b style={{ fontWeight: 700 }}>27/S/6989/014</b>
          </div>

          <div
  className={`${abs} bg-black`}
  style={{
    left: 320,
    top: 30,
    width: 76,
    height: 32,
    borderRadius: "15px 0 0 15px",
  }}
/>
          <div className={abs} style={{ left: 343, top: 37, fontSize: 14, fontWeight: 600, lineHeight: "17px", color: "#fff" }}>Active</div>

          <img src="/assets/bus.png" alt="Bus" className={abs} style={{ left: 242, top: 22, width: 66, height: 49, objectFit: "cover" }} />
          <div className={abs} style={{ left: 246, top: 42, width: 13, height: 6, background: "#667d7f", filter: "blur(2px)", borderRadius: 3 }} />

          {/* Details */}
          <div
  className={abs}
  style={{
    left: 6,
    top: 140,
    width: 330,
    fontFamily: "'Plus Jakarta Sans',sans-serif",
    letterSpacing: '0.1em',
    fontSize: 16,
    fontWeight: 600,
    lineHeight: "23px",
    color: "#000",
    whiteSpace: "nowrap",
  }}
>
  MEVADA RACHIT JITENDRABHAI
</div>
          <div className={abs} style={{ left: 4, top: 170, fontSize: 16, fontWeight: 500, lineHeight: "19px", color: "#000", whiteSpace: "nowrap" }}>
            (Sem - 4 | 26011030110016 | SPCE-CE-4)
          </div>

          <div className={abs} style={{ left: 4, top: 198, width: 380 }}>
            <div style={{ fontSize: 13, fontWeight: 500, lineHeight: "16px" }}>Pickup Point</div>
            <div className="tr-round" style={{ fontSize: 17, fontWeight: 600, lineHeight: "22px", whiteSpace: "nowrap" }}>
              Gathaman Patiya - <span style={{ fontWeight: 100 }}>ગાથામણ પાટિયા</span>
            </div>
          </div>
          <div className={abs} style={{ left: 4, top: 245, width: 380 }}>
            <div style={{ fontSize: 13, fontWeight: 500, lineHeight: "16px" }}>Shift &amp; Timings</div>
            <div className="tr-round" style={{ fontSize: 17, fontWeight: 600, lineHeight: "22px" }}>
              Shift-1 (Morning Shift)(09:00 AM to 04:00 PM)
            </div>
          </div>
          <div className={abs} style={{ left: 4, top: 313, width: 380 }}>
            <div style={{ fontSize: 13, fontWeight: 500, lineHeight: "16px" }}>Duration</div>
            <div className="tr-round" style={{ fontSize: 17, fontWeight: 600, lineHeight: "22px" }}>01-01-2027 to 30-06-2027</div>
          </div>
          <div className={abs} style={{ left: 4, top: 356, width: 380 }}>
            <div style={{ fontSize: 13, fontWeight: 500, lineHeight: "16px", fontFamily: "Poppins,sans-serif" }}>Route</div>
            <div className="tr-round" style={{ fontSize: 17, fontWeight: 600, lineHeight: "22px" }}>R007 - SPU-Palanpur 2</div>
          </div>

          {/* Fees */}
          {/* {[
            { left: 4, label: "Fees amount", value: "₹ 10,500", color: "#0c5191", size: 16 },
            { left: 113, label: "Fees Paid", value: "₹ 10,500", color: "#1dca0b", size: 16},
            { left: 197, label: "Pending Amount", value: "₹ 0", color: "#000", size: 18 },
          ].map((f) => (
            <div key={f.label} className={abs} style={{ left: f.left, top: 375, whiteSpace: "nowrap" }}>
              <div style={{ fontSize: 15, fontWeight: 600, lineHeight: "23px" }}>{f.label}</div>
              <div style={{ fontFamily: "'Arial Rounded MT Bold',Arial,sans-serif", fontSize: f.size, lineHeight: "23px", color: f.color }}>{f.value}</div>
            </div>
          ))} */}

          {/* Fees */}
{[
  { left: 4, label: "Fees amount", value: "₹ 10,500", color: "#5695cf", size: 16 },
  { left: 113, label: "Fees Paid", value: "₹ 10,500", color: "#1dca0b", size: 16 },
  { left: 197, label: "Pending Amount", value: "₹ 0", color: "#000", size: 18 },
].map((f) => (
  <div
    key={f.label}
    className={abs}
    style={{ left: f.left, top: 400, whiteSpace: "nowrap" }}
  >
    <div style={{ fontSize: 15, fontWeight: 500, lineHeight: "23px" }}>
      {f.label}
    </div>
    <div
      style={{
        fontFamily: "'Arial Rounded MT Bold', Arial, sans-serif",
        fontSize: f.size,
        fontWeight: 700,
        lineHeight: "23px",
        color: f.color,
      }}
    >
      {f.value}
    </div>
  </div>
))}
        </div>

        {/* Live date & time */}
        <div className={`${abs} text-center`} style={{ left: 0, top: 628, width: 412, fontSize: 17, fontWeight: 600, lineHeight: "21px", color: "#003d76" }}>
          {formatDate(now)}
        </div>
        <div className={`${abs} tr-round text-center`} style={{ left: 0, top: 645, width: 412, fontSize: 40, fontWeight: 700, lineHeight: "59px", color: "#003d76" }}>
          {formatTime(now)}
        </div>
      </div>
    </div>
  );
}

