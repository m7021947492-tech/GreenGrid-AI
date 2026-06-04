// GreenGrid AI – Main Application
const App = {
  currentModule: 'dashboard',
  currentUser: null,
  charts: {},
  map: null,
  markers: [],

  init() {
    this.renderLogin();
  },

  renderLogin() {
    document.getElementById('app').innerHTML = `
    <div id="login-screen">
      <div style="width:420px">
        <div class="card" style="padding:40px">
          <div style="text-align:center;margin-bottom:32px">
            <div style="width:60px;height:60px;background:linear-gradient(135deg,#00c853,#009624);border-radius:16px;display:flex;align-items:center;justify-content:center;margin:0 auto 16px;font-size:28px">⚡</div>
            <h1 style="font-size:24px;font-weight:700;color:#00c853">GreenGrid AI</h1>
            <p style="color:#94a3b8;font-size:13px;margin-top:4px">Smart Energy Storage & Carbon Credit Platform</p>
          </div>
          <div style="margin-bottom:16px">
            <label style="font-size:12px;color:#94a3b8;display:block;margin-bottom:6px">EMAIL ADDRESS</label>
            <input id="login-email" type="email" value="admin@greengrid.ai" placeholder="admin@greengrid.ai"
              style="width:100%;background:#0f172a;border:1px solid #1f2937;border-radius:8px;padding:10px 14px;color:#f1f5f9;font-size:14px;outline:none"/>
          </div>
          <div style="margin-bottom:16px">
            <label style="font-size:12px;color:#94a3b8;display:block;margin-bottom:6px">PASSWORD</label>
            <input id="login-pass" type="password" value="password123" placeholder="••••••••"
              style="width:100%;background:#0f172a;border:1px solid #1f2937;border-radius:8px;padding:10px 14px;color:#f1f5f9;font-size:14px;outline:none"/>
          </div>
          <div style="margin-bottom:20px;display:flex;align-items:center;justify-content:space-between">
            <label style="display:flex;align-items:center;gap:8px;font-size:13px;color:#94a3b8;cursor:pointer">
              <input type="checkbox" checked/> Remember me
            </label>
            <a href="#" style="font-size:13px;color:#00c853">Forgot password?</a>
          </div>
          <button onclick="App.doLogin()" class="btn btn-primary" style="width:100%;justify-content:center;padding:12px">
            <i class="fas fa-sign-in-alt"></i> Sign In to Platform
          </button>
          <div style="margin-top:24px;padding-top:24px;border-top:1px solid #1f2937">
            <p style="font-size:12px;color:#94a3b8;text-align:center;margin-bottom:12px">Quick Login As:</p>
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">
              ${['Super Admin','Organization Admin','Utility Operator','Government Officer'].map(r=>`
              <button onclick="App.quickLogin('${r}')" style="padding:8px;background:#0f172a;border:1px solid #1f2937;border-radius:6px;color:#94a3b8;font-size:11px;cursor:pointer;transition:all 0.2s" onmouseover="this.style.color='#00c853'" onmouseout="this.style.color='#94a3b8'">${r}</button>`).join('')}
            </div>
          </div>
        </div>
      </div>
    </div>`;
  },

  quickLogin(role) {
    this.currentUser = { name: 'Rajesh Kumar', role, org: 'Maharashtra DISCOM', avatar: 'RK' };
    this.renderApp();
  },

  doLogin() {
    const email = document.getElementById('login-email').value;
    this.currentUser = { name: 'Admin User', role: 'Super Admin', org: 'GreenGrid HQ', avatar: 'AU', email };
    this.renderApp();
  },

  renderApp() {
    document.getElementById('app').innerHTML = `
    <div id="sidebar">
      <div class="logo">
        <div style="display:flex;align-items:center;gap:10px">
          <div style="width:36px;height:36px;background:linear-gradient(135deg,#00c853,#009624);border-radius:10px;display:flex;align-items:center;justify-content:center;font-size:18px;flex-shrink:0">⚡</div>
          <div>
            <h1>GreenGrid AI</h1>
            <span>v2.5 Enterprise</span>
          </div>
        </div>
      </div>
      ${this.renderNav()}
    </div>

    <div id="main-content">
      ${this.renderTopbar()}
      <div id="module-content" class="fade-in"></div>
    </div>`;

    this.loadModule('dashboard');
  },

  renderNav() {
    const navGroups = [
      { title: 'Overview', items: [
        { id:'dashboard', icon:'fa-tachometer-alt', label:'Executive Dashboard' },
        { id:'alerts', icon:'fa-bell', label:'Alerts & Notifications' },
      ]},
      { title: 'Energy Assets', items: [
        { id:'bess', icon:'fa-battery-three-quarters', label:'BESS Management' },
        { id:'solar', icon:'fa-solar-panel', label:'Solar Plants' },
        { id:'wind', icon:'fa-wind', label:'Wind Energy' },
        { id:'vpp', icon:'fa-network-wired', label:'Virtual Power Plant' },
        { id:'ems', icon:'fa-bolt', label:'Energy Management (EMS)' },
      ]},
      { title: 'GIS & Environment', items: [
        { id:'gis', icon:'fa-map-marked-alt', label:'GIS Asset Map' },
        { id:'environmental', icon:'fa-leaf', label:'Environmental Monitor' },
        { id:'drone', icon:'fa-drone', label:'Drone & Satellite' },
      ]},
      { title: 'Carbon & ESG', items: [
        { id:'carbon', icon:'fa-seedling', label:'Carbon Credits' },
        { id:'esg', icon:'fa-chart-pie', label:'ESG Reporting' },
      ]},
      { title: 'Smart Operations', items: [
        { id:'iot', icon:'fa-microchip', label:'IoT Device Mgmt' },
        { id:'assets', icon:'fa-boxes', label:'Asset Management' },
        { id:'maintenance', icon:'fa-tools', label:'Maintenance' },
        { id:'ai', icon:'fa-brain', label:'AI Analytics Engine' },
      ]},
      { title: 'Compliance & Finance', items: [
        { id:'compliance', icon:'fa-shield-alt', label:'Compliance' },
        { id:'financial', icon:'fa-rupee-sign', label:'Financial Analytics' },
        { id:'documents', icon:'fa-file-alt', label:'Documents' },
        { id:'reports', icon:'fa-chart-bar', label:'Reports & Export' },
      ]},
      { title: 'Administration', items: [
        { id:'users', icon:'fa-users', label:'User Management' },
        { id:'settings', icon:'fa-cog', label:'Settings' },
      ]},
    ];
    return navGroups.map(g => `
    <div class="nav-section">
      <div class="nav-section-title">${g.title}</div>
      ${g.items.map(item => `
      <div class="nav-item ${item.id === this.currentModule ? 'active' : ''}" onclick="App.loadModule('${item.id}')" id="nav-${item.id}">
        <i class="fas ${item.icon}"></i> ${item.label}
      </div>`).join('')}
    </div>`).join('') + `
    <div style="padding:12px 10px;border-top:1px solid #1f2937;margin-top:8px">
      <div style="padding:8px 10px;margin-bottom:8px;background:#0f172a;border-radius:8px">
        <div style="display:flex;align-items:center;gap:8px">
          <div style="width:32px;height:32px;background:linear-gradient(135deg,#00c853,#1565c0);border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:11px;font-weight:700;flex-shrink:0">${this.currentUser?.avatar||'U'}</div>
          <div style="min-width:0">
            <div style="font-size:12px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${this.currentUser?.name||'User'}</div>
            <div style="font-size:10px;color:#64748b;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${this.currentUser?.org||''}</div>
          </div>
        </div>
      </div>
      <button onclick="App.logout()" style="width:100%;display:flex;align-items:center;justify-content:center;gap:8px;padding:10px;background:rgba(239,68,68,0.1);border:1px solid rgba(239,68,68,0.25);border-radius:8px;color:#ef4444;font-size:13px;font-weight:600;cursor:pointer;transition:all 0.2s" onmouseover="this.style.background='rgba(239,68,68,0.2)'" onmouseout="this.style.background='rgba(239,68,68,0.1)'">
        <i class="fas fa-sign-out-alt"></i> Sign Out
      </button>
    </div>`;
  },

  renderTopbar() {
    return `
    <div id="topbar">
      <div style="display:flex;align-items:center;gap:16px">
        <button onclick="App.toggleSidebar()" style="background:none;border:none;color:#94a3b8;cursor:pointer;font-size:18px"><i class="fas fa-bars"></i></button>
        <div>
          <div style="font-size:14px;font-weight:600" id="topbar-title">Executive Dashboard</div>
          <div style="font-size:11px;color:#94a3b8">Maharashtra DISCOM · Last updated: <span id="last-updated">just now</span></div>
        </div>
      </div>
      <div style="display:flex;align-items:center;gap:16px">
        <div style="display:flex;align-items:center;gap:6px;background:#0f172a;padding:6px 12px;border-radius:8px;border:1px solid #1f2937">
          <span class="pulse-dot green"></span>
          <span style="font-size:12px;color:#22c55e">All Systems Online</span>
        </div>
        <div style="position:relative">
          <button style="background:none;border:none;color:#94a3b8;cursor:pointer;font-size:18px;position:relative"><i class="fas fa-bell"></i><span class="notif-badge">7</span></button>
        </div>
        <div style="display:flex;align-items:center;gap:8px">
          <div style="display:flex;align-items:center;gap:8px;cursor:pointer" onclick="App.loadModule('settings')">
            <div style="width:32px;height:32px;background:linear-gradient(135deg,#00c853,#1565c0);border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:700">${this.currentUser?.avatar||'U'}</div>
            <div>
              <div style="font-size:13px;font-weight:600">${this.currentUser?.name||'User'}</div>
              <div style="font-size:11px;color:#94a3b8">${this.currentUser?.role||'Admin'}</div>
            </div>
          </div>
          <button onclick="App.logout()" title="Logout" style="background:rgba(239,68,68,0.1);border:1px solid rgba(239,68,68,0.3);color:#ef4444;border-radius:8px;padding:7px 12px;cursor:pointer;font-size:13px;display:flex;align-items:center;gap:6px;transition:all 0.2s;margin-left:4px" onmouseover="this.style.background='rgba(239,68,68,0.2)'" onmouseout="this.style.background='rgba(239,68,68,0.1)'">
            <i class="fas fa-sign-out-alt"></i> <span style="font-size:12px;font-weight:600">Logout</span>
          </button>
        </div>
      </div>
    </div>`;
  },

  logout() {
    // Clear user session
    this.currentUser = null;
    this.currentModule = 'dashboard';
    // Destroy charts
    Object.values(this.charts).forEach(c => { try { c.destroy(); } catch(e){} });
    this.charts = {};
    // Remove map
    if (this.map) { try { this.map.remove(); } catch(e){} this.map = null; }
    this.markers = [];
    // Show logout toast briefly then redirect to login
    document.getElementById('app').innerHTML = `
    <div id="login-screen">
      <div style="text-align:center">
        <div style="width:64px;height:64px;background:rgba(0,200,83,0.15);border-radius:50%;display:flex;align-items:center;justify-content:center;margin:0 auto 16px;font-size:28px">👋</div>
        <h2 style="font-size:20px;font-weight:700;color:#00c853;margin-bottom:8px">Logged Out Successfully</h2>
        <p style="color:#94a3b8;font-size:13px;margin-bottom:24px">You have been securely signed out of GreenGrid AI.</p>
        <div style="width:8px;height:8px;background:#00c853;border-radius:50%;display:inline-block;animation:pulse-green 1s infinite"></div>
        <p style="color:#64748b;font-size:12px;margin-top:8px">Redirecting to login...</p>
      </div>
    </div>`;
    setTimeout(() => this.renderLogin(), 1500);
  },

  toggleSidebar() {
    document.getElementById('sidebar').classList.toggle('collapsed');
    document.getElementById('main-content').classList.toggle('expanded');
  },

  loadModule(moduleId) {
    this.currentModule = moduleId;
    // Update nav active states
    document.querySelectorAll('.nav-item').forEach(el => el.classList.remove('active'));
    const navEl = document.getElementById('nav-' + moduleId);
    if (navEl) navEl.classList.add('active');

    const titles = {
      dashboard: 'Executive Dashboard', bess: 'BESS Management',
      solar: 'Solar Plant Management', wind: 'Wind Energy Management',
      ems: 'Energy Management System', vpp: 'Virtual Power Plant',
      carbon: 'Carbon Credit Management', gis: 'GIS Asset Map',
      environmental: 'Environmental Monitoring', drone: 'Drone & Satellite Analytics',
      iot: 'IoT Device Management', assets: 'Smart Asset Management',
      maintenance: 'Maintenance Management', ai: 'AI Analytics Engine',
      compliance: 'Compliance Management', financial: 'Financial Analytics',
      documents: 'Document Management', reports: 'Reports & Analytics',
      users: 'User Management', settings: 'Platform Settings',
      esg: 'ESG Reporting', alerts: 'Alerts & Notifications'
    };
    document.getElementById('topbar-title').textContent = titles[moduleId] || moduleId;

    const content = document.getElementById('module-content');
    content.className = 'fade-in';
    content.innerHTML = '';

    // Destroy existing charts
    Object.values(this.charts).forEach(c => { try { c.destroy(); } catch(e){} });
    this.charts = {};

    const modules = {
      dashboard: () => Modules.dashboard(),
      bess: () => Modules.bess(),
      solar: () => Modules.solar(),
      wind: () => Modules.wind(),
      ems: () => Modules.ems(),
      vpp: () => Modules.vpp(),
      carbon: () => Modules.carbon(),
      gis: () => Modules.gis(),
      environmental: () => Modules.environmental(),
      drone: () => Modules.drone(),
      iot: () => Modules.iot(),
      assets: () => Modules.assets(),
      maintenance: () => Modules.maintenance(),
      ai: () => Modules.aiAnalytics(),
      compliance: () => Modules.compliance(),
      financial: () => Modules.financial(),
      documents: () => Modules.documents(),
      reports: () => Modules.reports(),
      users: () => Modules.users(),
      settings: () => Modules.settings(),
      esg: () => Modules.esg(),
      alerts: () => Modules.alertsModule()
    };

    if (modules[moduleId]) {
      content.innerHTML = modules[moduleId]();
      setTimeout(() => this.initCharts(moduleId), 100);
      setTimeout(() => this.updateTime(), 1000);
    }
  },

  updateTime() {
    const el = document.getElementById('last-updated');
    if (el) el.textContent = new Date().toLocaleTimeString();
  },

  initCharts(moduleId) {
    const chartInits = {
      dashboard: Charts.initDashboard,
      bess: Charts.initBESS,
      solar: Charts.initSolar,
      wind: Charts.initWind,
      ems: Charts.initEMS,
      carbon: Charts.initCarbon,
      financial: Charts.initFinancial,
      ai: Charts.initAI,
      environmental: Charts.initEnvironmental,
      gis: Charts.initGIS,
    };
    if (chartInits[moduleId]) chartInits[moduleId]();
  },

  tabSwitch(tabId, groupId) {
    const group = document.getElementById(groupId);
    if (!group) return;
    group.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
    group.querySelectorAll('.tab-panel').forEach(p => p.style.display = 'none');
    document.getElementById(tabId + '-tab') && document.getElementById(tabId + '-tab').classList.add('active');
    document.getElementById(tabId + '-panel') && (document.getElementById(tabId + '-panel').style.display = 'block');
  }
};
