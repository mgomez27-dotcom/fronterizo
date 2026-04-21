const screenContent = document.getElementById('screen-content');
const screenTabs = Array.from(document.querySelectorAll('[data-screen]'));

const screens = {
  login: `
    <section class="screen-view">
      <div class="phone-illustration">
        ${mascotSvg('mascot-large')}
      </div>
      <div>
        <h2 class="screen-title">Fronterizo</h2>
        <p class="screen-subtitle">Border-focused mobility and delay alerts for school pickups and daily commutes.</p>
        <div class="login-actions">
          <button class="login-button">Log In</button>
          <button class="login-link">Sign Up</button>
        </div>
      </div>
    </section>
  `,
  settings: `
    <section class="screen-view">
      <div class="phone-illustration" style="min-height: 176px; align-items: flex-start;">
        ${mascotSvg('mascot', true)}
      </div>
      <div>
        <h2 class="screen-title" style="font-size: 1.9rem; text-align: left; margin-bottom: 12px;">Settings</h2>
        <div class="settings-list">
          ${settingsRow('Account')}
          ${settingsRow('Device Connection')}
          ${settingsRow('Emergency Contacts')}
        </div>
      </div>
    </section>
  `,
  route: `
    <section class="screen-view">
      <div class="route-map">
        <svg class="route-lines" viewBox="0 0 360 360" fill="none" aria-hidden="true">
          <path d="M20 40 L84 64 L112 150 L166 194 L220 170 L302 140" stroke="rgba(121,227,107,0.88)" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" />
          <path d="M162 194 L166 252 L184 292" stroke="rgba(121,227,107,0.88)" stroke-width="5" stroke-linecap="round" />
        </svg>
        <div class="route-marker origin"></div>
        <div class="route-marker destination"></div>
        <div class="route-label">School</div>
        <div style="position:absolute; left:150px; top:115px;">${mascotSvg('mascot', false, 132)}</div>
      </div>
      <div class="route-eta">
        <div>
          <strong>9 min</strong>
          <small>Current ETA to School</small>
        </div>
        <div class="route-bar" aria-hidden="true"></div>
      </div>
    </section>
  `,
  delay: `
    <section class="screen-view" style="justify-content: center; gap: 6px;">
      <div class="alert-badge">!</div>
      <h2 class="alert-title">Delay detected at the border</h2>
      <p class="alert-copy">The route is taking longer than expected. Send a notification to School right away.</p>
      <button class="alert-button">Send Alert</button>
    </section>
  `,
  sent: `
    <section class="screen-view">
      <div class="route-map" style="height: 290px; margin-bottom: 12px;">
        <svg class="route-lines" viewBox="0 0 360 360" fill="none" aria-hidden="true">
          <path d="M24 34 L92 64 L122 146 L176 188 L244 165 L304 136" stroke="rgba(121,227,107,0.92)" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" />
          <path d="M176 188 L176 250 L192 300" stroke="rgba(121,227,107,0.92)" stroke-width="5" stroke-linecap="round" />
        </svg>
        <div class="route-marker origin" style="left: 74px; top: 153px;"></div>
        <div class="route-marker destination" style="right: 92px; top: 180px;"></div>
        <div class="route-label" style="right: 58px; top: 156px;">School</div>
        <div style="position:absolute; left:146px; top:58px;">${mascotSvg('mascot', false, 152)}</div>
      </div>
      <div>
        <strong style="font-size: 2.4rem; color: var(--accent);">9 min</strong>
        <p class="screen-subtitle" style="text-align: left; max-width: none; margin-top: 6px;">Alert queued and route update shared with School.</p>
      </div>
    </section>
  `,
  success: `
    <section class="screen-view" style="justify-content: center;">
      <div class="success-icon">✓</div>
      <h2 class="success-title">Alert has been sent to School</h2>
      <p class="success-copy">School will be notified of a delay.</p>
      <button class="success-button">OK</button>
    </section>
  `,
};

function settingsRow(label) {
  return `
    <div class="settings-row">
      <span class="settings-name">${label}</span>
      <span class="settings-arrow">›</span>
    </div>
  `;
}

function mascotSvg(className, outlined = false, width = 180) {
  const outline = outlined ? 'stroke="rgba(82, 135, 78, 0.9)" stroke-width="8"' : '';
  const bodyFill = outlined ? 'rgba(121,227,107,0.82)' : '#9ef06e';
  const accentFill = outlined ? 'rgba(121,227,107,0.72)' : '#7ed957';
  return `
    <svg class="${className}" viewBox="0 0 220 220" width="${width}" height="${Math.round((width / 220) * 220)}" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <linearGradient id="g1" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#b9fb79"/>
          <stop offset="100%" stop-color="#68c94b"/>
        </linearGradient>
      </defs>
      <g fill="none" ${outline}>
        <path d="M80 169c-2 12-11 18-18 18-12 0-21-9-21-21 0-11 8-19 19-20" stroke="rgba(121,227,107,0.72)" stroke-linecap="round"/>
      </g>
      <g>
        <path d="M140 56c0-18-15-34-34-34h-3c-40 0-67 31-67 69 0 6 1 12 2 18-17 9-28 28-28 50 0 30 18 53 48 53h58c39 0 73-26 73-65 0-25-13-46-31-58 1-5 2-10 2-16z" fill="url(#g1)"/>
        <ellipse cx="97" cy="102" rx="11" ry="13" fill="#16303b"/>
        <circle cx="94" cy="99" r="3" fill="#fff"/>
        <path d="M120 108c12 7 26 7 37 2 5-2 11 3 8 9-6 13-23 21-41 17-10-2-17-9-15-18 2-5 6-12 11-10z" fill="#16303b" opacity="0.28"/>
        <path d="M132 134c12 6 19 18 19 33 0 13-8 22-19 28-10 6-23 9-36 9-1-11-1-21-1-31 0-18 1-31 4-42 11-1 22-1 33 3z" fill="#8fe14d" opacity="0.55"/>
        <ellipse cx="120" cy="92" rx="53" ry="43" fill="rgba(255,255,255,0.08)"/>
        <path d="M116 38c26 2 47 20 54 45 7 27-3 57-26 72-18 12-43 15-65 9" stroke="rgba(255,255,255,0.08)" stroke-width="18" stroke-linecap="round"/>
        <path d="M67 136c-9 11-14 24-14 38 0 10 3 18 9 24" stroke="#6abf56" stroke-width="8" stroke-linecap="round"/>
        <path d="M166 125c10 8 15 18 15 31 0 12-3 22-10 30" stroke="#6abf56" stroke-width="8" stroke-linecap="round"/>
        <path d="M74 89c-1-10-9-16-18-16" stroke="#6abf56" stroke-width="7" stroke-linecap="round"/>
        <path d="M147 61c14 8 24 20 29 36" stroke="#6abf56" stroke-width="7" stroke-linecap="round"/>
        <circle cx="114" cy="79" r="8" fill="#16303b"/>
        <circle cx="111" cy="76" r="2.5" fill="#fff"/>
        <path d="M121 94c4 3 10 6 18 5" stroke="#16303b" stroke-width="5" stroke-linecap="round"/>
      </g>
      <path d="M171 37c10 0 18 8 18 18s-18 30-18 30-18-20-18-30 8-18 18-18z" fill="rgba(121,227,107,0.95)"/>
      <circle cx="171" cy="56" r="7" fill="#16303b"/>
      <path d="M171 49v14" stroke="#16303b" stroke-width="4" stroke-linecap="round"/>
    </svg>
  `;
}

function setScreen(name) {
  screenContent.innerHTML = screens[name] || screens.login;
  screenTabs.forEach((tab) => {
    tab.classList.toggle('is-active', tab.dataset.screen === name);
  });
}

screenTabs.forEach((tab) => {
  tab.addEventListener('click', () => setScreen(tab.dataset.screen));
});

document.querySelectorAll('[data-screen="login"]').forEach((button) => {
  button.addEventListener('click', () => setScreen('login'));
});

setScreen('login');
