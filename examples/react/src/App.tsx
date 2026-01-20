import {
  AutoYear,
  Copyright,
  LastUpdated,
  EnvBanner,
  EnvGate,
  useEnvironment,
} from '@maintly/react';

function App() {
  const { environment, isDevelopment } = useEnvironment();

  return (
    <div className="app">
      <EnvBanner />

      <header>
        <h1>🔧 Maintly React Example</h1>
        <p className="tagline">
          Install once. Never manually update boring website stuff again.
        </p>
      </header>

      <main>
        <section className="demo-section">
          <h2>📅 AutoYear Component</h2>
          <p>
            Use <code>{'<AutoYear />'}</code> for automatic year updates:
          </p>
          <div className="demo-value">
            © <AutoYear /> Your Company
          </div>
        </section>

        <section className="demo-section">
          <h2>📅 Year Range</h2>
          <p>
            Add <code>startYear</code> prop for a year range:
          </p>
          <div className="demo-value">
            © <AutoYear startYear={2020} /> Your Company
          </div>
        </section>

        <section className="demo-section">
          <h2>📝 Copyright Component</h2>
          <p>
            Use <code>{'<Copyright />'}</code> for complete copyright text:
          </p>
          <div className="demo-value">
            <Copyright holder="Acme Inc" startYear={2020} />
          </div>
        </section>

        <section className="demo-section">
          <h2>🕐 LastUpdated Component</h2>
          <p>
            Use <code>{'<LastUpdated />'}</code> for timestamps:
          </p>
          <div className="demo-value">
            <LastUpdated prefix="Last updated: " />
          </div>
        </section>

        <section className="demo-section">
          <h2>🕐 Custom Date Format</h2>
          <p>
            Add <code>format</code> prop for custom formatting:
          </p>
          <div className="demo-value">
            <LastUpdated format="YYYY-MM-DD" prefix="Updated: " />
          </div>
        </section>

        <section className="demo-section">
          <h2>🕐 Relative Time</h2>
          <p>
            Add <code>relative</code> prop for relative time:
          </p>
          <div className="demo-value">
            <LastUpdated
              date={new Date(Date.now() - 2 * 24 * 60 * 60 * 1000)}
              relative
              prefix="Updated "
            />
          </div>
        </section>

        <section className="demo-section">
          <h2>🌍 Environment Detection</h2>
          <p>
            Use <code>useEnvironment()</code> hook:
          </p>
          <div className="demo-value">
            Current environment: <strong>{environment}</strong>
          </div>
        </section>

        <section className="demo-section">
          <h2>🚧 EnvGate Component</h2>
          <p>
            Use <code>{'<EnvGate />'}</code> for conditional rendering:
          </p>
          <div className="demo-value">
            <EnvGate showIn={['development', 'staging']}>
              <span style={{ color: '#10b981' }}>
                ✓ Debug tools visible in dev/staging
              </span>
            </EnvGate>
            <EnvGate showIn="production">
              <span style={{ color: '#ef4444' }}>
                ✗ Hidden in production
              </span>
            </EnvGate>
          </div>
        </section>

        {isDevelopment && (
          <section className="demo-section debug">
            <h2>🐛 Debug Panel (Dev Only)</h2>
            <p>This section only appears in development mode.</p>
            <pre>
              {JSON.stringify(
                {
                  environment,
                  buildTime: __MAINTLY_BUILD_TIME__,
                  year: __MAINTLY_YEAR__,
                },
                null,
                2
              )}
            </pre>
          </section>
        )}
      </main>

      <footer>
        <Copyright holder="Maintly" startYear={2024} />
        <span> • All rights reserved</span>
      </footer>
    </div>
  );
}

// Declare Vite plugin globals
declare const __MAINTLY_BUILD_TIME__: string;
declare const __MAINTLY_YEAR__: string;

export default App;
