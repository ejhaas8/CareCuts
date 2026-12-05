import { type FormEvent, type ReactNode, useState } from 'react';
import { ArrowDownRight, Check, Menu, Minus, X } from 'lucide-react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ErrorBoundary } from '@/components/error-boundary';
import { Toaster } from '@/components/ui/toaster';
import { TooltipProvider } from '@/components/ui/tooltip';
import NotFound from '@/pages/not-found';
import { Route, Switch, useLocation, Router as WouterRouter } from 'wouter';

const queryClient = new QueryClient();

// Paste the access key Web3Forms emailed you between the quotes.
const WEB3FORMS_KEY = 'bf5e56cf-03f6-4fa9-956c-f7db0f8f17e0';

// The email shown on the site and used as a backup if a form fails to send.
const CONTACT_EMAIL = 'ejhaas8@gmail.com';

type FormStatus = 'idle' | 'sending' | 'sent' | 'error';

async function sendToWeb3Forms(fields: Record<string, string>) {
  const response = await fetch('https://api.web3forms.com/submit', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({ access_key: WEB3FORMS_KEY, ...fields }),
  });
  const data = await response.json();
  if (!data.success) {
    throw new Error(data.message || 'Form submission failed');
  }
}

const navItems = [
  { href: '#what-we-do', label: 'What we do' },
  { href: '#kits', label: 'What we bring' },
  { href: '#how-it-works', label: 'How it works' },
  { href: '#volunteer', label: 'Volunteer' },
  { href: '#faq', label: 'FAQ' },
];

const weDo = [
  'Bring free hair care and hygiene supplies, chosen for the person who needs them',
  'Lend a hand with simple things like brushing, detangling, or washing hair, if the person wants help',
  'Sit, talk, and take our time',
  'Coordinate with nurses, shelter staff, school staff, or family before every visit',
];

const weDoNot = [
  'Give professional haircuts, fades, or styling. We are not licensed barbers or cosmetologists',
  'Offer chemical services like coloring, relaxing, or perms',
  'Provide medical, nursing, or wound care',
  'Charge anyone for anything',
];

const kitGroups = [
  {
    number: '01',
    title: 'Hair care',
    items: ['Shampoo and conditioner', 'Rinse free shampoo caps', 'Wide tooth combs and brushes', 'Detangler, hair ties, bonnets, and durags'],
  },
  {
    number: '02',
    title: 'Shaving',
    items: ['Disposable razors', 'Shave cream', 'Aftershave balm'],
  },
  {
    number: '03',
    title: 'Oral care',
    items: ['Toothbrushes', 'Toothpaste', 'Floss'],
  },
  {
    number: '04',
    title: 'Skin and body',
    items: ['Body wash and washcloths', 'Lotion and lip balm', 'Deodorant'],
  },
];

const steps = [
  ['1', 'Send a request', 'Ask for yourself or for someone else. Nurses, shelter staff, teachers, and family members can all send a request.'],
  ['2', 'We check in', 'A student volunteer writes back to learn what would help and, if needed, to coordinate with staff on site.'],
  ['3', 'We bring the kit', 'We show up at a time that works with supplies picked for the person. In hospitals, we always check in with the nurse first.'],
  ['4', 'We stay if you like', 'If the person wants a hand using anything, or would just like some company, we are happy to stay a while.'],
];

const places = [
  ['Hospitals', 'Patients on long stays who are far from their own bathroom and routine.'],
  ['Shelters', 'People who need the basics and a little time with someone who is not in a hurry.'],
  ['Schools', 'Students who could use supplies at school, quietly and without fuss.'],
  ['Homes', 'People who are not very mobile right now, and the family members caring for them.'],
];

const faqs = [
  {
    q: 'Are you barbers?',
    a: 'No. Care Cuts volunteers are students. We are not licensed barbers, stylists, or cosmetologists, and we do not give professional haircuts. Our volunteers learn a few basic grooming skills from barbers at Snow Leopard Barbershop so they can help safely with simple things.',
  },
  {
    q: 'So what actually happens at a visit?',
    a: 'We bring a bag of hair care and hygiene supplies picked for the person. If they want, we help with simple things like brushing or detangling, or we just sit and talk. Some visits last five minutes and some last an hour. It is up to the person.',
  },
  {
    q: 'Does it cost anything?',
    a: 'No. Supplies and visits are always free.',
  },
  {
    q: 'Who can ask for a visit?',
    a: 'Anyone. The person does not need to be a patient or stuck at home. If they would feel better with a few fresh supplies and some company, that is reason enough.',
  },
  {
    q: 'Can you come to a hospital room?',
    a: 'Yes, when the care team agrees. We coordinate with the nurse before every hospital visit and follow the unit’s rules.',
  },
  {
    q: 'Is Care Cuts part of a hospital or university?',
    a: 'No. Care Cuts is an independent, volunteer run program. It is not a clinical service.',
  },
];

function Brand() {
  return (
    <a className="brand" href="#top" data-testid="link-brand">
      <span className="brand-mark" aria-hidden="true">
        <svg viewBox="0 0 24 24" width="18" height="18">
          <rect x="3" y="5" width="18" height="5" rx="2" fill="#8c4a5a" />
          {[5, 8, 11, 14, 17].map((x) => (
            <rect key={x} x={x} y="9" width="1.8" height="9" rx="0.9" fill="#8c4a5a" />
          ))}
        </svg>
      </span>
      <span>Care Cuts</span>
    </a>
  );
}

function KitIllustration() {
  return (
    <svg className="kit-illustration" viewBox="0 0 360 290" role="img" aria-label="A tote bag holding a comb, a toothbrush, and a bottle of shampoo">
      <ellipse cx="180" cy="272" rx="128" ry="10" fill="rgba(110, 61, 71, 0.12)" />
      {/* bottle */}
      <g transform="rotate(-8 132 120)">
        <rect x="108" y="64" width="50" height="112" rx="14" fill="#fff8f1" stroke="#6e3d47" strokeWidth="2.5" />
        <rect x="120" y="44" width="26" height="24" rx="5" fill="#d9a441" stroke="#6e3d47" strokeWidth="2.5" />
        <rect x="118" y="92" width="30" height="34" rx="6" fill="#f7e3dc" />
      </g>
      {/* toothbrush */}
      <g transform="rotate(14 210 110)">
        <rect x="203" y="40" width="12" height="140" rx="6" fill="#d9a441" stroke="#6e3d47" strokeWidth="2.5" />
        <rect x="199" y="34" width="20" height="24" rx="4" fill="#fff8f1" stroke="#6e3d47" strokeWidth="2.5" />
      </g>
      {/* comb */}
      <g transform="rotate(-24 250 120)">
        <rect x="226" y="70" width="58" height="16" rx="6" fill="#fff8f1" stroke="#6e3d47" strokeWidth="2.5" />
        {[232, 241, 250, 259, 268, 277].map((x) => (
          <rect key={x} x={x} y="84" width="4" height="70" rx="2" fill="#fff8f1" stroke="#6e3d47" strokeWidth="2" />
        ))}
      </g>
      {/* handles */}
      <path d="M118 146 C118 92 160 92 160 146" fill="none" stroke="#6e3d47" strokeWidth="7" strokeLinecap="round" />
      <path d="M200 146 C200 92 242 92 242 146" fill="none" stroke="#6e3d47" strokeWidth="7" strokeLinecap="round" />
      {/* bag */}
      <path d="M78 146 H282 L268 266 Q266 274 258 274 H102 Q94 274 92 266 Z" fill="#8c4a5a" stroke="#6e3d47" strokeWidth="2.5" />
      <path d="M78 146 H282" stroke="#6e3d47" strokeWidth="2.5" />
      <text x="180" y="218" textAnchor="middle" fill="#fff8f1" fontFamily="Fraunces, Georgia, serif" fontSize="26" fontWeight="600">Care Cuts</text>
      <circle cx="180" cy="242" r="4" fill="#d9a441" />
    </svg>
  );
}

function FormStatusMessage({ status }: { status: FormStatus }) {
  if (status === 'sent') {
    return (
      <p className="form-success" role="status">
        Thank you. Your message was sent, and a real person will be in touch soon.
      </p>
    );
  }
  if (status === 'error') {
    return (
      <p className="form-success" role="alert">
        Your message did not send. Please try again, or write to us directly at{' '}
        <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
      </p>
    );
  }
  return null;
}

function SectionHeading({ kicker, id, title, children }: { kicker: string; id: string; title: string; children?: ReactNode }) {
  return (
    <div className="section-heading with-kicker">
      <span className="section-kicker">{kicker}</span>
      <div>
        <h2 id={id} className="text-balance">{title}</h2>
        {children}
      </div>
    </div>
  );
}

function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [volunteerStatus, setVolunteerStatus] = useState<FormStatus>('idle');
  const [visitStatus, setVisitStatus] = useState<FormStatus>('idle');

  const closeMenu = () => setMenuOpen(false);

  const handleVolunteerSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    if (formData.get('botcheck')) return;
    const name = String(formData.get('name') ?? '');
    const email = String(formData.get('email') ?? '');
    const school = String(formData.get('school') ?? '');
    const location = String(formData.get('location') ?? '');
    const note = String(formData.get('note') ?? '');

    setVolunteerStatus('sending');
    try {
      await sendToWeb3Forms({
        subject: `Volunteer interest from ${name}`,
        from_name: 'Care Cuts website',
        name,
        email,
        'School and program': school,
        'City or region': location,
        'A little about me': note,
      });
      setVolunteerStatus('sent');
      form.reset();
    } catch {
      setVolunteerStatus('error');
    }
  };

  const handleVisitRequestSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    if (formData.get('botcheck')) return;
    const requester = String(formData.get('requester') ?? '');
    const email = String(formData.get('requesterEmail') ?? '');
    const person = String(formData.get('person') ?? '');
    const setting = String(formData.get('setting') ?? '');
    const location = String(formData.get('visitLocation') ?? '');
    const supplies = formData.getAll('supplies').map(String);
    const stay = formData.get('stay') ? 'Yes' : 'No, just the supplies';
    const note = String(formData.get('requestNote') ?? '');

    setVisitStatus('sending');
    try {
      await sendToWeb3Forms({
        subject: `Supply request for ${person}`,
        from_name: 'Care Cuts website',
        name: requester,
        email,
        "Person we'd be visiting": person,
        Setting: setting,
        'Facility, neighborhood, or city': location,
        'Supplies that would help': supplies.length ? supplies.join(', ') : 'Not sure yet',
        'Would like a volunteer to stay and help or visit': stay,
        'Anything else to know': note || 'Nothing added',
      });
      setVisitStatus('sent');
      form.reset();
    } catch {
      setVisitStatus('error');
    }
  };

  return (
    <div className="site-shell" id="top">
      <header className="site-header">
        <div className="section-shell">
          <div className="header-inner">
            <Brand />
            <nav className="desktop-nav" aria-label="Main navigation">
              {navItems.map((item) => (
                <a href={item.href} key={item.href} data-testid={`link-nav-${item.label.toLowerCase().replaceAll(' ', '-')}`}>
                  {item.label}
                </a>
              ))}
              <a className="header-action" href="#request" data-testid="link-nav-request">
                Request supplies <ArrowDownRight size={15} strokeWidth={2.2} />
              </a>
            </nav>
            <button
              className="mobile-menu-button"
              type="button"
              aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((open) => !open)}
              data-testid="button-mobile-menu"
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
          <nav className={`mobile-nav${menuOpen ? ' is-open' : ''}`} aria-label="Mobile navigation">
            {navItems.map((item) => (
              <a href={item.href} key={item.href} onClick={closeMenu} data-testid={`link-mobile-${item.label.toLowerCase().replaceAll(' ', '-')}`}>
                {item.label}
              </a>
            ))}
            <a href="#request" onClick={closeMenu} data-testid="link-mobile-request">
              Request supplies
            </a>
          </nav>
        </div>
      </header>
      <main>
        <section className="hero" aria-labelledby="hero-title">
          <div className="section-shell hero-grid">
            <div className="reveal">
              <div className="eyebrow">Student volunteers in Colorado</div>
              <h1 id="hero-title" className="text-balance">
                Hair care and hygiene supplies, <em>brought to you.</em>
              </h1>
              <p className="hero-copy">
                Care Cuts is a group of student volunteers. We bring free hair care and hygiene supplies to people who cannot easily get them, whether they are in a hospital bed, a shelter, a school, or at home. And we bring the time to sit and talk.
              </p>
              <div className="hero-actions">
                <a className="button-primary" href="#request" data-testid="button-request-visit">
                  Request supplies <ArrowDownRight size={17} />
                </a>
                <a className="button-secondary" href="#volunteer" data-testid="button-volunteer-with-us">
                  Volunteer with us
                </a>
              </div>
              <div className="hero-note">
                <span className="hero-note-mark" aria-hidden="true" />
                <span>Always free. We are students, not licensed barbers, so we do not give professional haircuts.</span>
              </div>
            </div>
            <div className="kit-card reveal reveal-delay-1">
              <div className="card-topline">
                <span>A typical kit</span>
                <span>Free</span>
              </div>
              <KitIllustration />
              <p>Shampoo, a comb, a toothbrush, and whatever else would help. Every bag is packed for the person receiving it.</p>
            </div>
          </div>
        </section>

        <section className="section section-blush" id="what-we-do" aria-labelledby="what-we-do-title">
          <div className="section-shell">
            <SectionHeading kicker="What we do" id="what-we-do-title" title="Simple care, clearly described.">
              <p>We want you to know exactly what to expect before you ask. Here is what a Care Cuts visit includes, and what it does not.</p>
            </SectionHeading>
            <div className="scope-grid">
              <div className="scope-card scope-yes">
                <h3>What we do</h3>
                <ul>
                  {weDo.map((item) => (
                    <li key={item}>
                      <span className="scope-icon" aria-hidden="true"><Check size={15} strokeWidth={3} /></span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="scope-card scope-no">
                <h3>What we do not do</h3>
                <ul>
                  {weDoNot.map((item) => (
                    <li key={item}>
                      <span className="scope-icon" aria-hidden="true"><Minus size={15} strokeWidth={3} /></span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section className="section" id="kits" aria-labelledby="kits-title">
          <div className="section-shell">
            <SectionHeading kicker="What we bring" id="kits-title" title="The everyday basics that are easy to run out of.">
              <p>Kits change with what has been donated, so tell us what would help most. Hair texture, scent sensitivities, and favorite products all matter, and we will do our best to match them.</p>
            </SectionHeading>
            <div className="offering-grid">
              {kitGroups.map((group) => (
                <article className="offering" key={group.number} data-testid={`card-offering-${group.number}`}>
                  <div className="offering-number">{group.number}</div>
                  <h3>{group.title}</h3>
                  <ul>
                    {group.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section section-blush" id="how-it-works" aria-labelledby="how-title">
          <div className="section-shell request-layout">
            <div className="invite-copy">
              <div className="section-kicker">How it works</div>
              <h2 id="how-title" className="text-balance">Just ask. We will take it from there.</h2>
              <p>Anyone can request supplies. The person does not need to be a patient or stuck at home. If a few fresh basics and a little company would help them feel more like themselves, that is reason enough.</p>
              <div className="places-grid">
                {places.map(([title, description]) => (
                  <div className="place" key={title}>
                    <h3>{title}</h3>
                    <p>{description}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="process" aria-label="How a request works">
              {steps.map(([number, title, description]) => (
                <div className="process-step" key={number} data-testid={`process-step-${number}`}>
                  <span className="process-number">{number}</span>
                  <div>
                    <h3>{title}</h3>
                    <p>{description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="request" aria-labelledby="request-title">
          <div className="section-shell">
            <div className="request-form-card" id="request-form">
              <div className="request-form-intro">
                <div className="section-kicker">Request supplies</div>
                <h2 id="request-title">Tell us what would help.</h2>
                <p>A student volunteer will write back as soon as we can. Please leave out private medical details. We only need to know what supplies would be useful and where to bring them.</p>
              </div>
              <form className="request-form" onSubmit={handleVisitRequestSubmit}>
                <input type="checkbox" name="botcheck" style={{ display: 'none' }} tabIndex={-1} autoComplete="off" />
                <div className="form-field">
                  <label htmlFor="requester-name">Your name</label>
                  <input id="requester-name" name="requester" type="text" autoComplete="name" required />
                </div>
                <div className="form-field">
                  <label htmlFor="requester-email">Your email address</label>
                  <input id="requester-email" name="requesterEmail" type="email" autoComplete="email" required />
                </div>
                <div className="form-field">
                  <label htmlFor="visit-person">First name of the person receiving supplies</label>
                  <input id="visit-person" name="person" type="text" placeholder="Can be you" required />
                </div>
                <div className="form-field">
                  <label htmlFor="visit-setting">Where are they?</label>
                  <select id="visit-setting" name="setting" required defaultValue="">
                    <option value="" disabled>Choose one</option>
                    <option>Hospital</option>
                    <option>Shelter</option>
                    <option>School</option>
                    <option>Home</option>
                    <option>Somewhere else</option>
                  </select>
                </div>
                <div className="form-field form-field-full">
                  <label htmlFor="visit-location">Facility, neighborhood, or city</label>
                  <input id="visit-location" name="visitLocation" type="text" placeholder="For example, University Hospital in Aurora" required />
                </div>
                <fieldset className="form-field form-field-full checkbox-group">
                  <legend>What supplies would help? Choose any.</legend>
                  {['Hair care', 'Shaving', 'Oral care', 'Skin and body', 'Not sure yet'].map((option) => (
                    <label className="chip" key={option}>
                      <input type="checkbox" name="supplies" value={option} />
                      <span>{option}</span>
                    </label>
                  ))}
                </fieldset>
                <label className="toggle-row form-field-full">
                  <input type="checkbox" name="stay" />
                  <span>They would like a volunteer to stay a while, to help with simple grooming or just to visit.</span>
                </label>
                <div className="form-field form-field-full">
                  <label htmlFor="request-note">Anything else we should know? <span className="optional">Optional</span></label>
                  <textarea id="request-note" name="requestNote" placeholder="Hair type, product preferences, best times to visit..." />
                </div>
                <button className="button-primary request-submit" type="submit" disabled={visitStatus === 'sending'}>
                  {visitStatus === 'sending' ? 'Sending...' : 'Send request'} <ArrowDownRight size={17} />
                </button>
                <p className="form-note">Your request goes straight to our inbox. A person, not a bot, will reply.</p>
                <FormStatusMessage status={visitStatus} />
              </form>
            </div>
          </div>
        </section>

        <section className="section section-blush" id="why-it-matters" aria-labelledby="why-title">
          <div className="section-shell matters-grid">
            <div className="matters-copy">
              <div className="section-kicker">Why it matters</div>
              <h2 id="why-title" className="text-balance">Feeling clean is not a small thing.</h2>
              <p>Brushing your teeth, washing your hair, and shaving the way you like are some of the few routines a person still controls when so much else is out of their hands. When those routines slip, people stop feeling like themselves.</p>
              <p>A new toothbrush will not fix a hard stretch. But it can offer a bit of comfort and dignity, and a reminder that someone noticed.</p>
            </div>
            <aside className="founder-card">
              <div className="founder-note-label">How Care Cuts began</div>
              <p>Care Cuts was started by medical students in Colorado. We noticed how often patients on long hospital stays go without the basics most of us take for granted.</p>
              <p>Studies have linked personal hygiene with social wellbeing and better hospital outcomes. We cannot do a nurse’s job or a barber’s job, but we can show up with the right supplies and some time to spare.</p>
              <span className="card-signature">with care,<br />Evan</span>
            </aside>
          </div>
        </section>

        <section className="volunteer-section" id="volunteer" aria-labelledby="volunteer-title">
          <div className="section-shell volunteer-layout">
            <div className="volunteer-intro">
              <div className="section-kicker">Volunteer</div>
              <h2 id="volunteer-title" className="text-balance">Students, bring your patience.</h2>
              <p>Our volunteers are students. You do not need any barbering experience, and you will not be cutting hair. You will pack kits, deliver them, and spend unhurried time with the people you meet. Barbers at <a className="inline-link" href="https://www.snowleopardbarbershop.com/" target="_blank" rel="noreferrer">Snow Leopard Barbershop</a> teach our volunteers a few basic grooming skills so they can help safely when someone asks.</p>
              <a className="button-primary volunteer-link" href="#volunteer-form" data-testid="button-volunteer-interest">
                I want to volunteer <ArrowDownRight size={17} />
              </a>
            </div>
            <div className="expect-box">
              <h3>What to expect</h3>
              <p>A gentle start, at your own pace.</p>
              <ul className="expect-list">
                <li>An orientation on supplies, privacy, and working alongside hospital and shelter staff</li>
                <li>Basic grooming lessons from professional barbers</li>
                <li>Your first visits paired with an experienced volunteer</li>
                <li>Flexible roles: deliveries, kit packing, or outreach</li>
              </ul>
            </div>
          </div>
          <div className="section-shell volunteer-form-shell">
            <div className="volunteer-form-card" id="volunteer-form">
              <div className="volunteer-form-intro">
                <div className="section-kicker">Volunteer interest</div>
                <h3>Tell us a little about yourself.</h3>
                <p>Share a few details and we will start a conversation. No experience needed.</p>
              </div>
              <form className="volunteer-form" onSubmit={handleVolunteerSubmit}>
                <input type="checkbox" name="botcheck" style={{ display: 'none' }} tabIndex={-1} autoComplete="off" />
                <div className="form-field">
                  <label htmlFor="volunteer-name">Your name</label>
                  <input id="volunteer-name" name="name" type="text" autoComplete="name" required />
                </div>
                <div className="form-field">
                  <label htmlFor="volunteer-email">Email address</label>
                  <input id="volunteer-email" name="email" type="email" autoComplete="email" required />
                </div>
                <div className="form-field">
                  <label htmlFor="volunteer-school">School and program</label>
                  <input id="volunteer-school" name="school" type="text" placeholder="For example, CU Anschutz, nursing" required />
                </div>
                <div className="form-field">
                  <label htmlFor="volunteer-location">City or region</label>
                  <input id="volunteer-location" name="location" type="text" autoComplete="address-level2" required />
                </div>
                <div className="form-field form-field-full">
                  <label htmlFor="volunteer-note">What brings you to Care Cuts? <span className="optional">Optional</span></label>
                  <textarea id="volunteer-note" name="note" />
                </div>
                <button className="button-primary volunteer-submit" type="submit" disabled={volunteerStatus === 'sending'}>
                  {volunteerStatus === 'sending' ? 'Sending...' : 'Send volunteer interest'} <ArrowDownRight size={17} />
                </button>
                <p className="form-note">Your message goes straight to our inbox.</p>
                <FormStatusMessage status={volunteerStatus} />
              </form>
            </div>
          </div>
        </section>

        <section className="section" id="faq" aria-labelledby="faq-title">
          <div className="section-shell">
            <SectionHeading kicker="FAQ" id="faq-title" title="Good questions." />
            <div className="faq-list">
              {faqs.map((item) => (
                <details className="faq-item" key={item.q}>
                  <summary>
                    {item.q}
                    <span className="faq-toggle" aria-hidden="true" />
                  </summary>
                  <p>{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="section partner-section" id="partner" aria-labelledby="partner-title">
          <div className="section-shell">
            <div className="partner-banner">
              <div>
                <div className="section-kicker">Donate or partner</div>
                <h2 id="partner-title">Help us stock the kits.</h2>
                <p>Our kits depend on donations. If you are a shop, a product company, a school group, or someone with extra toothbrushes and travel sized shampoo, we would love to hear from you.</p>
              </div>
              <a className="button-secondary" href={`mailto:${CONTACT_EMAIL}?subject=Donating%20to%20Care%20Cuts`} data-testid="button-partner-with-us">
                Offer supplies <ArrowDownRight size={17} />
              </a>
            </div>
          </div>
        </section>

        <section className="contact-section" id="contact" aria-labelledby="contact-title">
          <div className="section-shell contact-copy">
            <span className="section-kicker">Contact</span>
            <h2 id="contact-title">Say hello.</h2>
            <a className="email-link" href={`mailto:${CONTACT_EMAIL}`} data-testid="link-email">{CONTACT_EMAIL}</a>
            <p className="contact-note">A real person reads this inbox. We will get back to you as soon as we can.</p>
          </div>
        </section>
      </main>
      <footer className="site-footer">
        <div className="section-shell footer-inner">
          <div className="footer-brand">
            <Brand />
          </div>
          <p className="footer-text">Care Cuts is an independent, student run volunteer program. Our volunteers are not licensed barbers, cosmetologists, or clinicians, and Care Cuts is not a clinical service. Hospital visits are always coordinated with the care team.</p>
        </div>
      </footer>
    </div>
  );
}

function Router() {
  return (
    <RoutedErrorBoundary>
      <Switch>
        <Route path="/" component={Home} />
        <Route component={NotFound} />
      </Switch>
    </RoutedErrorBoundary>
  );
}

function RoutedErrorBoundary({ children }: { children: ReactNode }) {
  const [location] = useLocation();
  return <ErrorBoundary resetKey={location}>{children}</ErrorBoundary>;
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, '')}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
