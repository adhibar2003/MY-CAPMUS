import { useEffect, useState } from 'react'
import './App.css'
import Auth from './Auth.jsx'
import { request } from './api.js'
import { notices, events, attendance, fees, history, report, menu, slots, seedNotes } from './data.js'

const rs = (n) => '₹' + n.toLocaleString('en-IN')
const code = (p) => p + '-' + Math.random().toString(36).slice(2, 7).toUpperCase()
const pct = (r) => Math.round((r.a / r.t) * 100)
const NAV = ['Dashboard', 'Notices', 'Events', 'Attendance', 'Payments', 'Report', 'Library Seat', 'Meals']

function usePersist(k, init) {
  const [v, set] = useState(() => { try { return JSON.parse(localStorage.getItem(k)) ?? init } catch { return init } })
  useEffect(() => { localStorage.setItem(k, JSON.stringify(v)) }, [k, v])
  return [v, set]
}

function Ring({ v }) {
  const c = 2 * Math.PI * 34
  return (
    <svg width="90" height="90" viewBox="0 0 90 90">
      <circle cx="45" cy="45" r="34" fill="none" stroke="#ffffff33" strokeWidth="9" />
      <circle cx="45" cy="45" r="34" fill="none" stroke="#f2a900" strokeWidth="9" strokeLinecap="round"
        strokeDasharray={`${(v / 100) * c} ${c}`} transform="rotate(-90 45 45)" />
      <text x="45" y="50" textAnchor="middle" fill="#fff" fontSize="17" fontWeight="700">{v}%</text>
    </svg>
  )
}

function Dashboard({ user, due, tickets, meals, setPage }) {
  const [a, t] = attendance.reduce((s, r) => [s[0] + r.a, s[1] + r.t], [0, 0])
  const todayMeals = Object.keys(meals).filter((k) => k.startsWith('Today-')).length
  const next = events[0]
  return (
    <>
      <div className="hero">
        <div>
          <p>{new Date().toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long' })}</p>
          <h2>Hello, {user.name.split(' ')[0]}</h2>
          <p>{tickets.length} event ticket(s) and {todayMeals} meal(s) booked today.</p>
        </div>
        <Ring v={Math.round((a / t) * 100)} />
      </div>
      <div className="stats">
        <button onClick={() => setPage('Payments')}><small>Fees due</small><b>{rs(due)}</b></button>
        <button onClick={() => setPage('Events')}><small>Next event</small><b>{next.name}</b></button>
        <button onClick={() => setPage('Meals')}><small>Meals today</small><b>{todayMeals} booked</b></button>
        <button onClick={() => setPage('Library Seat')}><small>Library</small><b>Book a seat</b></button>
      </div>
      <div className="two">
        <section className="panel"><h3>Latest notices</h3>
          {notices.slice(0, 3).map((n) => <p className="row" key={n.id}><span>{n.title}</span><small>{n.date}</small></p>)}
        </section>
        <section className="panel"><h3>Attendance alerts</h3>
          {attendance.filter((r) => pct(r) < 75).map((r) => <p className="row warn" key={r.s}><span>{r.s}</span><b>{pct(r)}%</b></p>)}
          {!attendance.some((r) => pct(r) < 75) && <p>All subjects are above 75%.</p>}
        </section>
      </div>
    </>
  )
}

function Notices() {
  const [cat, setCat] = useState('All')
  const [open, setOpen] = useState(null)
  const cats = ['All', ...new Set(notices.map((n) => n.cat))]
  return (
    <>
      <div className="chips">{cats.map((c) => <button key={c} className={c === cat ? 'on' : ''} onClick={() => setCat(c)}>{c}</button>)}</div>
      {notices.filter((n) => cat === 'All' || n.cat === cat).map((n) => (
        <article className="panel notice" key={n.id} onClick={() => setOpen(open === n.id ? null : n.id)}>
          <p className="row"><b>{n.pin && '📌 '}{n.title}</b><small>{n.cat} · {n.date}</small></p>
          {open === n.id && <p>{n.body}</p>}
        </article>
      ))}
    </>
  )
}

function Events({ tickets, setTickets, notify }) {
  const book = (e) => { setTickets([...tickets, { eid: e.id, name: e.name, code: code('TKT') }]); notify(`Ticket booked for ${e.name}.`) }
  const cancel = (tk) => { setTickets(tickets.filter((x) => x.code !== tk.code)); notify(`Ticket for ${tk.name} cancelled.`) }
  return (
    <>
      <div className="grid">
        {events.map((e) => {
          const mine = tickets.find((t) => t.eid === e.id)
          return (
            <section className="panel" key={e.id}>
              <h3>{e.name}</h3>
              <p>{new Date(e.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })} · {e.venue}</p>
              <p><small>{e.seats - (mine ? 1 : 0)} seats left</small></p>
              {mine ? <button className="btn ghost" onClick={() => cancel(mine)}>Cancel ticket</button> : <button className="btn" onClick={() => book(e)}>Book ticket</button>}
            </section>
          )
        })}
      </div>
      <h3>My tickets</h3>
      {tickets.length === 0 && <p className="muted">No tickets yet.</p>}
      {tickets.map((t) => <p className="panel row ticket" key={t.code}><b>{t.name}</b><span>{t.code}</span></p>)}
    </>
  )
}

function Attendance() {
  return (
    <section className="panel">
      {attendance.map((r) => {
        const p = pct(r)
        const msg = p < 75 ? `Attend next ${Math.ceil((0.75 * r.t - r.a) / 0.25)} classes to reach 75%` : `You can miss ${Math.floor(r.a / 0.75 - r.t)} more class(es)`
        return (
          <div className="att" key={r.s}>
            <p className="row"><b>{r.s}</b><span>{r.a}/{r.t} · {p}%</span></p>
            <div className="bar"><i className={p < 75 ? 'low' : ''} style={{ width: p + '%' }} /></div>
            <small>{msg}</small>
          </div>
        )
      })}
    </section>
  )
}

function Payments({ paid, setPaid, notify }) {
  const [pay, setPay] = useState(null)
  const [method, setMethod] = useState('UPI')
  const confirm = () => { setPaid([...paid, pay.id]); notify(`${rs(pay.amt)} paid for ${pay.name} via ${method}. Receipt ${code('RCPT')}.`); setPay(null) }
  return (
    <>
      <section className="panel">
        <h3>Pending</h3>
        {fees.map((f) => (
          <p className="row" key={f.id}><span>{f.name}<small> · due {f.due}</small></span>
            {paid.includes(f.id) ? <b className="ok">Paid</b> : <span><b>{rs(f.amt)}</b> <button className="btn sm" onClick={() => setPay(f)}>Pay now</button></span>}
          </p>
        ))}
      </section>
      <section className="panel"><h3>History</h3>
        {[...history, ...fees.filter((f) => paid.includes(f.id)).map((f) => ({ ...f, date: 'Today', ref: 'Paid just now' }))].map((h, i) => <p className="row" key={i}><span>{h.name}<small> · {h.date}</small></span><span>{rs(h.amt)}</span></p>)}
      </section>
      {pay && (
        <div className="modal" onClick={() => setPay(null)}>
          <div className="panel" onClick={(e) => e.stopPropagation()}>
            <h3>Pay {rs(pay.amt)}</h3><p>{pay.name}</p>
            <div className="chips">{['UPI', 'Card', 'Net Banking'].map((m) => <button key={m} className={m === method ? 'on' : ''} onClick={() => setMethod(m)}>{m}</button>)}</div>
            <p><small>Demo payment: no real money is charged.</small></p>
            <button className="btn" onClick={confirm}>Confirm payment</button>
          </div>
        </div>
      )}
    </>
  )
}

function Report() {
  const sgpa = (report.reduce((s, r) => s + r.cr * r.g, 0) / report.reduce((s, r) => s + r.cr, 0)).toFixed(2)
  return (
    <section className="panel">
      <div className="row"><h3>Semester result</h3><button className="btn sm" onClick={() => window.print()}>Print report</button></div>
      <table><thead><tr><th>Subject</th><th>Credits</th><th>Marks</th><th>Grade pt</th></tr></thead>
        <tbody>{report.map((r) => <tr key={r.s}><td>{r.s}</td><td>{r.cr}</td><td>{r.m}</td><td>{r.g}</td></tr>)}</tbody></table>
      <p className="sgpa">SGPA <b>{sgpa}</b></p>
    </section>
  )
}

function Library({ seats, setSeats, notify }) {
  const [slot, setSlot] = useState(slots[0])
  const [sel, setSel] = useState(null)
  const ids = 'ABCD'.split('').flatMap((r) => [1, 2, 3, 4, 5, 6, 7, 8].map((n) => r + n))
  const si = slots.indexOf(slot)
  const taken = (i) => (i * 7 + si * 3) % 5 === 0
  const mine = seats.find((s) => s.slot === slot)
  const book = () => { setSeats([...seats.filter((s) => s.slot !== slot), { slot, seat: sel }]); notify(`Library seat ${sel} booked for ${slot}.`); setSel(null) }
  return (
    <section className="panel">
      <div className="chips">{slots.map((s) => <button key={s} className={s === slot ? 'on' : ''} onClick={() => { setSlot(s); setSel(null) }}>{s}</button>)}</div>
      <div className="seats">
        {ids.map((id, i) => {
          const m = mine && mine.seat === id
          return <button key={id} disabled={taken(i) && !m} className={m ? 'mine' : id === sel ? 'sel' : taken(i) ? 'taken' : ''} onClick={() => setSel(id)}>{id}</button>
        })}
      </div>
      <p><small>Selected: {sel || 'none'}{mine ? ` · Your booking: ${mine.seat}` : ''}</small></p>
      <button className="btn" disabled={!sel} onClick={book}>Book seat</button>
      {mine && <button className="btn ghost" onClick={() => { setSeats(seats.filter((s) => s !== mine)); notify(`Seat ${mine.seat} cancelled.`) }}>Cancel my seat</button>}
    </section>
  )
}

function Meals({ meals, setMeals, notify }) {
  const [day, setDay] = useState('Today')
  const total = Object.keys(meals).filter((k) => k.startsWith(day)).reduce((s, k) => s + menu[k.split('-')[1]][1], 0)
  return (
    <>
      <div className="chips">{['Today', 'Tomorrow'].map((d) => <button key={d} className={d === day ? 'on' : ''} onClick={() => setDay(d)}>{d}</button>)}</div>
      <div className="grid">
        {Object.entries(menu).map(([m, [dish, p]]) => {
          const k = `${day}-${m}`
          return (
            <section className="panel" key={m}>
              <h3>{m}</h3><p>{dish}</p><p><b>{rs(p)}</b></p>
              {meals[k] ? <><p className="token">Token {meals[k]}</p><button className="btn ghost" onClick={() => { const n = { ...meals }; delete n[k]; setMeals(n); notify(`${m} cancelled for ${day}.`) }}>Cancel</button></>
                : <button className="btn" onClick={() => { const c = code('MEAL'); setMeals({ ...meals, [k]: c }); notify(`${m} booked for ${day}. Token ${c}.`) }}>Book meal</button>}
            </section>
          )
        })}
      </div>
      <p className="muted">Total for {day.toLowerCase()}: <b>{rs(total)}</b></p>
    </>
  )
}

function Portal({ user, logout }) {
  const u = 'mc_' + user.id + '_'
  const [page, setPage] = useState('Dashboard')
  const [notes, setNotes] = usePersist(u + 'notes', seedNotes)
  const [tickets, setTickets] = usePersist(u + 'tickets', [])
  const [paid, setPaid] = usePersist(u + 'paid', [])
  const [seats, setSeats] = usePersist(u + 'seats', [])
  const [meals, setMeals] = usePersist(u + 'meals', {})
  const [bell, setBell] = useState(false)
  const [toast, setToast] = useState('')
  const notify = (t) => { setNotes((n) => [{ id: Date.now(), t, time: 'Just now', read: false }, ...n]); setToast(t); setTimeout(() => setToast(''), 3500) }
  const unread = notes.filter((n) => !n.read).length
  const due = fees.filter((f) => !paid.includes(f.id)).reduce((s, f) => s + f.amt, 0)
  const p = { user, due, tickets, setTickets, paid, setPaid, seats, setSeats, meals, setMeals, notify, setPage }
  const View = { Dashboard, Notices, Events, Attendance, Payments, Report, 'Library Seat': Library, Meals }[page]
  return (
    <div className="layout">
      <aside className="sidebar">
        <h2 className="logo">MY CAMPUS</h2>
        {NAV.map((n) => <button key={n} className={n === page ? 'nav active' : 'nav'} onClick={() => setPage(n)}>{n}</button>)}
      </aside>
      <main className="content">
        <header className="topbar">
          <h1>{page}</h1>
          <div className="user-box">
            <div className="bellwrap">
              <button className="bell" onClick={() => { setBell(!bell); setNotes(notes.map((n) => ({ ...n, read: true }))) }}>🔔{unread > 0 && <i>{unread}</i>}</button>
              {bell && <div className="drop">{notes.slice(0, 8).map((n) => <p key={n.id}>{n.t}<small>{n.time}</small></p>)}</div>}
            </div>
            <span>{user.name} <small>({user.role})</small></span>
            <button className="logout" onClick={logout}>Logout</button>
          </div>
        </header>
        <View {...p} />
      </main>
      {toast && <div className="toast">{toast}</div>}
    </div>
  )
}

function App() {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  useEffect(() => {
    if (!localStorage.getItem('token')) { setLoading(false); return }
    request('/auth/me').then((d) => setUser(d.user)).catch(() => localStorage.removeItem('token')).finally(() => setLoading(false))
  }, [])
  const login = (d) => { localStorage.setItem('token', d.token); setUser(d.user) }
  const logout = () => { localStorage.removeItem('token'); setUser(null) }
  if (loading) return <p style={{ padding: 24 }}>Loading...</p>
  return user ? <Portal user={user} logout={logout} /> : <Auth onLogin={login} />
}

export default App
