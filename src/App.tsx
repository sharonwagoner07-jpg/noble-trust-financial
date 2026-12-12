import { useEffect, useState } from 'react';
import {
  Landmark,
  ShieldCheck,
  Wallet,
  Send,
  FileUp,
  ArrowUpRight,
  ArrowDownLeft,
  Bell,
  LogOut,
  Plus,
  Menu,
  X,
  Search,
  CreditCard,
  Building2,
} from 'lucide-react';
const merchants = [
  ['James', 'Person-to-person sample'],
  ['Mike', 'Person-to-person sample'],
  ['Wells Fargo', 'Financial services'],
  ['iTunes Card', 'Digital gift card'],
  ['Bank of America', 'Financial services'],
  ['Molly Electronics', 'Electronics'],
] as const;
const history = [
  ['Feb 2026', 'James', 'Person-to-person sample', 2840],
  ['Jan 2026', 'Mike', 'Person-to-person sample', -18.99],
  ...Array.from({ length: 15 }, (_, index) => {
    const year = 2025 - index;
    return merchants.map(([name, category], merchantIndex) => [
      ['Dec', 'Oct', 'Aug', 'Jun', 'Apr', 'Feb'][merchantIndex] + ' ' + year,
      name,
      category,
      merchantIndex % 2 === 0 ? 1250 + index * 18 + merchantIndex * 35 : -(48.6 + index * 4 + merchantIndex * 12),
    ]);
  }).flat(),
  ...Array.from({ length: 5 }, (_, index) => {
    const year = 2015 - index;
    return [
      ['Dec ' + year, 'Walmart', 'Shopping', 1800 + index * 90],
      ['Jun ' + year, 'Uber', 'Transport', -(42 + index * 15)],
    ];
  }).flat(),
  ['Dec 2011', 'Starbucks', 'Dining', 15.5],
];
const usd = (v: number) =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(
    Math.abs(v)
  );
function Logo() {
  return (
    <div className="brand">
      <span className="mark" aria-label="Noble Trust emblem">
        <svg viewBox="0 0 48 48" role="img" aria-hidden="true">
          <path d="M24 3 42 10v12c0 11-7.5 18.5-18 23C13.5 40.5 6 33 6 22V10L24 3Z" fill="currentColor" opacity=".13" />
          <path d="M24 5 40 11v11c0 9.7-6.3 16.5-16 21-9.7-4.5-16-11.3-16-21V11L24 5Z" fill="none" stroke="currentColor" strokeWidth="2" />
          <path d="M15 32V16h4l10 10V16h4v16h-4L19 22v10h-4Z" fill="currentColor" />
        </svg>
      </span>
      <span>
        <b>NOBLE TRUST</b>
        <small>FINANCIAL · PRIVATE BANKING</small>
      </span>
    </div>
  );
}
export default function App() {
  const [today, setToday] = useState(() => new Date()),
    [user, setUser] = useState<any>(null),
    [loginDevice, setLoginDevice] = useState('Unknown device'),
    [loginBrowser, setLoginBrowser] = useState('Unknown browser'),
    [loading, setLoading] = useState(true),
    [busy, setBusy] = useState(false),
    [error, setError] = useState(''),
    [authNotice, setAuthNotice] = useState(''),
    [emailInput, setEmailInput] = useState(''),
    [passwordInput, setPasswordInput] = useState(''),
    [tab, setTab] = useState('Overview'),
    [modal, setModal] = useState(''),
    [note, setNote] = useState(''),
    [notificationOpen, setNotificationOpen] = useState(false),
    [q, setQ] = useState(''),
    [year, setYear] = useState('All years'),
    [recipient, setRecipient] = useState(''),
    [amount, setAmount] = useState(''),
    [file, setFile] = useState('');
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    setLoading(false);
    const clock = window.setInterval(() => setToday(new Date()), 60_000);
    return () => window.clearInterval(clock);
  }, []);
  async function signIn() {
    setBusy(true);
    setError('');
    try {
      const response = await fetch('/.netlify/functions/demo-login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: emailInput, password: passwordInput }),
      });
      const data = await response.json();
      if (response.ok && data.valid) {
        window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
        setUser({ name: 'Sharon Wagoner', email: emailInput.trim() });
        setLoginDevice(data.device || 'Unknown device');
        setLoginBrowser(data.browser || 'Unknown browser');
        setPasswordInput('');
        setError('');
      } else {
        setError('Email or password is incorrect. Please try again.');
      }
    } catch {
      setError('Email or password is incorrect. Please try again.');
    } finally {
      setBusy(false);
    }
  }
  async function signOut() {
    setUser(null);
    setEmailInput('');
    setPasswordInput('');
    setTab('Overview');
    setNote('');
  }
  const hour = today.getHours();
  const greeting = hour < 12 ? 'Good morning' : hour < 18 ? 'Good afternoon' : 'Good evening';
  const weekday = today.toLocaleDateString('en-US', { weekday: 'long' });
  const fullDate = today.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
  const rows = history.filter(
    t =>
      String(t[0]).includes(year === 'All years' ? '' : year) &&
      String(t[1] + ' ' + t[2])
        .toLowerCase()
        .includes(q.toLowerCase())
  );
  if (loading)
    return (
      <div className="loading">
        <Logo />
        <p>Preparing your private banking experience…</p>
      </div>
    );
  if (!user)
    return (
      <div className="login">
        <header>
          <Logo />
          <span><ShieldCheck /> PRIVATE CLIENT ACCESS</span>
        </header>
        <section className="login-content">
          <div className="login-copy">
            <small className="eyebrow">BANKING, WITH A MORE PERSONAL TOUCH</small>
            <h1>Move forward<br /><i>with confidence.</i></h1>
            <p>Modern money management, thoughtful service, and a clearer view of your financial life.</p>
            <div className="login-benefits">
              <div><ShieldCheck /><span><b>Security-minded access</b><small>Private sign-in through secure email authentication.</small></span></div>
              <div><Wallet /><span><b>Your finances, together</b><small>Accounts, activity, and everyday money tools in one place.</small></span></div>
              <div><ArrowUpRight /><span><b>Designed for what’s next</b><small>A simple, responsive experience across your devices.</small></span></div>
            </div>
            <div className="coin-art" aria-hidden="true"><span>₿</span><i></i><i></i></div>
          </div>
          <div className="auth-panel">
            <div className="auth-intro">
              <span className="eyebrow">WELCOME TO NOBLE TRUST</span>
              <div className="auth-title-row"><h2>Sign in</h2><button type="button" className="create-account-link" onClick={() => setAuthNotice('New account registration is not connected yet. Your existing sign-in remains available.')}>Create an account</button></div>
              <p>Enter your email address and password to continue.</p>
            </div>
            <div className="auth-cards">
              <form className="auth-card demo-login-form" autoComplete="off" onSubmit={event => { event.preventDefault(); signIn(); }}>
                <div className="auth-icon"><ShieldCheck /></div>
                <h3>Client sign in</h3>
                <label>Email address
                  <input type="email" autoComplete="new-password" name="noble-client-id" required value={emailInput} onChange={event => setEmailInput(event.target.value)} placeholder="Enter your email address" />
                </label>
                <label>Password
                  <input type="password" autoComplete="new-password" required value={passwordInput} onChange={event => setPasswordInput(event.target.value)} placeholder="" />
                </label>
                <button type="button" className="forgot-link" onClick={() => setAuthNotice('Password reset is not connected yet. Please continue using your current sign-in details.')}>Forgot password?</button>
                <button type="submit" disabled={busy || !emailInput || !passwordInput}>{busy ? 'Checking details…' : 'Sign in'} <ArrowUpRight /></button>
              </form>
              <div className="auth-card signup-card">
                <div className="auth-icon"><Plus /></div>
                <h3>New to Noble Trust?</h3>
                <p>Noble Trust brings clarity, care, and confidence to your financial journey. Create a demo profile when registration becomes available.</p>
                <button type="button" className="outline-button" onClick={() => setAuthNotice('New account registration is not connected yet. Your existing sign-in remains available.')}>Create Account <ArrowUpRight /></button>
              </div>
            </div>
            {error && <em className="auth-error" role="alert">{error}</em>}
            {authNotice && <em className="auth-info" role="status">{authNotice}</em>}
            <div className="auth-security">Noble Trust — a more thoughtful way to view your financial life.</div>
          </div>
        </section>
      </div>
    );
  return (
    <div className="layout">
      <aside>
        <Logo />
        <p className="muted">PRIVATE CLIENT</p>
        <div className="profile">
          <b>SW</b>
          <span>
            Sharon Wagoner<small>Private client</small>
          </span>
        </div>
        <p className="muted">BANKING</p>
        {[
          ['Overview', Wallet],
          ['Accounts', Landmark],
          ['Transfers', Send],
          ['Payments & Zelle', ArrowUpRight],
          ['Check deposit', FileUp],
          ['Statements', Building2],
          ['Cards', CreditCard],
        ].map(([n, I]: any) => (
          <button
            className={tab === n ? 'selected' : ''}
            onClick={() => {
              setTab(n);
              document.querySelector('aside')?.classList.remove('show');
            }}
          >
            <I />
            {n}
          </button>
        ))}
        <div className="bottom">
          <button onClick={signOut}>
            <LogOut /> Sign out
          </button>
        </div>
      </aside>
      <main>
        <nav>
          <button
            className="mobile"
            onClick={() =>
              document.querySelector('aside')?.classList.toggle('show')
            }
          >
            <Menu />
          </button>
          <span>Noble Trust / {tab}</span>
          <div className="today-label" aria-live="polite">
            <b>{weekday.toUpperCase()}</b>
            <small>{fullDate}</small>
          </div>
          <div>
            <div className="notification-wrap">
              <button className="notification-trigger" aria-label="Open Noble notifications" onClick={() => setNotificationOpen(v => !v)}>
                <Bell /><span>5</span>
              </button>
              {notificationOpen && <div className="notification-popover">
                <div className="notification-popover-head"><b>Account notifications</b><button aria-label="Close notifications" onClick={() => setNotificationOpen(false)}><X /></button></div>
                <div className="notification-item"><b>Login device</b><p>{loginDevice} · {loginBrowser}</p><small>Detected for this sign-in session</small></div>
                <div className="notification-item"><b>Account restricted</b><p>Transfers and withdrawals are unavailable in this demonstration.</p><small>Account status</small></div>
                <div className="notification-item"><b>Security reminder</b><p>Keep your sign-in details private and use a secure device.</p><small>Security</small></div>
                <div className="notification-item"><b>Transfer services</b><p>Transfer requests are for preview only; no funds can be sent.</p><small>Service notice</small></div>
                <div className="notification-item"><b>Daily account update</b><p>Your displayed weekday and date refresh automatically. Sample balances stay the same.</p><small>{today.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}</small></div>
                <p className="disclaimer">Demonstration notifications only — these are not live bank alerts.</p>
              </div>}
            </div>
            <b>SW</b> Sharon Wagoner
          </div>
        </nav>
        <article>
          <div className="intro">
            <div className="dashboard-day">{tab === 'Overview' ? `${weekday.toUpperCase()} · ${fullDate}` : 'PRIVATE CLIENT EXPERIENCE'}</div>
            <h1>{tab === 'Overview' ? `${greeting}, Sharon.` : tab}</h1>
            <p>Your financial world, thoughtfully connected.</p>
          </div>
          {tab === 'Overview' && <div className="dashboard-account-links">
            <button type="button" onClick={() => setNote('New account registration is not connected yet. This is a demonstration dashboard.')}>Create an account <ArrowUpRight /></button>
            <button type="button" onClick={() => setNote('Password recovery is not connected yet. Please use your current sign-in details.')}>Forgot password? <ArrowUpRight /></button>
          </div>}
          {note && <div className="notice"><span><b>Noble notification</b><br />{note}</span><button aria-label="Dismiss notification" onClick={() => setNote('')}><X /></button></div>}
          {tab === 'Overview' && <>
          <div className="grid">
            <section className="balance">
              <h2>
                $2,543,321<span>.00</span>
              </h2>
              <hr />
              <div>
                <span>
                  PRIVATE CHECKING<b>$543,000.00</b>
                </span>
                <span>
                  PRIVATE SAVINGS<b>$2,000,000.00</b>
                </span>
              </div>
            </section>
            <section className="shortcuts">
              <small>YOUR SHORTCUTS</small>
              <div>
                {[
                  ['Transfer', Send],
                  ['Zelle-style payment', ArrowUpRight],
                  ['Deposit check', FileUp],
                  ['Manage cards', CreditCard],
                ].map(([n, I]: any) => (
                  <button onClick={() => setTab(n === 'Transfer' ? 'Transfers' : n === 'Deposit check' ? 'Check deposit' : n === 'Manage cards' ? 'Cards' : 'Payments & Zelle')}>
                    <I />
                    <b>{n}</b>
                  </button>
                ))}
              </div>
            </section>
          </div>
          <div className="columns">
            <section className="activity">
              <div className="heading">
                <span>
                  <h2>Recent activity</h2>
                  <small>Company and merchant activity · sample records</small>
                </span>
                <button onClick={() => setTab('Statements')}>
                  Statements <ArrowUpRight />
                </button>
              </div>
              <div className="filters">
                <label>
                  <Search />
                  <input
                    placeholder="Search transactions"
                    value={q}
                    onChange={e => setQ(e.target.value)}
                  />
                </label>
                <select value={year} onChange={e => setYear(e.target.value)}>
                  {[
                    'All years',
                    '2026',
                    '2025',
                    '2024',
                    '2023',
                    '2022',
                    '2021',
                    '2020',
                    '2019',
                    '2018',
                    '2017',
                    '2016',
                  ].map(x => (
                    <option>{x}</option>
                  ))}
                </select>
              </div>
              {rows.slice(0, 12).map(t => (
                <div className="tx">
                  <span className="txicon">
                    {Number(t[3]) > 0 ? <ArrowDownLeft /> : <ArrowUpRight />}
                  </span>
                  <span className="txname">
                    <b>{t[1]}</b>
                    <small>
                      {t[0]} · {t[2]}
                    </small>
                  </span>
                  <b className={Number(t[3]) > 0 ? 'credit' : 'debit'}>
                    {Number(t[3]) > 0 ? '+' : '−'}
                    {usd(Number(t[3]))}
                  </b>
                </div>
              ))}
              <p className="disclaimer">
                Archive entries are illustrative sample records, not verified
                bank statements.
              </p>
            </section>
            <section className="accounts">
              <h2>Your accounts</h2>
              <div className="account">
                <Wallet />
                <span>
                  Private Checking<small>•••• 4821 · USD</small>
                </span>
                <b>$84,650.82</b>
              </div>
              <div className="account">
                <Landmark />
                <span>
                  Private Savings<small>•••• 1906 · USD</small>
                </span>
                <b>$200,000.00</b>
              </div>
              <button
                className="create"
                onClick={() =>
                  setNote(
                    'Account creation is a visual demo only; no real deposit account is opened.'
                  )
                }
              >
                <Plus /> Create an account
              </button>
              <div className="account">
                <Wallet />
                <span>
                  Digital asset investment<small>Illustrative holding · Not custodied</small>
                </span>
                <b>50,000 BTC</b>
              </div>
              <div className="private">
                <small>PRIVATE CLIENT SERVICES</small>
                <h3>
                  More than banking.
                  <br />
                  <i>A relationship.</i>
                </h3>
                <p>Personalized service, whenever you need it.</p>
              </div>
            </section>
          </div>
          </>}
          {tab !== 'Overview' && <section className="page-panel">
            {tab === 'Transfers' && <>
              <h2>Make a transfer</h2><p>Enter transfer details below to review an illustrative transfer request. No funds will be moved.</p>
              <label>From account<select><option>Private Checking · •••• 4821</option><option>Private Savings · •••• 1906</option></select></label>
              <label>Recipient name or account<input value={recipient} onChange={e => setRecipient(e.target.value)} placeholder="Enter recipient" /></label>
              <label>Amount (USD)<input type="number" min="0.01" value={amount} onChange={e => setAmount(e.target.value)} placeholder="0.00" /></label>
              <label>Memo (optional)<input placeholder="What is this transfer for?" /></label>
              <button className="gold" disabled={!recipient || !amount || Number(amount) <= 0} onClick={() => { setNote('Transfer request reviewed in this interface preview. No funds were moved.'); setRecipient(''); setAmount(''); }}>Review transfer <ArrowUpRight /></button>
            </>}
            {tab === 'Check deposit' && <>
              <h2>Deposit a check</h2><p>Select an image or PDF to preview the check deposit workflow. No check is transmitted or processed.</p>
              <label className="upload">Choose check image or PDF<input type="file" accept="image/*,.pdf" onChange={e => setFile(e.target.files?.[0]?.name || '')}/><small>{file || 'PNG, JPG or PDF · local selection only'}</small></label>
              <label>Deposit to<select><option>Private Checking · •••• 4821</option><option>Private Savings · •••• 1906</option></select></label>
              <button className="gold" disabled={!file} onClick={() => { setNote('Check deposit preview prepared. No check was uploaded to a bank or processed.'); setFile(''); }}>Review check deposit <ArrowUpRight /></button>
            </>}
            {tab === 'Payments & Zelle' && <><div className="zelle-heading"><h2>Payments</h2><span className="zelle-wordmark" aria-label="Zelle-inspired wordmark">Zelle</span></div><p>Zelle-inspired payment experience. No payment is sent from this interface.</p><label>Recipient name, email or phone<input value={recipient} onChange={e => setRecipient(e.target.value)} placeholder="Enter recipient" /></label><label>Amount (USD)<input type="number" min="0.01" value={amount} onChange={e => setAmount(e.target.value)} placeholder="0.00" /></label><button className="gold" disabled={!recipient || !amount || Number(amount) <= 0} onClick={() => { setNote('Payment request reviewed in this interface preview. No payment was sent.'); setRecipient(''); setAmount(''); }}>Review payment <ArrowUpRight /></button></>}
            {tab === 'Accounts' && <><h2>Your accounts</h2><small className="account-sample-label">SAMPLE ACCOUNT DISPLAY</small><div className="account"><Wallet/><span>Private Checking<small>•••• 4821 · USD</small></span><b>$543,321.00</b></div><div className="account"><Landmark/><span>Private Savings<small>•••• 1906 · USD</small></span><b>$2,000,000.00</b></div></>}
            {tab === 'Statements' && <><h2>Statements</h2><p>Choose a statement period to preview the statements area.</p><div className="account"><Building2/><span>James · February 2026<small>Sample activity · not an actual statement</small></span><b>Preview</b></div><div className="account"><Building2/><span>Mike · January 2026<small>Sample activity · not an actual statement</small></span><b>Preview</b></div><div className="account"><Building2/><span>Wells Fargo · December 2025<small>Sample activity · not an actual statement</small></span><b>Preview</b></div><div className="account"><Building2/><span>iTunes Card · November 2025<small>Sample activity · not an actual statement</small></span><b>Preview</b></div><div className="account"><Building2/><span>Bank of America · October 2025<small>Sample activity · not an actual statement</small></span><b>Preview</b></div><div className="account"><Building2/><span>Molly Electronics · September 2025<small>Sample activity · not an actual statement</small></span><b>Preview</b></div></>}
            {tab === 'Cards' && <><h2>Cards</h2><div className="card-preview"><small>NOBLE CARD</small><h3>•••• &nbsp; •••• &nbsp; •••• &nbsp; 4821</h3><b>SHARON WAGONER</b></div></>}
          </section>}
          <footer>
            Noble Trust Financial · Private Banking{' '}
          </footer>
        </article>
      </main>
      {modal && (
        <div className="shade" onClick={() => setModal('')}>
          <div className="dialog" onClick={e => e.stopPropagation()}>
            <button className="close" onClick={() => setModal('')}>
              <X />
            </button>
            <small>PRIVATE CLIENT · DEMO</small>
            <h2>{modal}</h2>
            <p>
              {modal === 'Deposit check'
                ? 'Select a check image to preview the deposit flow. No check will be processed.'
                : modal === 'Zelle-style payment'
                  ? 'Zelle-inspired visual preview only. This site is not connected to Zelle or its payment network.'
                  : 'Preview a payment workflow. No funds will be moved.'}
            </p>
            {modal === 'Deposit check' ? (
              <label className="upload">
                Choose check image
                <input
                  type="file"
                  accept="image/*,.pdf"
                  onChange={e => setFile(e.target.files?.[0]?.name || '')}
                />
                <small>
                  {file || 'PNG, JPG or PDF · local selection only'}
                </small>
              </label>
            ) : (
              <>
                <label>
                  Recipient / account
                  <input
                    value={recipient}
                    onChange={e => setRecipient(e.target.value)}
                    placeholder="Name or email"
                  />
                </label>
                <label>
                  Amount (USD)
                  <input
                    type="number"
                    min="0.01"
                    value={amount}
                    onChange={e => setAmount(e.target.value)}
                    placeholder="0.00"
                  />
                </label>
              </>
            )}
            <button
              className="gold"
              disabled={
                modal === 'Deposit check'
                  ? !file
                  : !recipient || !amount || Number(amount) <= 0
              }
              onClick={() => {
                setNote(
                  modal +
                    ' request saved in this demonstration. No funds were moved and no payment network was contacted.'
                );
                setModal('');
                setFile('');
                setAmount('');
                setRecipient('');
              }}
            >
              Review demo request <ArrowUpRight />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
