import Link from '@docusaurus/Link';
import {useState, type ReactNode} from 'react';
import styles from './Guide.module.css';

export function Availability({children}: {children: ReactNode}) {
  return <span className={styles.status}>{children}</span>;
}

export function Frameworks() {
  const paths = [
    ['Next.js', 'App Router with server sessions', 'nextjs'],
    ['React', 'Browser app with React state', 'react'],
    ['JavaScript', 'Framework-neutral browser app', 'javascript'],
    ['Standard OIDC', 'Use your own OpenID Connect library', 'oidc'],
  ];
  return <nav className={styles.grid} aria-label="Integration guides">
    {paths.map(([name, description, id]) => (
      <Link key={id} to={'/quickstarts/' + id}>
        <strong>{name}<span aria-hidden="true"> →</span></strong>
        <span>{description}</span>
      </Link>
    ))}
  </nav>;
}

export function Responsibilities() {
  return <div className={styles.grid}>
    <div><strong>Your application</strong>
      Provides the buttons, validates the callback with an SDK or library, creates
      its session and decides which records the user can access.</div>
    <div><strong>NamoID</strong>
      Hosts your branded screens, verifies credentials, applies registration and
      MFA policies, and returns a verifiable identity.</div>
  </div>;
}

type Screen = 'home' | 'login' | 'signup' | 'dashboard';

export function AppPreview() {
  const [screen, setScreen] = useState<Screen>('home');
  const signup = screen === 'signup';
  const hosted = signup || screen === 'login';
  const step = hosted ? 2 : screen === 'home' ? 1 : 3;
  const brand = <b className={styles.brand}>
    <svg aria-hidden="true" width="24" height="22" viewBox="0 0 24 22">
      <path d="M0 21 11 1h5L5 21zm9 0 8-14 7 14z" fill="currentColor"/>
    </svg>Acme</b>;
  return <figure className={styles.demo} aria-label="Interactive example of the Acme login and signup flow">
    <div className={styles.top}>
      <span>Interactive example</span><span>{step} / 3</span>
    </div>
    <div className={styles.stage} aria-live="polite">
      {hosted ? <div className={styles.dialog}>
        {brand}
        <strong>{signup ? 'Create your Acme account' : 'Log in to Acme'}</strong>
        <button type="button" onClick={() => setScreen('dashboard')}>Continue with Google</button>
        <button type="button" className={styles.primary} onClick={() => setScreen('dashboard')}>Continue with email</button>
        <button type="button" className={styles.plain} onClick={() => setScreen('home')}>Cancel</button>
      </div> : <div className={styles.app}>
        <div className={styles.bar}>{brand}
          {screen === 'home' ? <>
            <button type="button" className={styles.plain} onClick={() => setScreen('login')}>Log in</button>
            <button type="button" className={styles.primary} onClick={() => setScreen('signup')}>Sign up</button>
          </> : <button type="button" onClick={() => setScreen('home')}>Log out</button>}
        </div>
        {screen === 'home' ? <div className={styles.hero}>
          <strong>Plan your next project.</strong>
          <span>Keep tasks, notes and deadlines together.</span>
        </div> : <div className={styles.hero}>
          <strong>Welcome, Asha</strong>
          <span>Your dashboard · 2 active projects</span>
          <div className={styles.projects}><span>Website launch</span><span>Team retreat</span></div>
        </div>}
      </div>}
    </div>
    <figcaption>{screen === 'home' ? 'Try Log in or Sign up. This demo uses no real accounts.'
      : hosted ? 'Choose a method to simulate successful verification on Acme’s hosted page.'
      : 'Acme has accepted the verified identity and opened its own session.'}</figcaption>
  </figure>;
}
