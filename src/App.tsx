import { useEffect, useRef, useState, type ReactNode } from 'react'
import Transport from './Transport'
import TransportReceipt from './TransportReceipt'
const assets = {
  student: '9e9a55499940ae9a.png',
  menu: 'b83411c5b84b6f3d.svg',
  dots: '0855912784ad548e.png',
  attendance: '21d0d9dfe681ffa2.png',
  progress: '41379016ad6b581f.svg',
  arrowTop: '92cc55e907673a7a.svg',
  arrowBottom: 'f88d2c852c9e7adb.svg',
  arrow: 'abdb4e15204b3571.svg',
  lowerArrows: 'cf8096a10196800f.svg',
  fees: '765ada5cc50e8254.png',
  payment: '0125c74eb663ccc4.svg',
  hourglass: '2c2ff531b6662baa.png',
  timetable: '1b2a5bfcc292fc78.png',
  activePeriod: '50909588a2dcd9a7.svg',
  period: '718fce072552468b.svg',
  divider: '8947291d305ca088.svg',
  lms: 'a74fd19345eb1ee0.png',
  course: 'a6ef78730259511a.png',
  mentor: 'e451b2fedc96e464.png',
  phoneCircle: 'a732a90c40a754e7.svg',
  phone: '63fba4672eeac34a.png',
  mailCircle: '1baa7e2b5a8ae095.svg',
  mail: '9a600c70b784df5f.svg',
  announcement: '8f3cdb2eae4e75e1.png',
  transport: '31d012b5dc0dd3f8.png',
  result: '22f212ad99980291.png',
  feedback: 'b451a71daa08d155.png',
  hostelLeave: '36c849d3c046f9e8.png',
  hostel: 'fb43d14ed5914e60.png',
  event: '54de142bf8043250.png',
  document: '0e16fd02018c5294.png',
  gate: '37ab0ccbba50646b.png',
} as const

type AssetName = keyof typeof assets

function Art({ name, className = '' }: { name: AssetName; className?: string }) {
  return <img alt="" draggable={false} src={`/assets/${assets[name]}`} className={`block max-w-none ${className}`} />
}

function Portrait({ name, initials, className }: { name: 'student' | 'mentor'; initials: string; className: string }) {
  const [failed, setFailed] = useState(false)
  return (
    <div className={`relative grid shrink-0 place-items-center overflow-hidden rounded-full ${className}`}>
      {failed ? (
        <span aria-hidden="true" className="grid size-full place-items-center bg-[#e5efee] text-[14px] text-[#1a5657]">{initials}</span>
      ) : (
        <img
          alt=""
          src={`/assets/${assets[name]}`}
          onError={() => setFailed(true)}
          className={name === 'student' ? 'absolute top-0 left-[-2.27%] size-[102.27%] max-w-none' : 'size-full object-cover'}
        />
      )}
    </div>
  )
}

function SectionTitle({ title, icon, arrow = 'single', children }: {
  title: string
  icon: AssetName
  arrow?: 'single' | 'split' | 'current' | 'other'
  children?: ReactNode
}) {
  const iconSize =
    icon === 'dots' ? 'h-[7px] w-[18px]' : icon === 'timetable' ? 'size-[20px]' : 'size-[15px]'
  return (
    <div className="relative flex h-[27px] items-center gap-[8px]">
      <span className={`relative block shrink-0 overflow-hidden ${iconSize} ${icon === 'timetable' ? 'mr-[-5px]' : ''} ${icon === 'dots' && arrow === 'current' ? 'ml-[7px] mr-[-4px]' : ''} ${arrow === 'other' ? 'mr-[-2px]' : ''}`}>
        <Art name={icon} className={icon === 'lms' ? 'absolute top-0 left-0 size-[152.38%]' : 'size-full object-cover'} />
      </span>
      <h2 className="font-medium-face text-[18px] leading-[27px]">{title}</h2>
      {children}
      {arrow === 'split' ? (
        <span aria-hidden="true" className="absolute top-[5px] right-0 h-[16px] w-[9px]">
          <Art name="arrowTop" className="absolute top-[3.5px] right-[-1px] rotate-45" />
          <Art name="arrowBottom" className="absolute top-[10.5px] right-[-1px] -rotate-45" />
        </span>
      ) : arrow === 'single' ? (
        <Art name="arrow" className="absolute top-[5px] right-0" />
      ) : (
        <span className="absolute top-[5px] right-[7px] h-[16px] w-[9px] overflow-hidden">
          <Art name="lowerArrows" className={`absolute left-0 ${arrow === 'other' ? 'bottom-0' : 'top-0'}`} />
        </span>
      )}
    </div>
  )
}

function Semester({ fees = false }: { fees?: boolean }) {
  return (
    <div className={`font-semibold-face flex h-[54px] w-[72px] shrink-0 flex-col items-center rounded-[6px] pt-[5px] ${fees ? 'bg-[#f7edee] text-[#dd5346]' : 'bg-[#f2f8f8] text-[#1a5657]'}`}>
      <span className="text-[12px] leading-[17px]">Semester</span>
      <span className="text-[18px] leading-[27px]">4</span>
    </div>
  )
}

function StudentHeader() {
  return (
    <header className="flex h-[79px] items-center gap-[17px] bg-black pr-[15px] pl-[20px] pt-[-15px] text-white">
      <Portrait name="student" initials="RM" className="size-[44px] bg-white" />
      <div className="min-w-0 flex-1">
        <h1 className="max-w-[294px] truncate bg-[linear-gradient(90deg,#ffe71f_6.209%,#de0101_43.79%,white_75.072%)] bg-clip-text text-[18px] leading-[27px] text-transparent">HI, MEVADA RACHIT JITENDRA...</h1>
        <p className="mt-px text-[12px] leading-[18px]">IV CE - II | Roll No. 59 | Batch A3</p>
      </div>
      <Art name="menu" className="shrink-0" />
    </header>
  )
}

function Attendance() {
  return (
    <section>
      <SectionTitle title="Attendance" icon="attendance" arrow="split" />
      <div className="mt-[5px] flex h-[68px] items-center gap-[clamp(7px,3.3vw,14px)] rounded-[11px] bg-white px-[8px]">
        <Semester />
        <div className="font-medium-face min-w-0 flex-1">
          <p className="ml-[-1px] whitespace-pre text-[15px] leading-[20.94px] text-[#5d5d5d]"><span className="text-[#a1a1a1]">A.Y.</span>{'   '}2026-27 -Even</p>
          <div className="mt-[3px] flex items-center gap-[min(3vw,12px)]">
            <span className="relative block h-[5px] min-w-0 max-w-[223px] flex-1 overflow-hidden rounded-full bg-[#a1a1a1]">
              <Art name="progress" className="absolute top-0 right-0" />
            </span>
            <span className="text-[18px] leading-[25.128px] text-[#2eb934]">97.67%</span>
          </div>
        </div>
      </div>
    </section>
  )
}

function PendingFees() {
  return (
    <section className="mt-[20px] -translate-x-px">
      <SectionTitle title="Pending Fees" icon="fees" />
      <div className="relative mt-[3px] flex h-[77px] items-end gap-[clamp(8px,4vw,17px)] rounded-[11px] border-2 border-white bg-[#f5f5f5] px-[6px] pb-[8px]">
        <Semester fees />
        <div className="text-[#eb483e]">
          <p className="font-medium-face flex items-baseline gap-[7px] text-[23px] leading-[32.108px]">₹ <span className="font-semibold-face">0</span></p>
          <p className="font-medium-face mt-[5px] flex h-[19px] w-[131px] items-center gap-[10px] rounded-[6px] bg-[#f7edee] pl-[7px] text-[10px] leading-[13.96px]">
            <Art name="hourglass" className="h-[9px] w-[6px] object-cover" />
            24-12-2026 12:00 AM
          </p>
        </div>
        <span className="font-medium-face absolute top-[3px] right-[3px] flex h-[25px] w-[76px] items-center justify-center gap-[7px] rounded-[7px] bg-[#3a8d40] text-[12px] leading-[16.752px] text-white">
          <Art name="payment" className="rotate-180" /> Pay
        </span>
      </div>
    </section>
  )
}

const twoDigits = (value: number) => String(value).padStart(2, '0')

function useLocalDate() {
  const [date, setDate] = useState(() => new Date())
  useEffect(() => {
    let timer: number
    function refresh() {
      window.clearTimeout(timer)
      const today = new Date()
      setDate(today)
      const midnight = new Date(today.getFullYear(), today.getMonth(), today.getDate() + 1)
      timer = window.setTimeout(refresh, midnight.getTime() - today.getTime() + 100)
    }
    refresh()
    window.addEventListener('focus', refresh)
    window.addEventListener('pageshow', refresh)
    document.addEventListener('visibilitychange', refresh)
    return () => {
      window.clearTimeout(timer)
      window.removeEventListener('focus', refresh)
      window.removeEventListener('pageshow', refresh)
      document.removeEventListener('visibilitychange', refresh)
    }
  }, [])
  return {
    label: `${twoDigits(date.getDate())}/${twoDigits(date.getMonth() + 1)}`,
    iso: `${date.getFullYear()}-${twoDigits(date.getMonth() + 1)}-${twoDigits(date.getDate())}`,
  }
}

function Timetable() {
  const date = useLocalDate()
  return (
    <section className="mt-[20px] -ml-px">
      <SectionTitle title="Time Table" icon="timetable" arrow="split" />
      <div className="mt-[7px] overflow-hidden rounded-[10px]">
        <div className="flex h-[39px] gap-[2px]">
          <time dateTime={date.iso} className="font-semibold-face grid w-[87px] shrink-0 place-items-center bg-white text-[18px] text-[#757575]">{date.label}</time>
          <ol aria-label="Periods" className="flex min-w-0 flex-1 items-center gap-[clamp(4px,3.3vw,14px)] bg-white pl-[9px]">
            {[1, 2, 3, 4, 5].map((period) => (
              <li key={period} className={`relative grid size-[28px] shrink-0 place-items-center text-[14px] ${period === 1 ? 'text-white' : 'text-[#767676]'}`}>
                <Art name={period === 1 ? 'activePeriod' : 'period'} className="absolute inset-0" />
                <span className="relative">{period}</span>
              </li>
            ))}
          </ol>
        </div>
        <div className="font-medium-face relative mt-[2px] flex h-[95px] bg-white text-[12px]">
          <div className="w-[87px] shrink-0 pt-[9px] pr-[15px] text-right">
            <p className="inline-flex h-[18px] w-[56px] items-center justify-center rounded-[6px] bg-[#e7f3f6] text-[13px] text-[#349c9f]">Lecture</p>
            <p className="leading-[19px]">09:00 AM<br />To<br />09:55 AM</p>
          </div>
          <Art name="divider" className="absolute top-[46.5px] left-[51.5px] rotate-90" />
          <div className="space-y-[0px] pt-[17px] pl-[16px] leading-[21px]">
            <p className="text-[13px]">2ET1030403T - COA</p>
            <p className="text-[13px] text-[#757575]">NMR</p>
            <p className="text-[#757575] tracking-[-0.02em]">Class Room - BF 2</p>
          </div>
        </div>
      </div>
    </section>
  )
}

const courses = [
  ['Computer', 'Organisation &', 'Architecture pr...'],
  ['Computer', 'Organisation &', 'Architecture'],
  ['Computer', 'Network', 'Practical'],
]

function Lms() {
  return (
    <section className="mt-[20px]">
      <SectionTitle title="LMS" icon="lms">
        <span className="font-semibold-face ml-[-1px] rounded-[7px] bg-[#f7edee] px-[5px] text-[12px] leading-[19px] text-[#df534c]">Sem - 4</span>
      </SectionTitle>
      <ul className="mt-[4px] -mr-[11px] flex gap-[10px] overflow-hidden min-[500px]:mr-0">
        {courses.map((course, index) => (
          <li key={course.join(' ')} className="font-medium-face relative h-[76px] w-[149px] flex-none rounded-[8px] bg-[#1a4845] text-center text-[13px] leading-[18px] text-white min-[500px]:w-auto min-[500px]:flex-1">
            <Art name="course" className="absolute inset-0 size-full rounded-[24px] object-cover" />
            <p className={`relative ${index === 2 ? 'pt-[13px]' : 'pt-[11px]'}`}>
              {course.map((line) => <span key={line} className="block">{line}</span>)}
            </p>
          </li>
        ))}
      </ul>
    </section>
  )
}

function CurrentMentor() {
  return (
    <section className="mt-[22px]">
      <SectionTitle title="Current Mentor" icon="dots" arrow="current" />
      <div className="relative mt-[4px] flex min-h-[112px] gap-[19px] rounded-[13px] bg-white pl-[5px] pr-[12px]">
        <Portrait name="mentor" initials="KP" className="mt-[16.63px] h-[72.583px] w-[71.903px]" />
        <div className="min-w-0 pt-[10px] pb-[38px]">
          <p className="font-medium-face text-[17px] leading-[22px] text-[#535353]">Ms. Khyatiben AvinashKumar<br />Prajapati</p>
          <p className="mt-px text-[11px] leading-[16.5px] text-[#7e7e7e]">CE | Assistant Professor | Abs-1</p>
        </div>
        <div className="absolute right-[11.6px] bottom-[12px] flex gap-[9.66px]" aria-hidden="true">
          <span className="relative grid place-items-center">
            <Art name="phoneCircle" />
            <Art name="phone" className="absolute h-[12.42px] w-[12.145px] object-cover" />
          </span>
          <span className="relative grid place-items-center">
            <Art name="mailCircle" />
            <Art name="mail" className="absolute" />
          </span>
        </div>
      </div>
    </section>
  )
}

type OtherTile = { label: string; name: AssetName; x: number; top: number; labelTop: number; wrapper: string; art?: string; link?: true }

const otherTiles: OtherTile[] = [
  { label: 'Announcement', name: 'announcement', x: 14.54, top: 15, labelTop: 60, wrapper: 'size-[46px]' },
  { label: 'Transport', name: 'transport', x: 39.85, top: 15, labelTop: 60, wrapper: 'h-[40px] w-[46px]', art: 'absolute top-0 left-0 h-[115%] w-full', link: true },
  { label: 'Internal Asses..', name: 'result', x: 64.79, top: 15, labelTop: 57, wrapper: 'size-[43px]' },
  { label: 'Results', name: 'result', x: 89.22, top: 15, labelTop: 56, wrapper: 'size-[42px]' },
  { label: 'Transport', name: 'feedback', x: 13.28, top: 119, labelTop: 156, wrapper: 'size-[38px]' },
  { label: 'Hostel Leave', name: 'hostelLeave', x: 39.85, top: 120, labelTop: 156, wrapper: 'h-[32px] w-[50px]', art: 'absolute top-[-27.59%] left-0 h-[158.62%] w-full' },
  { label: 'Hostel', name: 'hostel', x: 64.41, top: 114, labelTop: 156, wrapper: 'size-[46px]' },
  { label: 'Event Regist...', name: 'event', x: 88.10, top: 115, labelTop: 156, wrapper: 'size-[43px]' },
  { label: 'Document Up...', name: 'document', x: 13.41, top: 222, labelTop: 257, wrapper: 'h-[35px] w-[43px]', art: 'absolute top-[-15.71%] left-0 h-[122.86%] w-full' },
  { label: 'Gate Pass', name: 'gate', x: 39.72, top: 220, labelTop: 257, wrapper: 'h-[37px] w-[43px]', art: 'absolute top-[-23.56%] left-0 h-[138.51%] w-full' },
]

function Other() {
  return (
    <section className="mt-[14px]">
      <SectionTitle title="Other" icon="dots" arrow="other" />
      <ul className="relative mt-[25px] h-[306px] rounded-[13px] bg-white">
        {otherTiles.map(
          ({ label, name, x, top, labelTop, wrapper, art }) => {
            const isTransportTile = name === 'transport'

            const icon = (
              <span className={`relative block overflow-hidden ${wrapper}`}>
                <Art
                  name={name}
                  className={art ?? 'size-full object-cover'}
                />
              </span>
            )

            return (
              <li
                key={name + label}
                className={`absolute inset-y-0 w-[24%] -translate-x-1/2 ${
                  isTransportTile ? 'z-50 cursor-pointer' : ''
                }`}
                style={{ left: `${x}%` }}
                onClick={
                  isTransportTile
                    ? () => {
                        window.location.hash = '/transport'
                      }
                    : undefined
                }
                onKeyDown={
                  isTransportTile
                    ? (event) => {
                        if (event.key === 'Enter' || event.key === ' ') {
                          event.preventDefault()
                          window.location.hash = '/transport'
                        }
                      }
                    : undefined
                }
                role={isTransportTile ? 'link' : undefined}
                tabIndex={isTransportTile ? 0 : undefined}
              >
                <span
                  className="absolute left-1/2 -translate-x-1/2"
                  style={{ top }}
                >
                  {icon}
                </span>

                <span
                  className="font-light-face absolute inset-x-0 text-center text-[12px] leading-[18px] min-[390px]:whitespace-nowrap"
                  style={{ top: labelTop }}
                >
                  {label}
                </span>
              </li>
            )
          }
        )}
      </ul>
    </section>
  )
}
// const isTransport = () => window.location.hash === '#/transport'

// export default function App() {
//   const [transport, setTransport] = useState(isTransport)
//   // const destination = useRef<HTMLElement>(null)
//   useEffect(() => {
//     const onRoute = () => setTransport(isTransport())
//     window.addEventListener('hashchange', onRoute)
//     return () => window.removeEventListener('hashchange', onRoute)
//   }, [])
//   useEffect(() => {
//     document.title = transport ? 'Transport' : 'Student Dashboard'
//     // if (transport) destination.current?.focus()
//   }, [transport])

//   if (transport) return <Transport />

//   return (
//     <div className="min-h-dvh w-full bg-[#f0f0f0] text-black">
//       <StudentHeader />
//       <main className="pt-[9px] pr-[11px] pb-[18px] pl-[14px]">
//         <Attendance />
//         <PendingFees />
//         <Timetable />
//         <Lms />
//         <CurrentMentor />
//         <Other />
//         <footer className="font-medium-face mt-[18px] text-center text-[14px] leading-[21px] text-[#979797]">App Version: 3.0.5</footer>
//       </main>
//     </div>
//   )
// }
const getRoute = () => window.location.hash

export default function App() {
  const [route, setRoute] = useState(getRoute)

  useEffect(() => {
    const onRoute = () => setRoute(getRoute())

    window.addEventListener('hashchange', onRoute)
    return () => window.removeEventListener('hashchange', onRoute)
  }, [])

  useEffect(() => {
    if (route === '#/transport/receipt') {
      document.title = 'Transport Receipt'
    } else if (route === '#/transport') {
      document.title = 'Transport'
    } else {
      document.title = 'Student Dashboard'
    }
  }, [route])

  if (route === '#/transport/receipt') {
    return <TransportReceipt />
  }

  if (route === '#/transport') {
    return <Transport />
  }

  return (
    <div className="min-h-dvh w-full bg-[#f0f0f0] text-black">
      <StudentHeader />

      <main className="pt-[9px] pr-[11px] pb-[18px] pl-[14px]">
        <Attendance />
        <PendingFees />
        <Timetable />
        <Lms />
        <CurrentMentor />
        <Other />

        <footer className="font-medium-face mt-[18px] text-center text-[14px] leading-[21px] text-[#979797]">
          App Version: 3.0.5
        </footer>
      </main>
    </div>
  )
}
