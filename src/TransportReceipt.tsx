const BUS_PASS_URL = "#/transport";



const receipts = [

  { date: "05-07-2026", id: "2026/S/01620" },

  { date: "30-12-2027", id: "2027/S/01620" },

] as const;



const roundedFont = '"M PLUS Rounded 1c", "Inter", system-ui, sans-serif';



function CalendarIcon() {

  return (

    <svg

      aria-hidden="true"

      className="absolute left-[5px] top-[5px]"

      width="10"

      height="10"

      viewBox="0 0 10 10"

      fill="none"

    >

      <rect x=".5" y="1.7" width="9" height="7.8" rx=".7" stroke="currentColor" />

      <path d="M.5 3.5h9M2.1.8v1.7M7.9.8v1.7" stroke="currentColor" />

    </svg>

  );

}



function ReceiptCard({ receipt }: { receipt: (typeof receipts)[number] }) {

  return (

    <article

      aria-label={`Receipt ${receipt.id}`}

      className="relative h-[139px] rounded-[10px] bg-white shadow-[0_1px_4px_rgba(0,0,0,0.25)]"

    >

      <div className="absolute left-[12px] top-[8px] h-[21px] w-[87px] rounded-[4px] bg-[#f6fffe] text-[#417d76]">

        <CalendarIcon />

        <span className="absolute left-[18px] top-[2px] whitespace-nowrap text-[11px] font-medium leading-[16px]">

          {receipt.date}

        </span>

      </div>



      <div className="absolute right-[7px] top-[7px] h-[21px] w-[87px] whitespace-nowrap rounded-[4px] bg-[#fff9e1] pl-[6px] pt-[3px] text-[11px] font-medium leading-[15px] text-[#ff9634]">

        {receipt.id}

      </div>



      <p className="absolute left-[14px] top-[26px] m-0 text-[21px] font-medium leading-[31px] text-[#304c6e]">

        ₹ 10,500

      </p>

      <p className="absolute right-[12px] top-[29px] m-0 whitespace-nowrap text-[19px] font-medium leading-[28px] text-black">

        E - Online

      </p>



      <p className="absolute left-[14px] top-[58px] m-0 text-[13px] font-medium leading-[19px] text-[#304c6e]">

        (<em className="font-normal" style={{ fontFamily: "Arial, sans-serif" }}>Gathaman Patiya</em>)

      </p>



      <div className="absolute left-[14px] top-[80px] whitespace-nowrap text-[13px] font-light leading-[16px] text-[#4d5a6a]">

        <div>Payment Details:</div>

        <div>Refrence No: <span className="font-normal">5058429007</span></div>

        <div>Refrence Date: <span className="font-normal">{receipt.date}</span></div>

      </div>



      <span className="absolute right-[8px] top-[115px] inline-flex h-[21px] w-[86px] items-center justify-center rounded-full bg-[#00d0b8] text-[11px] font-medium leading-[16px] text-white">

        Download

      </span>

    </article>

  );

}



export default function TransportReceipt() {

  return (

    <main

      className="relative isolate mx-auto min-h-[865px] w-full max-w-[412px] bg-[#e7e7e7] text-black"

      style={{ fontFamily: roundedFont }}

    >

      <style>{`

        @import url("https://fonts.googleapis.com/css2?family=Inter:wght@400;700&family=M+PLUS+Rounded+1c:wght@300;400;500;800&display=swap");

      `}</style>



      <header className="relative h-[64px] bg-black text-white">

        <a

          href={BUS_PASS_URL}

          aria-label="Back to Bus Pass"

          className="absolute left-[7px] top-[10px] flex h-[44px] w-[44px] items-center justify-center text-white"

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

        <h1 className="absolute left-[62px] top-[21px] m-0 whitespace-nowrap text-[19px] font-extrabold leading-[22px]">

          Transport Summary

        </h1>

        <span className="absolute right-[19px] top-[21px] whitespace-nowrap text-[16px] font-medium leading-[22px]">

          Pay Fees

        </span>

      </header>



      <nav aria-label="Transport" className="relative h-[59px]">

        <a

          href={BUS_PASS_URL}

          className="absolute left-[23px] top-[11px] whitespace-nowrap text-[14px] font-medium leading-[21px] text-[rgba(48,76,110,0.55)] no-underline"

        >

          Bus Pass

        </a>



        <span

          aria-current="page"

          className="absolute left-[111px] top-[11px] flex h-[32px] w-[94px] items-start gap-[8px] border-b-2 border-black pl-px text-[17px] leading-[21px] text-[#304c6e]"

          style={{ fontFamily: '"Inter", system-ui, sans-serif' }}

        >

          Receipt

          <span className="mt-[2px] inline-flex h-[21px] w-[21px] shrink-0 items-center justify-center rounded-full bg-[#4d5a6a] text-[14px] font-bold text-white">

            2

          </span>

        </span>

      </nav>



      <section aria-label="Receipts" className="ml-[13px] mr-[14px] grid gap-[17px]">

        {receipts.map((receipt) => (

          <ReceiptCard key={receipt.id} receipt={receipt} />

        ))}

      </section>

    </main>

  );

}

