const BUS_PASS_URL = '#/transport'
const abs = 'absolute'
const roundedFont = '"M PLUS Rounded 1c", "Inter", system-ui, sans-serif'

const receipts = [
  { date: '05-07-2026', id: '2026/S/01620' },
  { date: '30-12-2027', id: '2027/S/01620' },
] as const

function CalendarIcon() {
  return (
    <svg
      aria-hidden="true"
      width="10"
      height="10"
      viewBox="0 0 10 10"
      fill="none"
      style={{ position: 'absolute', left: 5, top: 5 }}
    >
      <rect x=".5" y="1.7" width="9" height="7.8" rx=".7" stroke="currentColor" />
      <path d="M.5 3.5h9M2.1.8v1.7M7.9.8v1.7" stroke="currentColor" />
    </svg>
  )
}

function ReceiptCard({ receipt }: { receipt: (typeof receipts)[number] }) {
  const smallText: React.CSSProperties = {
    position: 'absolute',
    left: 14,
    top: 80,
    fontSize: 12,
    lineHeight: '16px',
    color: '#4d5a6a',
    whiteSpace: 'nowrap',
  }

  return (
    <article
      aria-label={`Receipt ${receipt.id}`}
      style={{
        position: 'relative',
        height: 139,
        borderRadius: 10,
        background: '#fff',
        boxShadow: '0 1px 4px rgba(0,0,0,.25)',
      }}
    >
      <div
        style={{
          position: 'absolute',
          left: 12,
          top: 8,
          width: 87,
          height: 21,
          borderRadius: 4,
          background: '#f6fffe',
          color: '#417d76',
        }}
      >
        <CalendarIcon />
        <span
          style={{
            position: 'absolute',
            left: 18,
            top: 2,
            fontSize: 11,
            fontWeight: 500,
            lineHeight: '16px',
            whiteSpace: 'nowrap',
          }}
        >
          {receipt.date}
        </span>
      </div>

      <div
        style={{
          position: 'absolute',
          right: 7,
          top: 7,
          width: 87,
          height: 21,
          boxSizing: 'border-box',
          padding: '3px 0 0 6px',
          borderRadius: 4,
          background: '#fff9e1',
          color: '#ff9634',
          fontSize: 11,
          fontWeight: 500,
          lineHeight: '15px',
          whiteSpace: 'nowrap',
        }}
      >
        {receipt.id}
      </div>

      <p
        style={{
          position: 'absolute',
          left: 14,
          top: 26,
          margin: 0,
          color: '#304c6e',
          fontSize: 21,
          fontWeight: 500,
          lineHeight: '31px',
        }}
      >
        ₹ 10,500
      </p>

      <p
        style={{
          position: 'absolute',
          right: 12,
          top: 29,
          margin: 0,
          color: '#000',
          fontSize: 19,
          fontWeight: 500,
          lineHeight: '28px',
          whiteSpace: 'nowrap',
        }}
      >
        E - Online
      </p>

      <p
        style={{
          position: 'absolute',
          left: 14,
          top: 58,
          margin: 0,
          color: '#304c6e',
          fontSize: 13,
          lineHeight: '19px',
        }}
      >
        (<em style={{ fontFamily: 'Arial, sans-serif' }}>Gathaman Patiya</em>)
      </p>

      <div style={smallText}>
        <div>Payment Details:</div>
        <div>Refrence No: 5058429007</div>
        <div>Refrence Date: {receipt.date}</div>
      </div>

      <span
        style={{
          position: 'absolute',
          right: 8,
          top: 115,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          width: 86,
          height: 21,
          borderRadius: 20,
          background: '#00d0b8',
          color: '#fff',
          fontSize: 11,
          fontWeight: 500,
        }}
      >
        Download
      </span>
    </article>
  )
}

export default function TransportReceipt() {
  return (
    <main
      style={{
        position: 'relative',
        isolation: 'isolate',
        width: '100%',
        maxWidth: 416,
        minHeight: '100dvh',
        margin: '0 auto',
        overflowX: 'hidden',
        background: '#e7e7e7',
        color: '#000',
        fontFamily: roundedFont,
      }}
    >
      <style>
        {`
          @import url("https://fonts.googleapis.com/css2?family=Inter:wght@400;700&family=M+PLUS+Rounded+1c:wght@300;400;500;800&display=swap");
          * { box-sizing: border-box; }
        `}
      </style>

      <header style={{ position: 'relative', height: 64, background: '#000', color: '#fff' }}>
        <a
          href={BUS_PASS_URL}
          aria-label="Back to Bus Pass"
          style={{
            position: 'absolute',
            left: 7,
            top: 10,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: 44,
            height: 44,
            color: '#fff',
          }}
        >
          <svg
            aria-hidden="true"
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M14 8H2m6-6L2 8l6 6" />
          </svg>
        </a>

        <h1
          style={{
            position: 'absolute',
            left: 62,
            top: 21,
            margin: 0,
            fontSize: 19,
            fontWeight: 800,
            lineHeight: '22px',
            whiteSpace: 'nowrap',
          }}
        >
          Transport Summary
        </h1>

        <span
          style={{
            position: 'absolute',
            right: 15,
            top: 21,
            fontSize: 15,
            fontWeight: 500,
            lineHeight: '22px',
            whiteSpace: 'nowrap',
          }}
        >
          Pay Fees
        </span>
      </header>

      <nav aria-label="Transport" style={{ position: 'relative', height: 59 }}>
        <a
          href={BUS_PASS_URL}
          style={{
            position: 'absolute',
            left: 20,
            top: 11,
            color: 'rgba(48,76,110,.55)',
            fontSize: 14,
            fontWeight: 500,
            lineHeight: '21px',
            textDecoration: 'none',
            whiteSpace: 'nowrap',
          }}
        >
          Bus Pass
        </a>

        <span
          aria-current="page"
          style={{
            position: 'absolute',
            left: 100,
            top: 11,
            display: 'flex',
            alignItems: 'flex-start',
            gap: 8,
            width: 94,
            height: 32,
            paddingLeft: 1,
            borderBottom: '2px solid #000',
            color: '#304c6e',
            fontFamily: 'Inter, system-ui, sans-serif',
            fontSize: 17,
            lineHeight: '21px',
          }}
        >
          Receipt
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
              width: 21,
              height: 21,
              marginTop: 2,
              borderRadius: '50%',
              background: '#4d5a6a',
              color: '#fff',
              fontSize: 14,
              fontWeight: 700,
            }}
          >
            2
          </span>
        </span>
      </nav>

      <section
        aria-label="Receipts"
        style={{
          display: 'grid',
          gap: 14,
          marginLeft: 11,
          marginRight: 11,
        }}
      >
        {receipts.map((receipt) => (
          <ReceiptCard key={receipt.id} receipt={receipt} />
        ))}
      </section>
    </main>
  )
}