// GreenGrid AI – All Modules
const Modules = {

  // ===== DASHBOARD =====
  dashboard() {
    return `
    <div style="padding:24px">
      <div style="margin-bottom:24px;display:flex;align-items:center;justify-content:space-between">
        <div>
          <h2 style="font-size:22px;font-weight:700">Executive Dashboard</h2>
          <p style="color:#94a3b8;font-size:13px">Real-time overview of all energy assets and carbon performance</p>
        </div>
        <div style="display:flex;gap:8px">
          <button class="btn btn-secondary"><i class="fas fa-download"></i> Export PDF</button>
          <button class="btn btn-primary"><i class="fas fa-sync-alt"></i> Refresh</button>
        </div>
      </div>

      <!-- KPI Row 1 -->
      <div class="grid-4" style="margin-bottom:20px">
        ${[
          {icon:'fa-bolt',color:'#00c853',label:'Total Energy Generated',value:'4,872 MWh',change:'+12.4%',up:true,sub:'Today'},
          {icon:'fa-battery-three-quarters',color:'#3b82f6',label:'Energy Stored (BESS)',value:'1,245 MWh',change:'+8.2%',up:true,sub:'Current'},
          {icon:'fa-industry',color:'#f59e0b',label:'Energy Consumed',value:'3,210 MWh',change:'-3.1%',up:false,sub:'Today'},
          {icon:'fa-seedling',color:'#10b981',label:'Carbon Credits',value:'18,420 tCO₂',change:'+22.7%',up:true,sub:'This Month'},
        ].map(m => `
        <div class="metric-card">
          <div style="display:flex;justify-content:space-between;align-items:flex-start">
            <div style="width:44px;height:44px;background:${m.color}20;border-radius:10px;display:flex;align-items:center;justify-content:center">
              <i class="fas ${m.icon}" style="color:${m.color};font-size:18px"></i>
            </div>
            <span class="badge badge-${m.up?'success':'warning'}">${m.sub}</span>
          </div>
          <div class="metric-value" style="color:${m.color}">${m.value}</div>
          <div class="metric-label">${m.label}</div>
          <div class="metric-change ${m.up?'up':'down'}" style="margin-top:6px">
            <i class="fas fa-arrow-${m.up?'up':'down'}"></i> ${m.change} vs last period
          </div>
        </div>`).join('')}
      </div>

      <!-- KPI Row 2 -->
      <div class="grid-4" style="margin-bottom:24px">
        ${[
          {icon:'fa-solar-panel',color:'#f59e0b',label:'Solar Plants Active',value:'127',sub:'of 132 total'},
          {icon:'fa-wind',color:'#60a5fa',label:'Wind Turbines',value:'348',sub:'of 360 total'},
          {icon:'fa-microchip',color:'#8b5cf6',label:'IoT Devices Online',value:'12,847',sub:'of 13,200'},
          {icon:'fa-rupee-sign',color:'#ec4899',label:'Revenue Today',value:'₹84.2L',sub:'+18.3% vs avg'},
        ].map(m => `
        <div class="metric-card">
          <div style="display:flex;align-items:center;gap:12px">
            <div style="width:40px;height:40px;background:${m.color}20;border-radius:10px;display:flex;align-items:center;justify-content:center;flex-shrink:0">
              <i class="fas ${m.icon}" style="color:${m.color};font-size:16px"></i>
            </div>
            <div>
              <div style="font-size:22px;font-weight:700;color:${m.color}">${m.value}</div>
              <div style="font-size:12px;color:#94a3b8">${m.label}</div>
              <div style="font-size:11px;color:#64748b">${m.sub}</div>
            </div>
          </div>
        </div>`).join('')}
      </div>

      <!-- Charts Row -->
      <div class="grid-2" style="margin-bottom:24px">
        <div class="card">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:16px">
            <h3 style="font-size:14px;font-weight:600">Energy Generation & Consumption (7 Days)</h3>
            <span class="badge badge-info">Live</span>
          </div>
          <div class="chart-wrapper-lg"><canvas id="chart-energy-main"></canvas></div>
        </div>
        <div class="card">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:16px">
            <h3 style="font-size:14px;font-weight:600">Energy Mix Distribution</h3>
            <span class="badge badge-success">Today</span>
          </div>
          <div class="chart-wrapper-lg"><canvas id="chart-energy-mix"></canvas></div>
        </div>
      </div>

      <!-- Battery + Assets Row -->
      <div style="display:grid;grid-template-columns:2fr 1fr;gap:20px;margin-bottom:24px">
        <div class="card">
          <h3 style="font-size:14px;font-weight:600;margin-bottom:16px">Battery Storage Status (Top 6 Sites)</h3>
          <table class="data-table">
            <thead><tr><th>Site Name</th><th>SOC</th><th>SOH</th><th>Capacity</th><th>Status</th><th>Temp</th></tr></thead>
            <tbody>
              ${[
                ['Nashik BESS-1','87%','94%','50 MWh','Online','32°C','success'],
                ['Pune Solar Hub','72%','88%','100 MWh','Online','29°C','success'],
                ['Mumbai Grid Store','45%','76%','200 MWh','Charging','34°C','info'],
                ['Nagpur BESS','91%','91%','75 MWh','Online','31°C','success'],
                ['Aurangabad Store','23%','82%','50 MWh','Low SOC','35°C','warning'],
                ['Solapur BESS','--','65%','25 MWh','Maintenance','--','danger'],
              ].map(r=>`<tr>
                <td style="font-weight:500">${r[0]}</td>
                <td><div style="display:flex;align-items:center;gap:8px"><div class="progress-bar" style="width:80px"><div class="progress-fill" style="width:${r[1]};background:${r[1]==='--'?'#374151':parseInt(r[1])>60?'#00c853':parseInt(r[1])>30?'#f59e0b':'#ef4444'}"></div></div><span>${r[1]}</span></div></td>
                <td>${r[2]}</td><td>${r[3]}</td>
                <td><span class="badge badge-${r[6]}">${r[4]}</span></td>
                <td style="color:${parseInt(r[5])>33?'#f59e0b':'#22c55e'}">${r[5]}</td>
              </tr>`).join('')}
            </tbody>
          </table>
        </div>
        <div class="card">
          <h3 style="font-size:14px;font-weight:600;margin-bottom:16px">Live Alerts</h3>
          ${[
            {type:'critical',icon:'fa-exclamation-triangle',title:'Thermal Runaway Risk',msg:'Solapur BESS Cell #47 – Temp 68°C',time:'2 min ago'},
            {type:'warning',icon:'fa-battery-quarter',title:'Low SOC Warning',msg:'Aurangabad Store – SOC < 25%',time:'8 min ago'},
            {type:'info',icon:'fa-cloud-sun',title:'Solar Forecast',msg:'60% cloud cover in Nashik – 12:00-15:00',time:'15 min ago'},
            {type:'success',icon:'fa-check-circle',title:'Carbon Credits Issued',msg:'1,240 tCO₂e verified – Verra Registry',time:'1 hr ago'},
            {type:'warning',icon:'fa-wind',title:'Wind Speed Alert',msg:'Satara Wind Farm – 18.2 m/s gusts',time:'2 hr ago'},
          ].map(a=>`
          <div class="alert-item ${a.type}">
            <div style="width:28px;height:28px;background:rgba(255,255,255,0.05);border-radius:6px;display:flex;align-items:center;justify-content:center;flex-shrink:0">
              <i class="fas ${a.icon}" style="font-size:12px"></i>
            </div>
            <div style="flex:1;min-width:0">
              <div style="font-size:12px;font-weight:600">${a.title}</div>
              <div style="font-size:11px;color:#94a3b8;margin-top:2px">${a.msg}</div>
              <div style="font-size:10px;color:#64748b;margin-top:4px">${a.time}</div>
            </div>
          </div>`).join('')}
        </div>
      </div>

      <!-- Bottom Row -->
      <div class="grid-3">
        <div class="card">
          <h3 style="font-size:14px;font-weight:600;margin-bottom:16px">Carbon Reduction (Monthly)</h3>
          <div class="chart-wrapper"><canvas id="chart-carbon-dash"></canvas></div>
        </div>
        <div class="card">
          <h3 style="font-size:14px;font-weight:600;margin-bottom:16px">Asset Health Index</h3>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px">
            ${[
              {label:'BESS Systems',val:87,color:'#00c853'},
              {label:'Solar Panels',val:91,color:'#f59e0b'},
              {label:'Wind Turbines',val:78,color:'#60a5fa'},
              {label:'Transformers',val:95,color:'#8b5cf6'},
              {label:'Inverters',val:83,color:'#ec4899'},
              {label:'Smart Meters',val:98,color:'#10b981'},
            ].map(a=>`
            <div>
              <div style="display:flex;justify-content:space-between;font-size:12px;margin-bottom:4px">
                <span style="color:#94a3b8">${a.label}</span>
                <span style="font-weight:600;color:${a.color}">${a.val}%</span>
              </div>
              <div class="progress-bar">
                <div class="progress-fill" style="width:${a.val}%;background:${a.color}"></div>
              </div>
            </div>`).join('')}
          </div>
        </div>
        <div class="card">
          <h3 style="font-size:14px;font-weight:600;margin-bottom:16px">Revenue Breakdown</h3>
          <div class="chart-wrapper"><canvas id="chart-revenue-dash"></canvas></div>
        </div>
      </div>
    </div>`;
  },

  // ===== BESS =====
  bess() {
    return `
    <div>
      <div class="module-header">
        <div style="display:flex;justify-content:space-between;align-items:flex-start">
          <div>
            <h2><i class="fas fa-battery-three-quarters" style="color:#3b82f6;margin-right:8px"></i>Battery Energy Storage System (BESS)</h2>
            <p>Complete battery asset management, monitoring, and predictive analytics</p>
          </div>
          <div style="display:flex;gap:8px">
            <button class="btn btn-secondary"><i class="fas fa-plus"></i> Add BESS Site</button>
            <button class="btn btn-primary"><i class="fas fa-download"></i> Health Report</button>
          </div>
        </div>
      </div>
      <div style="padding:24px">
        <!-- SOC Overview -->
        <div class="grid-4" style="margin-bottom:24px">
          ${[
            {label:'Total BESS Sites',val:'24',icon:'fa-building',color:'#3b82f6',sub:'Active: 22'},
            {label:'Total Capacity',val:'2,850 MWh',icon:'fa-database',color:'#00c853',sub:'Installed'},
            {label:'Available Energy',val:'1,890 MWh',icon:'fa-bolt',color:'#f59e0b',sub:'66.3% SOC avg'},
            {label:'Avg Battery SOH',val:'87.4%',icon:'fa-heartbeat',color:'#ec4899',sub:'3 Need Attention'},
          ].map(m=>`
          <div class="metric-card">
            <div style="display:flex;gap:12px;align-items:center">
              <div style="width:44px;height:44px;background:${m.color}20;border-radius:10px;display:flex;align-items:center;justify-content:center">
                <i class="fas ${m.icon}" style="color:${m.color};font-size:18px"></i>
              </div>
              <div>
                <div style="font-size:22px;font-weight:700;color:${m.color}">${m.val}</div>
                <div style="font-size:12px;color:#94a3b8">${m.label}</div>
                <div style="font-size:11px;color:#64748b">${m.sub}</div>
              </div>
            </div>
          </div>`).join('')}
        </div>

        <div class="grid-2" style="margin-bottom:24px">
          <div class="card">
            <h3 style="font-size:14px;font-weight:600;margin-bottom:16px">Charge/Discharge Cycle Analytics (30 Days)</h3>
            <div class="chart-wrapper-lg"><canvas id="chart-bess-cycles"></canvas></div>
          </div>
          <div class="card">
            <h3 style="font-size:14px;font-weight:600;margin-bottom:16px">Battery SOH Trend</h3>
            <div class="chart-wrapper-lg"><canvas id="chart-bess-soh"></canvas></div>
          </div>
        </div>

        <!-- Battery Racks -->
        <div class="card" style="margin-bottom:24px">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:16px">
            <h3 style="font-size:14px;font-weight:600">Battery Asset Registry</h3>
            <div style="display:flex;gap:8px">
              <button class="btn btn-secondary" style="font-size:12px"><i class="fas fa-filter"></i> Filter</button>
              <button class="btn btn-secondary" style="font-size:12px"><i class="fas fa-search"></i> Search</button>
            </div>
          </div>
          <table class="data-table">
            <thead><tr><th>BESS ID</th><th>Site</th><th>Chemistry</th><th>Capacity</th><th>SOC</th><th>SOH</th><th>Cycles</th><th>RUL</th><th>Temp</th><th>Status</th><th>Action</th></tr></thead>
            <tbody>
              ${[
                ['BESS-MH-001','Nashik','LFP','50 MWh','87%','94%','2,140','7.2 yrs','32°C','Online','success'],
                ['BESS-MH-002','Pune','NMC','100 MWh','72%','88%','3,420','5.1 yrs','29°C','Online','success'],
                ['BESS-MH-003','Mumbai','LFP','200 MWh','45%','76%','5,100','2.8 yrs','34°C','Charging','info'],
                ['BESS-MH-004','Nagpur','LFP','75 MWh','91%','91%','1,890','6.4 yrs','31°C','Online','success'],
                ['BESS-MH-005','Aurangabad','NCA','50 MWh','23%','82%','4,200','3.9 yrs','35°C','Low SOC','warning'],
                ['BESS-MH-006','Solapur','LFP','25 MWh','--','65%','6,800','1.2 yrs','--','Maintenance','danger'],
                ['BESS-MH-007','Kolhapur','LFP','100 MWh','68%','89%','2,890','5.8 yrs','30°C','Online','success'],
                ['BESS-MH-008','Amravati','LTO','40 MWh','55%','97%','12,400','9.1 yrs','28°C','Discharging','info'],
              ].map(r=>`<tr>
                <td style="font-family:monospace;color:#3b82f6">${r[0]}</td>
                <td>${r[1]}</td><td><span class="badge badge-info">${r[2]}</span></td>
                <td>${r[3]}</td>
                <td><div style="display:flex;align-items:center;gap:6px">
                  <div class="progress-bar" style="width:60px"><div class="progress-fill" style="width:${r[4]==='--'?'0':r[4]};background:${r[4]==='--'?'#374151':parseInt(r[4])>60?'#00c853':parseInt(r[4])>30?'#f59e0b':'#ef4444'}"></div></div>
                  <span>${r[4]}</span></div></td>
                <td>${r[5]}</td><td>${r[6]}</td>
                <td style="color:${parseFloat(r[7])>5?'#22c55e':parseFloat(r[7])>3?'#f59e0b':'#ef4444'}">${r[7]}</td>
                <td style="color:${parseInt(r[8])>33?'#f59e0b':'#22c55e'}">${r[8]}</td>
                <td><span class="badge badge-${r[10]}">${r[9]}</span></td>
                <td><button class="btn btn-secondary" style="font-size:11px;padding:4px 8px"><i class="fas fa-eye"></i></button></td>
              </tr>`).join('')}
            </tbody>
          </table>
        </div>

        <!-- AI Predictions -->
        <div class="grid-3">
          <div class="card">
            <h3 style="font-size:14px;font-weight:600;margin-bottom:16px"><i class="fas fa-brain" style="color:#8b5cf6;margin-right:6px"></i>AI Failure Predictions</h3>
            ${[
              {site:'Solapur BESS',risk:'Critical',prob:'89%',action:'Replace Cell #47 immediately',color:'#ef4444'},
              {site:'Mumbai Grid Store',risk:'High',prob:'71%',action:'Schedule thermal inspection',color:'#f59e0b'},
              {site:'Aurangabad BESS',risk:'Medium',prob:'45%',action:'Check electrolyte levels',color:'#f59e0b'},
              {site:'Pune Solar Hub',risk:'Low',prob:'12%',action:'Routine maintenance due',color:'#22c55e'},
            ].map(p=>`
            <div style="display:flex;justify-content:space-between;align-items:center;padding:10px;background:#0f172a;border-radius:8px;margin-bottom:8px">
              <div>
                <div style="font-size:12px;font-weight:600">${p.site}</div>
                <div style="font-size:11px;color:#94a3b8;margin-top:2px">${p.action}</div>
              </div>
              <div style="text-align:right">
                <div style="font-size:14px;font-weight:700;color:${p.color}">${p.prob}</div>
                <div style="font-size:10px;color:${p.color}">${p.risk}</div>
              </div>
            </div>`).join('')}
          </div>
          <div class="card">
            <h3 style="font-size:14px;font-weight:600;margin-bottom:16px">Temperature Monitoring</h3>
            <div class="chart-wrapper"><canvas id="chart-bess-temp"></canvas></div>
          </div>
          <div class="card">
            <h3 style="font-size:14px;font-weight:600;margin-bottom:16px">Voltage & Current</h3>
            <div class="chart-wrapper"><canvas id="chart-bess-voltage"></canvas></div>
          </div>
        </div>
      </div>
    </div>`;
  },

  // ===== SOLAR =====
  solar() {
    return `
    <div>
      <div class="module-header">
        <div style="display:flex;justify-content:space-between;align-items:flex-start">
          <div>
            <h2><i class="fas fa-solar-panel" style="color:#f59e0b;margin-right:8px"></i>Solar Plant Management</h2>
            <p>Monitor solar generation, inverter health, irradiance analysis and performance ratios</p>
          </div>
          <div style="display:flex;gap:8px">
            <button class="btn btn-secondary"><i class="fas fa-plus"></i> Register Plant</button>
            <button class="btn btn-primary"><i class="fas fa-chart-line"></i> Generation Report</button>
          </div>
        </div>
      </div>
      <div style="padding:24px">
        <div class="grid-4" style="margin-bottom:24px">
          ${[
            {label:'Total Solar Capacity',val:'1,847 MW',icon:'fa-solar-panel',color:'#f59e0b'},
            {label:"Today's Generation",val:'8,420 MWh',icon:'fa-bolt',color:'#00c853'},
            {label:'Avg Performance Ratio',val:'82.4%',icon:'fa-percentage',color:'#3b82f6'},
            {label:'Active Plants',val:'127 / 132',icon:'fa-building',color:'#8b5cf6'},
          ].map(m=>`
          <div class="metric-card">
            <div style="display:flex;gap:12px;align-items:center">
              <div style="width:44px;height:44px;background:${m.color}20;border-radius:10px;display:flex;align-items:center;justify-content:center">
                <i class="fas ${m.icon}" style="color:${m.color};font-size:18px"></i>
              </div>
              <div>
                <div style="font-size:22px;font-weight:700;color:${m.color}">${m.val}</div>
                <div style="font-size:12px;color:#94a3b8">${m.label}</div>
              </div>
            </div>
          </div>`).join('')}
        </div>

        <div class="grid-2" style="margin-bottom:24px">
          <div class="card">
            <h3 style="font-size:14px;font-weight:600;margin-bottom:16px">Solar Generation vs Irradiance (Today)</h3>
            <div class="chart-wrapper-lg"><canvas id="chart-solar-gen"></canvas></div>
          </div>
          <div class="card">
            <h3 style="font-size:14px;font-weight:600;margin-bottom:16px">Plant Performance Ratio</h3>
            <div class="chart-wrapper-lg"><canvas id="chart-solar-pr"></canvas></div>
          </div>
        </div>

        <div class="card" style="margin-bottom:24px">
          <h3 style="font-size:14px;font-weight:600;margin-bottom:16px">Solar Plant Registry</h3>
          <table class="data-table">
            <thead><tr><th>Plant ID</th><th>Name</th><th>Location</th><th>Capacity</th><th>Generation</th><th>PR</th><th>Inverters</th><th>CUF</th><th>Status</th></tr></thead>
            <tbody>
              ${[
                ['SOL-MH-001','Nashik Solar Park','Nashik, MH','200 MW','874 MWh','83.2%','20/20','22.4%','Online'],
                ['SOL-MH-002','Pune Rooftop Grid','Pune, MH','50 MW','198 MWh','79.1%','10/10','18.7%','Online'],
                ['SOL-MH-003','Vidarbha Solar Farm','Nagpur, MH','500 MW','2,140 MWh','85.4%','50/52','21.8%','Partial'],
                ['SOL-MH-004','Konkan Solar Hub','Ratnagiri, MH','100 MW','412 MWh','81.7%','20/20','20.9%','Online'],
                ['SOL-GJ-001','Gujarat Solar Array','Kutch, GJ','300 MW','1,380 MWh','88.2%','30/30','24.7%','Online'],
                ['SOL-RJ-001','Rajasthan Solar Mega','Jodhpur, RJ','400 MW','1,920 MWh','89.1%','40/40','25.6%','Online'],
              ].map(r=>`<tr>
                <td style="font-family:monospace;color:#f59e0b">${r[0]}</td>
                <td style="font-weight:500">${r[1]}</td>
                <td style="color:#94a3b8">${r[2]}</td>
                <td>${r[3]}</td><td style="color:#00c853">${r[4]}</td>
                <td>${r[5]}</td><td>${r[6]}</td><td>${r[7]}</td>
                <td><span class="badge badge-${r[8]==='Online'?'success':r[8]==='Partial'?'warning':'danger'}">${r[8]}</span></td>
              </tr>`).join('')}
            </tbody>
          </table>
        </div>

        <div class="grid-3">
          <div class="card">
            <h3 style="font-size:14px;font-weight:600;margin-bottom:16px">Loss Analysis</h3>
            <div class="chart-wrapper"><canvas id="chart-solar-loss"></canvas></div>
          </div>
          <div class="card">
            <h3 style="font-size:14px;font-weight:600;margin-bottom:16px">AI Generation Forecast (7 Days)</h3>
            <div class="chart-wrapper"><canvas id="chart-solar-forecast"></canvas></div>
          </div>
          <div class="card">
            <h3 style="font-size:14px;font-weight:600;margin-bottom:16px">Inverter Health Status</h3>
            ${[
              {name:'INV-001 to 010',status:'All Healthy',eff:'97.2%',color:'#22c55e'},
              {name:'INV-011 to 020',status:'2 Fault',eff:'94.1%',color:'#f59e0b'},
              {name:'INV-021 to 030',status:'All Healthy',eff:'96.8%',color:'#22c55e'},
              {name:'INV-031 to 040',status:'1 Offline',eff:'93.4%',color:'#ef4444'},
              {name:'INV-041 to 050',status:'All Healthy',eff:'97.5%',color:'#22c55e'},
            ].map(i=>`
            <div style="display:flex;justify-content:space-between;align-items:center;padding:10px;background:#0f172a;border-radius:8px;margin-bottom:8px">
              <div style="font-size:12px">${i.name}</div>
              <div style="text-align:right">
                <div style="font-size:12px;font-weight:600;color:${i.color}">${i.status}</div>
                <div style="font-size:11px;color:#94a3b8">Eff: ${i.eff}</div>
              </div>
            </div>`).join('')}
          </div>
        </div>
      </div>
    </div>`;
  },

  // ===== WIND =====
  wind() {
    return `
    <div>
      <div class="module-header">
        <div style="display:flex;justify-content:space-between;align-items:flex-start">
          <div>
            <h2><i class="fas fa-wind" style="color:#60a5fa;margin-right:8px"></i>Wind Energy Management</h2>
            <p>Turbine monitoring, RPM analytics, wind speed analysis and predictive maintenance</p>
          </div>
          <button class="btn btn-primary"><i class="fas fa-chart-bar"></i> Wind Report</button>
        </div>
      </div>
      <div style="padding:24px">
        <div class="grid-4" style="margin-bottom:24px">
          ${[
            {label:'Total Wind Capacity',val:'890 MW',icon:'fa-wind',color:'#60a5fa'},
            {label:'Active Turbines',val:'348/360',icon:'fa-fan',color:'#00c853'},
            {label:"Today's Wind Gen",val:'3,180 MWh',icon:'fa-bolt',color:'#f59e0b'},
            {label:'Avg Wind Speed',val:'8.4 m/s',icon:'fa-tachometer-alt',color:'#8b5cf6'},
          ].map(m=>`
          <div class="metric-card">
            <div style="display:flex;gap:12px;align-items:center">
              <div style="width:44px;height:44px;background:${m.color}20;border-radius:10px;display:flex;align-items:center;justify-content:center">
                <i class="fas ${m.icon}" style="color:${m.color};font-size:18px"></i>
              </div>
              <div>
                <div style="font-size:22px;font-weight:700;color:${m.color}">${m.val}</div>
                <div style="font-size:12px;color:#94a3b8">${m.label}</div>
              </div>
            </div>
          </div>`).join('')}
        </div>

        <div class="grid-2" style="margin-bottom:24px">
          <div class="card">
            <h3 style="font-size:14px;font-weight:600;margin-bottom:16px">Wind Speed vs Power Output (24h)</h3>
            <div class="chart-wrapper-lg"><canvas id="chart-wind-power"></canvas></div>
          </div>
          <div class="card">
            <h3 style="font-size:14px;font-weight:600;margin-bottom:16px">Turbine Efficiency Distribution</h3>
            <div class="chart-wrapper-lg"><canvas id="chart-wind-eff"></canvas></div>
          </div>
        </div>

        <div class="card">
          <h3 style="font-size:14px;font-weight:600;margin-bottom:16px">Wind Farm Status</h3>
          <table class="data-table">
            <thead><tr><th>Farm ID</th><th>Location</th><th>Turbines</th><th>Capacity</th><th>Avg RPM</th><th>Wind Speed</th><th>Generation</th><th>Efficiency</th><th>Status</th></tr></thead>
            <tbody>
              ${[
                ['WND-MH-001','Satara, MH','45','135 MW','18.4','9.2 m/s','480 MWh','87%','Online'],
                ['WND-MH-002','Dhule, MH','30','90 MW','16.8','8.1 m/s','312 MWh','83%','Online'],
                ['WND-GJ-001','Kutch, GJ','60','180 MW','19.2','10.4 m/s','720 MWh','92%','Online'],
                ['WND-RJ-001','Jaisalmer, RJ','80','240 MW','20.1','11.2 m/s','960 MWh','94%','Online'],
                ['WND-KA-001','Chitradurga, KA','45','135 MW','17.6','8.8 m/s','420 MWh','85%','Partial'],
                ['WND-TN-001','Tirunelveli, TN','40','110 MW','15.2','7.4 m/s','280 MWh','79%','Maintenance'],
              ].map(r=>`<tr>
                <td style="font-family:monospace;color:#60a5fa">${r[0]}</td>
                <td>${r[1]}</td><td>${r[2]}</td><td>${r[3]}</td>
                <td>${r[4]} RPM</td><td style="color:#60a5fa">${r[5]}</td>
                <td style="color:#00c853">${r[6]}</td><td>${r[7]}</td>
                <td><span class="badge badge-${r[8]==='Online'?'success':r[8]==='Partial'?'warning':'danger'}">${r[8]}</span></td>
              </tr>`).join('')}
            </tbody>
          </table>
        </div>
      </div>
    </div>`;
  },

  // ===== EMS =====
  ems() {
    return `
    <div>
      <div class="module-header">
        <h2><i class="fas fa-bolt" style="color:#f59e0b;margin-right:8px"></i>Energy Management System (EMS)</h2>
        <p>Peak load management, demand response, tariff optimization and energy scheduling</p>
      </div>
      <div style="padding:24px">
        <div class="grid-4" style="margin-bottom:24px">
          ${[
            {label:'Current Load',val:'847 MW',icon:'fa-plug',color:'#f59e0b',sub:'Peak: 1,240 MW'},
            {label:'Grid Import',val:'124 MW',icon:'fa-arrow-down',color:'#ef4444',sub:'↓ 18% from avg'},
            {label:'Grid Export',val:'380 MW',icon:'fa-arrow-up',color:'#00c853',sub:'↑ 24% revenue'},
            {label:'Demand Response',val:'Active',icon:'fa-chart-line',color:'#8b5cf6',sub:'Next: 14:00-17:00'},
          ].map(m=>`
          <div class="metric-card">
            <div style="display:flex;gap:12px;align-items:center">
              <div style="width:44px;height:44px;background:${m.color}20;border-radius:10px;display:flex;align-items:center;justify-content:center">
                <i class="fas ${m.icon}" style="color:${m.color};font-size:18px"></i>
              </div>
              <div>
                <div style="font-size:22px;font-weight:700;color:${m.color}">${m.val}</div>
                <div style="font-size:12px;color:#94a3b8">${m.label}</div>
                <div style="font-size:11px;color:#64748b">${m.sub}</div>
              </div>
            </div>
          </div>`).join('')}
        </div>
        <div class="grid-2" style="margin-bottom:24px">
          <div class="card">
            <h3 style="font-size:14px;font-weight:600;margin-bottom:16px">Energy Schedule – Today</h3>
            <div class="chart-wrapper-lg"><canvas id="chart-ems-schedule"></canvas></div>
          </div>
          <div class="card">
            <h3 style="font-size:14px;font-weight:600;margin-bottom:16px">Load Forecast vs Actual</h3>
            <div class="chart-wrapper-lg"><canvas id="chart-ems-load"></canvas></div>
          </div>
        </div>
        <div class="grid-2">
          <div class="card">
            <h3 style="font-size:14px;font-weight:600;margin-bottom:16px">Tariff Optimization</h3>
            <table class="data-table">
              <thead><tr><th>Time Slot</th><th>Tariff</th><th>Action</th><th>Savings</th></tr></thead>
              <tbody>
                ${[
                  ['00:00-06:00','₹2.1/kWh','Charge BESS','Optimal'],
                  ['06:00-09:00','₹3.8/kWh','Solar + BESS','High'],
                  ['09:00-12:00','₹3.2/kWh','Solar Export','Medium'],
                  ['12:00-15:00','₹2.9/kWh','BESS Discharge','Medium'],
                  ['15:00-18:00','₹5.4/kWh','Peak Shaving','Critical'],
                  ['18:00-22:00','₹4.8/kWh','BESS + Grid','High'],
                  ['22:00-24:00','₹2.4/kWh','Charge BESS','Optimal'],
                ].map(r=>`<tr><td>${r[0]}</td><td style="color:#f59e0b">${r[1]}</td><td style="color:#94a3b8">${r[2]}</td>
                <td><span class="badge badge-${r[3]==='Critical'?'danger':r[3]==='High'?'success':r[3]==='Optimal'?'primary':'info'}">${r[3]}</span></td></tr>`).join('')}
              </tbody>
            </table>
          </div>
          <div class="card">
            <h3 style="font-size:14px;font-weight:600;margin-bottom:16px">Demand Response Events</h3>
            ${[
              {event:'DR Event #DR-2024-0542',time:'14:00-17:00 Today',reduction:'45 MW',payment:'₹2.4L',status:'Scheduled'},
              {event:'DR Event #DR-2024-0541',time:'Yesterday 16:00-18:00',reduction:'38 MW',payment:'₹1.9L',status:'Completed'},
              {event:'DR Event #DR-2024-0540',time:'2 Days ago',reduction:'52 MW',payment:'₹2.8L',status:'Verified'},
            ].map(e=>`
            <div style="padding:14px;background:#0f172a;border-radius:8px;margin-bottom:10px">
              <div style="display:flex;justify-content:space-between;align-items:flex-start">
                <div>
                  <div style="font-size:12px;font-weight:600;color:#3b82f6">${e.event}</div>
                  <div style="font-size:11px;color:#94a3b8;margin-top:4px">${e.time}</div>
                  <div style="display:flex;gap:16px;margin-top:8px">
                    <span style="font-size:12px">Reduction: <strong style="color:#00c853">${e.reduction}</strong></span>
                    <span style="font-size:12px">Payment: <strong style="color:#f59e0b">${e.payment}</strong></span>
                  </div>
                </div>
                <span class="badge badge-${e.status==='Scheduled'?'info':e.status==='Completed'?'success':'primary'}">${e.status}</span>
              </div>
            </div>`).join('')}
          </div>
        </div>
      </div>
    </div>`;
  },

  // ===== VPP =====
  vpp() {
    return `
    <div>
      <div class="module-header">
        <h2><i class="fas fa-network-wired" style="color:#8b5cf6;margin-right:8px"></i>Virtual Power Plant (VPP)</h2>
        <p>Aggregate multiple distributed energy sites, dispatch scheduling and revenue optimization</p>
      </div>
      <div style="padding:24px">
        <div class="grid-4" style="margin-bottom:24px">
          ${[
            {label:'Aggregated Sites',val:'248',icon:'fa-sitemap',color:'#8b5cf6'},
            {label:'Total VPP Capacity',val:'3,420 MW',icon:'fa-bolt',color:'#00c853'},
            {label:'Active Dispatch',val:'1,840 MW',icon:'fa-play',color:'#f59e0b'},
            {label:'Grid Revenue Today',val:'₹1.24 Cr',icon:'fa-rupee-sign',color:'#ec4899'},
          ].map(m=>`
          <div class="metric-card">
            <div style="display:flex;gap:12px;align-items:center">
              <div style="width:44px;height:44px;background:${m.color}20;border-radius:10px;display:flex;align-items:center;justify-content:center">
                <i class="fas ${m.icon}" style="color:${m.color};font-size:18px"></i>
              </div>
              <div>
                <div style="font-size:22px;font-weight:700;color:${m.color}">${m.val}</div>
                <div style="font-size:12px;color:#94a3b8">${m.label}</div>
              </div>
            </div>
          </div>`).join('')}
        </div>
        <div class="card" style="margin-bottom:24px">
          <h3 style="font-size:14px;font-weight:600;margin-bottom:16px">VPP Dispatch Schedule – Today</h3>
          <table class="data-table">
            <thead><tr><th>Time</th><th>Solar</th><th>Wind</th><th>BESS</th><th>Grid</th><th>Total</th><th>Revenue</th><th>Status</th></tr></thead>
            <tbody>
              ${[
                ['06:00-08:00','180 MW','120 MW','50 MW','0','350 MW','₹12.4L','Dispatched'],
                ['08:00-10:00','420 MW','140 MW','100 MW','0','660 MW','₹23.1L','Dispatched'],
                ['10:00-12:00','680 MW','160 MW','0','-80 MW','760 MW','₹26.6L','Dispatched'],
                ['12:00-14:00','740 MW','180 MW','0','-120 MW','800 MW','₹28.0L','Active'],
                ['14:00-16:00','620 MW','170 MW','200 MW','-50 MW','940 MW','₹32.9L','Scheduled'],
                ['16:00-18:00','380 MW','160 MW','300 MW','0','840 MW','₹29.4L','Scheduled'],
                ['18:00-20:00','40 MW','150 MW','400 MW','100 MW','690 MW','₹24.2L','Scheduled'],
              ].map(r=>`<tr><td style="font-weight:500">${r[0]}</td>
                <td style="color:#f59e0b">${r[1]}</td>
                <td style="color:#60a5fa">${r[2]}</td>
                <td style="color:#3b82f6">${r[3]}</td>
                <td style="color:${r[4].startsWith('-')?'#00c853':'#ef4444'}">${r[4]}</td>
                <td style="font-weight:600">${r[5]}</td>
                <td style="color:#00c853">${r[6]}</td>
                <td><span class="badge badge-${r[7]==='Active'?'success':r[7]==='Dispatched'?'info':'primary'}">${r[7]}</span></td>
              </tr>`).join('')}
            </tbody>
          </table>
        </div>
      </div>
    </div>`;
  },

  // ===== CARBON =====
  carbon() {
    return `
    <div>
      <div class="module-header">
        <div style="display:flex;justify-content:space-between;align-items:flex-start">
          <div>
            <h2><i class="fas fa-seedling" style="color:#10b981;margin-right:8px"></i>Carbon Credit Management</h2>
            <p>Carbon reduction tracking, credit generation, marketplace and ESG compliance</p>
          </div>
          <div style="display:flex;gap:8px">
            <button class="btn btn-secondary"><i class="fas fa-certificate"></i> Issue Credits</button>
            <button class="btn btn-primary"><i class="fas fa-file-pdf"></i> ESG Report</button>
          </div>
        </div>
      </div>
      <div style="padding:24px">
        <div class="grid-4" style="margin-bottom:24px">
          ${[
            {label:'Total CO₂ Reduced',val:'1,84,200 tCO₂',icon:'fa-cloud',color:'#10b981'},
            {label:'Credits Generated',val:'18,420 VCUs',icon:'fa-certificate',color:'#00c853'},
            {label:'Credits Sold',val:'12,840 VCUs',icon:'fa-handshake',color:'#3b82f6'},
            {label:'Carbon Revenue',val:'₹8.42 Cr',icon:'fa-rupee-sign',color:'#f59e0b'},
          ].map(m=>`
          <div class="metric-card">
            <div style="display:flex;gap:12px;align-items:center">
              <div style="width:44px;height:44px;background:${m.color}20;border-radius:10px;display:flex;align-items:center;justify-content:center">
                <i class="fas ${m.icon}" style="color:${m.color};font-size:18px"></i>
              </div>
              <div>
                <div style="font-size:20px;font-weight:700;color:${m.color}">${m.val}</div>
                <div style="font-size:12px;color:#94a3b8">${m.label}</div>
              </div>
            </div>
          </div>`).join('')}
        </div>

        <div class="grid-2" style="margin-bottom:24px">
          <div class="card">
            <h3 style="font-size:14px;font-weight:600;margin-bottom:16px">Carbon Credit Generation Trend</h3>
            <div class="chart-wrapper-lg"><canvas id="chart-carbon-trend"></canvas></div>
          </div>
          <div class="card">
            <h3 style="font-size:14px;font-weight:600;margin-bottom:16px">Credit Registry Distribution</h3>
            <div style="display:flex;justify-content:center"><div style="width:280px;height:280px"><canvas id="chart-carbon-registry"></canvas></div></div>
          </div>
        </div>

        <!-- Marketplace -->
        <div class="card" style="margin-bottom:24px">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:16px">
            <h3 style="font-size:14px;font-weight:600"><i class="fas fa-store" style="color:#00c853;margin-right:6px"></i>Carbon Credit Marketplace</h3>
            <button class="btn btn-primary" style="font-size:12px"><i class="fas fa-plus"></i> List Credits</button>
          </div>
          <table class="data-table">
            <thead><tr><th>Credit ID</th><th>Project</th><th>Standard</th><th>Volume</th><th>Price</th><th>Vintage</th><th>Status</th><th>Action</th></tr></thead>
            <tbody>
              ${[
                ['VCU-2024-MH-001','Nashik Solar Farm','Verra','2,400 tCO₂','₹450/tCO₂','2024','Available'],
                ['VCU-2024-MH-002','Pune Wind Energy','Gold Standard','1,800 tCO₂','₹520/tCO₂','2024','Available'],
                ['GS-2024-GJ-001','Gujarat Solar Grid','Gold Standard','3,600 tCO₂','₹480/tCO₂','2024','Sold'],
                ['CDM-2024-RJ-001','Rajasthan Wind','UNFCCC CDM','2,100 tCO₂','₹380/tCO₂','2023','Available'],
                ['VCU-2024-KA-001','Karnataka BESS','Verra','900 tCO₂','₹420/tCO₂','2024','Under Review'],
                ['GS-2024-TN-001','Tamil Nadu Solar','Gold Standard','1,500 tCO₂','₹495/tCO₂','2024','Verified'],
              ].map(r=>`<tr>
                <td style="font-family:monospace;color:#10b981;font-size:11px">${r[0]}</td>
                <td style="font-weight:500">${r[1]}</td>
                <td><span class="badge badge-info">${r[2]}</span></td>
                <td>${r[3]}</td>
                <td style="color:#f59e0b;font-weight:600">${r[4]}</td>
                <td style="color:#94a3b8">${r[5]}</td>
                <td><span class="badge badge-${r[6]==='Available'?'success':r[6]==='Sold'?'primary':r[6]==='Verified'?'info':'warning'}">${r[6]}</span></td>
                <td><button class="btn btn-secondary" style="font-size:11px;padding:4px 8px">${r[6]==='Available'?'Buy':'View'}</button></td>
              </tr>`).join('')}
            </tbody>
          </table>
        </div>

        <!-- Standards -->
        <div class="grid-3">
          ${[
            {name:'Verra (VCS)',logo:'V',credits:'8,400',status:'Active',color:'#10b981',desc:'Voluntary Carbon Standard'},
            {name:'Gold Standard',logo:'GS',credits:'6,840',status:'Active',color:'#f59e0b',desc:'Premium Carbon Standard'},
            {name:'UNFCCC CDM',logo:'UN',credits:'3,180',status:'Active',color:'#3b82f6',desc:'Clean Development Mechanism'},
          ].map(s=>`
          <div class="card">
            <div style="display:flex;align-items:center;gap:12px;margin-bottom:16px">
              <div style="width:48px;height:48px;background:${s.color}20;border-radius:12px;display:flex;align-items:center;justify-content:center;font-size:14px;font-weight:700;color:${s.color}">${s.logo}</div>
              <div>
                <div style="font-weight:600">${s.name}</div>
                <div style="font-size:12px;color:#94a3b8">${s.desc}</div>
              </div>
            </div>
            <div style="display:flex;justify-content:space-between;align-items:center;padding:12px;background:#0f172a;border-radius:8px">
              <div>
                <div style="font-size:11px;color:#94a3b8">Credits Registered</div>
                <div style="font-size:20px;font-weight:700;color:${s.color}">${s.credits}</div>
              </div>
              <span class="badge badge-success">${s.status}</span>
            </div>
          </div>`).join('')}
        </div>
      </div>
    </div>`;
  },

  // ===== GIS =====
  gis() {
    return `
    <div>
      <div class="module-header">
        <div style="display:flex;justify-content:space-between;align-items:flex-start">
          <div>
            <h2><i class="fas fa-map-marked-alt" style="color:#3b82f6;margin-right:8px"></i>GIS Asset Map</h2>
            <p>Interactive geographic information system for all energy assets and environmental zones</p>
          </div>
          <div style="display:flex;gap:8px">
            <button class="btn btn-secondary" onclick="GISModule.toggleLayer('solar')"><i class="fas fa-solar-panel"></i> Solar</button>
            <button class="btn btn-secondary" onclick="GISModule.toggleLayer('wind')"><i class="fas fa-wind"></i> Wind</button>
            <button class="btn btn-secondary" onclick="GISModule.toggleLayer('bess')"><i class="fas fa-battery-three-quarters"></i> BESS</button>
            <button class="btn btn-primary"><i class="fas fa-download"></i> Export Map</button>
          </div>
        </div>
      </div>
      <div style="padding:24px">
        <div style="display:grid;grid-template-columns:3fr 1fr;gap:20px;margin-bottom:24px">
          <div class="card" style="padding:0;overflow:hidden">
            <div id="gis-map"></div>
          </div>
          <div>
            <div class="card" style="margin-bottom:16px">
              <h3 style="font-size:13px;font-weight:600;margin-bottom:12px">Map Layers</h3>
              ${[
                {id:'solar',icon:'fa-solar-panel',label:'Solar Plants (127)',color:'#f59e0b',checked:true},
                {id:'wind',icon:'fa-wind',label:'Wind Farms (42)',color:'#60a5fa',checked:true},
                {id:'bess',icon:'fa-battery-three-quarters',label:'BESS Sites (24)',color:'#3b82f6',checked:true},
                {id:'substation',icon:'fa-bolt',label:'Substations (184)',color:'#8b5cf6',checked:false},
                {id:'transmission',icon:'fa-minus',label:'Transmission Lines',color:'#ec4899',checked:false},
                {id:'forest',icon:'fa-tree',label:'Forest Areas',color:'#10b981',checked:false},
                {id:'environment',icon:'fa-exclamation',label:'Risk Zones',color:'#ef4444',checked:false},
              ].map(l=>`
              <label style="display:flex;align-items:center;gap:8px;padding:6px 0;cursor:pointer;font-size:12px;color:#94a3b8">
                <input type="checkbox" ${l.checked?'checked':''} onchange="GISModule.toggleLayer('${l.id}')"/>
                <i class="fas ${l.icon}" style="color:${l.color};width:14px"></i>
                ${l.label}
              </label>`).join('')}
            </div>
            <div class="card" style="margin-bottom:16px">
              <h3 style="font-size:13px;font-weight:600;margin-bottom:12px">Site Suitability</h3>
              ${[
                {state:'Maharashtra',score:'92/100',color:'#00c853'},
                {state:'Gujarat',score:'88/100',color:'#22c55e'},
                {state:'Rajasthan',score:'95/100',color:'#00c853'},
                {state:'Karnataka',score:'84/100',color:'#f59e0b'},
              ].map(s=>`
              <div style="display:flex;justify-content:space-between;align-items:center;padding:6px 0;border-bottom:1px solid #1f2937;font-size:12px">
                <span style="color:#94a3b8">${s.state}</span>
                <span style="font-weight:600;color:${s.color}">${s.score}</span>
              </div>`).join('')}
            </div>
            <div class="card">
              <h3 style="font-size:13px;font-weight:600;margin-bottom:12px">Asset Count</h3>
              ${[
                {type:'Solar Plants',count:'127',icon:'fa-solar-panel',color:'#f59e0b'},
                {type:'Wind Farms',count:'42',icon:'fa-wind',color:'#60a5fa'},
                {type:'BESS Sites',count:'24',icon:'fa-battery-three-quarters',color:'#3b82f6'},
                {type:'Substations',count:'184',icon:'fa-bolt',color:'#8b5cf6'},
              ].map(a=>`
              <div style="display:flex;align-items:center;justify-content:space-between;padding:6px 0">
                <div style="display:flex;align-items:center;gap:8px;font-size:12px;color:#94a3b8">
                  <i class="fas ${a.icon}" style="color:${a.color}"></i>${a.type}
                </div>
                <span style="font-weight:600;color:${a.color}">${a.count}</span>
              </div>`).join('')}
            </div>
          </div>
        </div>

        <div class="grid-3">
          ${[
            {title:'Environmental Risk Zones',items:[
              {zone:'Coastal Flood Zone A',risk:'High',area:'1,240 sq km'},
              {zone:'Seismic Zone IV',risk:'Medium',area:'3,840 sq km'},
              {zone:'Tiger Reserve Buffer',risk:'Restricted',area:'890 sq km'},
            ]},
            {title:'Satellite Imagery Alerts',items:[
              {zone:'Deforestation Detected',risk:'Alert',area:'Gadchiroli, MH'},
              {zone:'Construction Activity',risk:'Monitor',area:'Nashik Solar Zone'},
              {zone:'Land Use Change',risk:'Review',area:'Solapur District'},
            ]},
            {title:'GIS Analytics',items:[
              {zone:'Optimal Solar Sites',risk:'Available',area:'12 new sites'},
              {zone:'Wind Potential Zones',risk:'High',area:'8 corridors'},
              {zone:'Route Optimization',risk:'Done',area:'84 km saved'},
            ]},
          ].map(section=>`
          <div class="card">
            <h3 style="font-size:13px;font-weight:600;margin-bottom:12px">${section.title}</h3>
            ${section.items.map(item=>`
            <div style="padding:10px;background:#0f172a;border-radius:8px;margin-bottom:8px">
              <div style="display:flex;justify-content:space-between;align-items:flex-start">
                <div>
                  <div style="font-size:12px;font-weight:500">${item.zone}</div>
                  <div style="font-size:11px;color:#64748b;margin-top:2px">${item.area}</div>
                </div>
                <span class="badge badge-${item.risk==='High'||item.risk==='Alert'?'danger':item.risk==='Medium'||item.risk==='Monitor'?'warning':item.risk==='Restricted'?'danger':'success'}">${item.risk}</span>
              </div>
            </div>`).join('')}
          </div>`).join('')}
        </div>
      </div>
    </div>`;
  },

  // ===== ENVIRONMENTAL =====
  environmental() {
    return `
    <div>
      <div class="module-header">
        <h2><i class="fas fa-leaf" style="color:#10b981;margin-right:8px"></i>Environmental Monitoring</h2>
        <p>Air quality, water quality, noise monitoring and pollution analytics</p>
      </div>
      <div style="padding:24px">
        <div class="grid-4" style="margin-bottom:24px">
          ${[
            {label:'AQI Index (Avg)',val:'78 (Good)',icon:'fa-wind',color:'#10b981'},
            {label:'PM2.5 Level',val:'24.8 µg/m³',icon:'fa-smog',color:'#f59e0b'},
            {label:'SO₂ Level',val:'8.2 ppb',icon:'fa-cloud',color:'#00c853'},
            {label:'Noise Level',val:'48 dB',icon:'fa-volume-up',color:'#3b82f6'},
          ].map(m=>`
          <div class="metric-card">
            <div style="display:flex;gap:12px;align-items:center">
              <div style="width:44px;height:44px;background:${m.color}20;border-radius:10px;display:flex;align-items:center;justify-content:center">
                <i class="fas ${m.icon}" style="color:${m.color};font-size:18px"></i>
              </div>
              <div>
                <div style="font-size:18px;font-weight:700;color:${m.color}">${m.val}</div>
                <div style="font-size:12px;color:#94a3b8">${m.label}</div>
              </div>
            </div>
          </div>`).join('')}
        </div>
        <div class="grid-2" style="margin-bottom:24px">
          <div class="card">
            <h3 style="font-size:14px;font-weight:600;margin-bottom:16px">Air Quality Parameters (24h)</h3>
            <div class="chart-wrapper-lg"><canvas id="chart-env-air"></canvas></div>
          </div>
          <div class="card">
            <h3 style="font-size:14px;font-weight:600;margin-bottom:16px">Monitoring Stations Status</h3>
            <table class="data-table">
              <thead><tr><th>Station</th><th>AQI</th><th>PM2.5</th><th>SO₂</th><th>NO₂</th><th>Status</th></tr></thead>
              <tbody>
                ${[
                  ['Nashik-ENV-01','72','18.4','6.2','12.1','Good'],
                  ['Pune-ENV-01','84','26.2','9.4','18.4','Moderate'],
                  ['Mumbai-ENV-01','142','48.8','18.2','32.4','Unhealthy'],
                  ['Nagpur-ENV-01','68','14.2','4.8','8.2','Good'],
                  ['Solapur-ENV-01','95','32.4','11.2','22.8','Moderate'],
                ].map(r=>`<tr>
                  <td style="font-size:12px">${r[0]}</td>
                  <td style="color:${parseInt(r[1])<100?'#22c55e':parseInt(r[1])<150?'#f59e0b':'#ef4444'};font-weight:600">${r[1]}</td>
                  <td>${r[2]}</td><td>${r[3]}</td><td>${r[4]}</td>
                  <td><span class="badge badge-${r[5]==='Good'?'success':r[5]==='Moderate'?'warning':'danger'}">${r[5]}</span></td>
                </tr>`).join('')}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>`;
  },

  // ===== DRONE =====
  drone() {
    return `
    <div>
      <div class="module-header">
        <h2><i class="fas fa-drone" style="color:#8b5cf6;margin-right:8px"></i>Drone & Satellite Analytics</h2>
        <p>Satellite image processing, drone surveys, land change detection and forest monitoring</p>
      </div>
      <div style="padding:24px">
        <div class="grid-4" style="margin-bottom:24px">
          ${[
            {label:'Drone Surveys',val:'284',icon:'fa-drone',color:'#8b5cf6',sub:'This Month'},
            {label:'Satellite Images',val:'1,240',icon:'fa-satellite',color:'#3b82f6',sub:'Processed'},
            {label:'Violations Detected',val:'12',icon:'fa-exclamation',color:'#ef4444',sub:'Action Required'},
            {label:'Area Surveyed',val:'48,400 ha',icon:'fa-map',color:'#10b981',sub:'This Quarter'},
          ].map(m=>`
          <div class="metric-card">
            <div style="display:flex;gap:12px;align-items:center">
              <div style="width:44px;height:44px;background:${m.color}20;border-radius:10px;display:flex;align-items:center;justify-content:center">
                <i class="fas ${m.icon}" style="color:${m.color};font-size:18px"></i>
              </div>
              <div>
                <div style="font-size:22px;font-weight:700;color:${m.color}">${m.val}</div>
                <div style="font-size:12px;color:#94a3b8">${m.label}</div>
                <div style="font-size:11px;color:#64748b">${m.sub}</div>
              </div>
            </div>
          </div>`).join('')}
        </div>
        <div class="grid-2" style="margin-bottom:24px">
          <div class="card">
            <h3 style="font-size:14px;font-weight:600;margin-bottom:16px">AI Change Detection Alerts</h3>
            ${[
              {type:'danger',title:'Deforestation Detected',loc:'Gadchiroli District – 84 ha',date:'2024-01-15',conf:'94%',action:'Filed with Forest Dept.'},
              {type:'warning',title:'Construction in Buffer Zone',loc:'Nashik Solar Zone – 2.4 ha',date:'2024-01-14',conf:'88%',action:'Under Review'},
              {type:'danger',title:'Forest Encroachment',loc:'Melghat Tiger Reserve',date:'2024-01-12',conf:'91%',action:'Legal Notice Issued'},
              {type:'info',title:'Land Use Change',loc:'Vidarbha – Agricultural',date:'2024-01-10',conf:'76%',action:'Monitoring'},
            ].map(a=>`
            <div class="alert-item ${a.type}" style="margin-bottom:10px">
              <div>
                <div style="font-size:12px;font-weight:600">${a.title}</div>
                <div style="font-size:11px;color:#94a3b8;margin-top:2px">${a.loc}</div>
                <div style="display:flex;gap:12px;margin-top:6px">
                  <span style="font-size:11px;color:#64748b">${a.date}</span>
                  <span style="font-size:11px;color:#8b5cf6">Confidence: ${a.conf}</span>
                  <span style="font-size:11px;color:#10b981">${a.action}</span>
                </div>
              </div>
            </div>`).join('')}
          </div>
          <div class="card">
            <h3 style="font-size:14px;font-weight:600;margin-bottom:16px">Drone Survey Schedule</h3>
            <table class="data-table">
              <thead><tr><th>Survey ID</th><th>Location</th><th>Type</th><th>Date</th><th>Status</th></tr></thead>
              <tbody>
                ${[
                  ['DRN-2024-001','Nashik Solar Farm','Panel Inspection','Jan 20','Completed'],
                  ['DRN-2024-002','Satara Wind Farm','Turbine Survey','Jan 21','In Progress'],
                  ['DRN-2024-003','Pune BESS Site','Thermal Scan','Jan 22','Scheduled'],
                  ['DRN-2024-004','Nagpur Solar Grid','Full Survey','Jan 23','Scheduled'],
                  ['DRN-2024-005','Forest Buffer Zone','Change Detection','Jan 24','Pending'],
                ].map(r=>`<tr>
                  <td style="font-family:monospace;color:#8b5cf6;font-size:11px">${r[0]}</td>
                  <td>${r[1]}</td><td style="color:#94a3b8">${r[2]}</td><td>${r[3]}</td>
                  <td><span class="badge badge-${r[4]==='Completed'?'success':r[4]==='In Progress'?'info':r[4]==='Scheduled'?'primary':'warning'}">${r[4]}</span></td>
                </tr>`).join('')}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>`;
  },

  // ===== IOT =====
  iot() {
    return `
    <div>
      <div class="module-header">
        <h2><i class="fas fa-microchip" style="color:#8b5cf6;margin-right:8px"></i>IoT Device Management</h2>
        <p>Device registration, health monitoring, firmware updates and sensor data collection</p>
      </div>
      <div style="padding:24px">
        <div class="grid-4" style="margin-bottom:24px">
          ${[
            {label:'Total Devices',val:'13,200',icon:'fa-microchip',color:'#8b5cf6'},
            {label:'Online Devices',val:'12,847',icon:'fa-wifi',color:'#00c853'},
            {label:'Data Points/sec',val:'48,200',icon:'fa-database',color:'#3b82f6'},
            {label:'MQTT Messages/hr',val:'2.4M',icon:'fa-broadcast-tower',color:'#f59e0b'},
          ].map(m=>`
          <div class="metric-card">
            <div style="display:flex;gap:12px;align-items:center">
              <div style="width:44px;height:44px;background:${m.color}20;border-radius:10px;display:flex;align-items:center;justify-content:center">
                <i class="fas ${m.icon}" style="color:${m.color};font-size:18px"></i>
              </div>
              <div>
                <div style="font-size:22px;font-weight:700;color:${m.color}">${m.val}</div>
                <div style="font-size:12px;color:#94a3b8">${m.label}</div>
              </div>
            </div>
          </div>`).join('')}
        </div>
        <div class="grid-2" style="margin-bottom:24px">
          <div class="card">
            <h3 style="font-size:14px;font-weight:600;margin-bottom:16px">Device Categories</h3>
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px">
              ${[
                {type:'BMS Controllers',count:'2,400',online:'2,386',color:'#3b82f6'},
                {type:'Power Conv. Systems',count:'1,800',online:'1,787',color:'#8b5cf6'},
                {type:'Smart Meters',count:'4,200',online:'4,180',color:'#10b981'},
                {type:'Weather Stations',count:'840',online:'824',color:'#f59e0b'},
                {type:'Temp Sensors',count:'3,200',online:'3,182',color:'#ec4899'},
                {type:'Pollution Sensors',count:'760',online:'488',color:'#ef4444'},
              ].map(d=>`
              <div style="padding:12px;background:#0f172a;border-radius:8px">
                <div style="font-size:11px;color:#94a3b8;margin-bottom:4px">${d.type}</div>
                <div style="font-size:18px;font-weight:700;color:${d.color}">${d.count}</div>
                <div style="font-size:11px;color:#22c55e">Online: ${d.online}</div>
                <div class="progress-bar" style="margin-top:6px">
                  <div class="progress-fill" style="width:${Math.round(parseInt(d.online)/parseInt(d.count)*100)}%;background:${d.color}"></div>
                </div>
              </div>`).join('')}
            </div>
          </div>
          <div class="card">
            <h3 style="font-size:14px;font-weight:600;margin-bottom:16px">Firmware Update Status</h3>
            ${[
              {device:'BMS v3.2.1','total':2400,updated:2380,pending:20},
              {device:'PCS v2.8.4','total':1800,updated:1750,pending:50},
              {device:'Smart Meter v1.9.2','total':4200,updated:4100,pending:100},
              {device:'Weather Sta. v4.1.0','total':840,updated:780,pending:60},
            ].map(f=>`
            <div style="margin-bottom:12px">
              <div style="display:flex;justify-content:space-between;font-size:12px;margin-bottom:6px">
                <span>${f.device}</span>
                <span style="color:#94a3b8">${f.updated}/${f.total} updated · <span style="color:#f59e0b">${f.pending} pending</span></span>
              </div>
              <div class="progress-bar">
                <div class="progress-fill" style="width:${Math.round(f.updated/f.total*100)}%;background:#00c853"></div>
              </div>
            </div>`).join('')}
            <button class="btn btn-primary" style="width:100%;justify-content:center;margin-top:8px"><i class="fas fa-cloud-download-alt"></i> Push Firmware Update</button>
          </div>
        </div>
        <div class="card">
          <h3 style="font-size:14px;font-weight:600;margin-bottom:16px">Device Registry – Recent</h3>
          <table class="data-table">
            <thead><tr><th>Device ID</th><th>Type</th><th>Site</th><th>Protocol</th><th>Last Seen</th><th>Battery</th><th>Firmware</th><th>Status</th></tr></thead>
            <tbody>
              ${[
                ['DEV-BMS-001240','BMS Controller','Nashik BESS','MQTT','2 sec ago','--','v3.2.1','Online'],
                ['DEV-MTR-004821','Smart Meter','Pune Grid','Modbus','5 sec ago','--','v1.9.2','Online'],
                ['DEV-WTH-000842','Weather Station','Satara Wind','HTTP','1 min ago','87%','v4.1.0','Online'],
                ['DEV-TMP-012480','Temp Sensor','Mumbai BESS','Zigbee','3 sec ago','62%','v2.4.1','Online'],
                ['DEV-PLT-000124','Pollution Sensor','Nagpur Env','LTE','45 min ago','24%','v1.8.4','Warning'],
                ['DEV-PCS-001842','PCS Unit','Solapur BESS','CAN Bus','Offline','--','v2.8.4','Offline'],
              ].map(r=>`<tr>
                <td style="font-family:monospace;font-size:11px;color:#8b5cf6">${r[0]}</td>
                <td><span class="badge badge-info">${r[1]}</span></td>
                <td>${r[2]}</td><td style="color:#94a3b8">${r[3]}</td>
                <td style="color:#94a3b8;font-size:11px">${r[4]}</td>
                <td>${r[5]}</td><td style="font-size:11px">${r[6]}</td>
                <td><span class="pulse-dot ${r[7]==='Online'?'green':r[7]==='Warning'?'yellow':'red'}" style="margin-right:4px"></span>
                <span style="font-size:12px">${r[7]}</span></td>
              </tr>`).join('')}
            </tbody>
          </table>
        </div>
      </div>
    </div>`;
  },

  // ===== ASSETS =====
  assets() {
    return `
    <div>
      <div class="module-header">
        <h2><i class="fas fa-boxes" style="color:#f59e0b;margin-right:8px"></i>Smart Asset Management</h2>
        <p>Asset registry, QR/RFID tracking, warranty management, AMC and lifecycle management</p>
      </div>
      <div style="padding:24px">
        <div class="grid-4" style="margin-bottom:24px">
          ${[
            {label:'Total Assets',val:'48,420',icon:'fa-boxes',color:'#f59e0b'},
            {label:'Under Warranty',val:'32,840',icon:'fa-shield-alt',color:'#00c853'},
            {label:'AMC Active',val:'8,420',icon:'fa-file-contract',color:'#3b82f6'},
            {label:'Overdue Maintenance',val:'142',icon:'fa-exclamation-triangle',color:'#ef4444'},
          ].map(m=>`
          <div class="metric-card">
            <div style="display:flex;gap:12px;align-items:center">
              <div style="width:44px;height:44px;background:${m.color}20;border-radius:10px;display:flex;align-items:center;justify-content:center">
                <i class="fas ${m.icon}" style="color:${m.color};font-size:18px"></i>
              </div>
              <div>
                <div style="font-size:22px;font-weight:700;color:${m.color}">${m.val}</div>
                <div style="font-size:12px;color:#94a3b8">${m.label}</div>
              </div>
            </div>
          </div>`).join('')}
        </div>
        <div class="card">
          <h3 style="font-size:14px;font-weight:600;margin-bottom:16px">Asset Registry</h3>
          <table class="data-table">
            <thead><tr><th>Asset ID</th><th>Type</th><th>Make/Model</th><th>Location</th><th>Install Date</th><th>Warranty</th><th>AMC</th><th>Condition</th></tr></thead>
            <tbody>
              ${[
                ['AST-INV-004821','Inverter','SMA Sunny Tripower','Nashik Solar','Jan 2022','Valid till 2027','Active','Good'],
                ['AST-TRF-001240','Transformer','Kirloskar 11kV','Pune Grid','Mar 2021','Valid till 2026','Active','Excellent'],
                ['AST-BMS-008420','BMS Controller','Delta BMS 500','Mumbai BESS','Jun 2023','Valid till 2028','Active','Good'],
                ['AST-PNL-124800','Solar Panel','LONGi 540W','Nagpur Farm','Feb 2022','Valid till 2034','No AMC','Good'],
                ['AST-WTB-002480','Wind Turbine','Vestas V136','Satara Farm','Aug 2019','Expired','Active','Fair'],
                ['AST-MTR-018420','Smart Meter','L&T 3-Phase','Kolhapur Grid','Nov 2023','Valid till 2028','Active','Excellent'],
              ].map(r=>`<tr>
                <td style="font-family:monospace;color:#f59e0b;font-size:11px">${r[0]}</td>
                <td><span class="badge badge-info">${r[1]}</span></td>
                <td style="font-size:12px">${r[2]}</td>
                <td style="color:#94a3b8">${r[3]}</td>
                <td style="color:#94a3b8">${r[4]}</td>
                <td style="color:${r[5]==='Expired'?'#ef4444':'#22c55e'};font-size:12px">${r[5]}</td>
                <td><span class="badge badge-${r[6]==='Active'?'success':'warning'}">${r[6]}</span></td>
                <td><span class="badge badge-${r[7]==='Excellent'?'success':r[7]==='Good'?'info':'warning'}">${r[7]}</span></td>
              </tr>`).join('')}
            </tbody>
          </table>
        </div>
      </div>
    </div>`;
  },

  // ===== MAINTENANCE =====
  maintenance() {
    return `
    <div>
      <div class="module-header">
        <h2><i class="fas fa-tools" style="color:#f59e0b;margin-right:8px"></i>Maintenance Management</h2>
        <p>Preventive and corrective maintenance scheduling, work orders and team management</p>
      </div>
      <div style="padding:24px">
        <div class="grid-4" style="margin-bottom:24px">
          ${[
            {label:'Open Work Orders',val:'48',icon:'fa-clipboard-list',color:'#f59e0b'},
            {label:'In Progress',val:'12',icon:'fa-tools',color:'#3b82f6'},
            {label:'Completed Today',val:'8',icon:'fa-check-circle',color:'#00c853'},
            {label:'Overdue',val:'7',icon:'fa-exclamation',color:'#ef4444'},
          ].map(m=>`
          <div class="metric-card">
            <div style="display:flex;gap:12px;align-items:center">
              <div style="width:44px;height:44px;background:${m.color}20;border-radius:10px;display:flex;align-items:center;justify-content:center">
                <i class="fas ${m.icon}" style="color:${m.color};font-size:18px"></i>
              </div>
              <div>
                <div style="font-size:28px;font-weight:700;color:${m.color}">${m.val}</div>
                <div style="font-size:12px;color:#94a3b8">${m.label}</div>
              </div>
            </div>
          </div>`).join('')}
        </div>
        <div class="card">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:16px">
            <h3 style="font-size:14px;font-weight:600">Work Orders</h3>
            <button class="btn btn-primary" style="font-size:12px"><i class="fas fa-plus"></i> New Work Order</button>
          </div>
          <table class="data-table">
            <thead><tr><th>WO ID</th><th>Asset</th><th>Type</th><th>Priority</th><th>Assigned To</th><th>Due Date</th><th>Status</th></tr></thead>
            <tbody>
              ${[
                ['WO-2024-0842','Solapur BESS Cell #47','Corrective','Critical','Team Alpha','Today','In Progress'],
                ['WO-2024-0841','Mumbai Grid Inverter','Preventive','High','Team Beta','Jan 22','Open'],
                ['WO-2024-0840','Nashik Solar String #12','Corrective','Medium','Team Gamma','Jan 23','Open'],
                ['WO-2024-0839','Satara Turbine #8','Preventive','Low','Team Delta','Jan 25','Open'],
                ['WO-2024-0838','Pune Smart Meter','Inspection','Low','Team Alpha','Jan 26','Scheduled'],
                ['WO-2024-0837','Nagpur Transformer','Corrective','High','Team Beta','Jan 20','Overdue'],
              ].map(r=>`<tr>
                <td style="font-family:monospace;color:#f59e0b;font-size:11px">${r[0]}</td>
                <td style="font-weight:500">${r[1]}</td>
                <td><span class="badge badge-info">${r[2]}</span></td>
                <td><span class="badge badge-${r[3]==='Critical'?'danger':r[3]==='High'?'warning':r[3]==='Medium'?'info':'primary'}">${r[3]}</span></td>
                <td style="color:#94a3b8">${r[4]}</td>
                <td style="color:${r[5]==='Today'?'#ef4444':'#94a3b8'}">${r[5]}</td>
                <td><span class="badge badge-${r[6]==='In Progress'?'info':r[6]==='Overdue'?'danger':r[6]==='Scheduled'?'primary':'warning'}">${r[6]}</span></td>
              </tr>`).join('')}
            </tbody>
          </table>
        </div>
      </div>
    </div>`;
  },

  // ===== AI ANALYTICS =====
  aiAnalytics() {
    return `
    <div>
      <div class="module-header">
        <h2><i class="fas fa-brain" style="color:#8b5cf6;margin-right:8px"></i>AI Analytics Engine</h2>
        <p>Predictive maintenance, energy forecasting, anomaly detection and AI-driven recommendations</p>
      </div>
      <div style="padding:24px">
        <div class="grid-4" style="margin-bottom:24px">
          ${[
            {label:'Models Active',val:'12',icon:'fa-robot',color:'#8b5cf6'},
            {label:'Predictions Today',val:'48,200',icon:'fa-chart-line',color:'#3b82f6'},
            {label:'Avg Accuracy',val:'94.2%',icon:'fa-bullseye',color:'#00c853'},
            {label:'Alerts Generated',val:'28',icon:'fa-bell',color:'#f59e0b'},
          ].map(m=>`
          <div class="metric-card">
            <div style="display:flex;gap:12px;align-items:center">
              <div style="width:44px;height:44px;background:${m.color}20;border-radius:10px;display:flex;align-items:center;justify-content:center">
                <i class="fas ${m.icon}" style="color:${m.color};font-size:18px"></i>
              </div>
              <div>
                <div style="font-size:22px;font-weight:700;color:${m.color}">${m.val}</div>
                <div style="font-size:12px;color:#94a3b8">${m.label}</div>
              </div>
            </div>
          </div>`).join('')}
        </div>
        <div class="grid-2" style="margin-bottom:24px">
          <div class="card">
            <h3 style="font-size:14px;font-weight:600;margin-bottom:16px">AI Energy Forecast (Next 7 Days)</h3>
            <div class="chart-wrapper-lg"><canvas id="chart-ai-forecast"></canvas></div>
          </div>
          <div class="card">
            <h3 style="font-size:14px;font-weight:600;margin-bottom:16px">Model Performance</h3>
            <div class="chart-wrapper-lg"><canvas id="chart-ai-models"></canvas></div>
          </div>
        </div>
        <div class="grid-3" style="margin-bottom:24px">
          <div class="card" style="grid-column:span 2">
            <h3 style="font-size:14px;font-weight:600;margin-bottom:16px">AI Active Models</h3>
            <table class="data-table">
              <thead><tr><th>Model</th><th>Type</th><th>Accuracy</th><th>Last Run</th><th>Next Run</th><th>Status</th></tr></thead>
              <tbody>
                ${[
                  ['BESS Failure Prediction','LSTM','94.8%','5 min ago','10 min','Active'],
                  ['Solar Generation Forecast','Random Forest','92.1%','1 hr ago','1 hr','Active'],
                  ['Wind Power Forecast','XGBoost','89.4%','2 hr ago','2 hr','Active'],
                  ['Peak Load Prediction','Neural Net','95.2%','30 min ago','30 min','Active'],
                  ['Carbon Forecast','Linear Reg.','87.8%','6 hr ago','6 hr','Active'],
                  ['Anomaly Detection','Isolation Forest','96.4%','Real-time','--','Active'],
                ].map(r=>`<tr>
                  <td style="font-weight:500">${r[0]}</td>
                  <td><span class="badge badge-info">${r[1]}</span></td>
                  <td style="color:#00c853;font-weight:600">${r[2]}</td>
                  <td style="color:#94a3b8">${r[3]}</td>
                  <td style="color:#94a3b8">${r[4]}</td>
                  <td><span class="pulse-dot green" style="margin-right:4px"></span>${r[5]}</td>
                </tr>`).join('')}
              </tbody>
            </table>
          </div>
          <div class="card">
            <h3 style="font-size:14px;font-weight:600;margin-bottom:16px">AI Recommendations</h3>
            ${[
              {priority:'high',icon:'fa-exclamation-circle',msg:'Schedule Solapur BESS cell replacement within 72 hours',color:'#ef4444'},
              {priority:'high',icon:'fa-battery-quarter',msg:'Pre-charge Mumbai BESS before evening peak (14:00)',color:'#f59e0b'},
              {priority:'medium',icon:'fa-solar-panel',msg:'Clean Nashik solar panels – 8.4% efficiency drop detected',color:'#f59e0b'},
              {priority:'low',icon:'fa-chart-line',msg:'Carbon credits forecast: +1,240 tCO₂ next month',color:'#00c853'},
              {priority:'low',icon:'fa-rupee-sign',msg:'Increase VPP dispatch 15:00-18:00 for optimal revenue',color:'#00c853'},
            ].map(r=>`
            <div style="display:flex;gap:10px;padding:10px;background:#0f172a;border-radius:8px;margin-bottom:8px">
              <i class="fas ${r.icon}" style="color:${r.color};margin-top:2px;flex-shrink:0"></i>
              <div style="font-size:12px;color:#94a3b8">${r.msg}</div>
            </div>`).join('')}
          </div>
        </div>
      </div>
    </div>`;
  },

  // ===== COMPLIANCE =====
  compliance() {
    return `
    <div>
      <div class="module-header">
        <h2><i class="fas fa-shield-alt" style="color:#3b82f6;margin-right:8px"></i>Compliance Management</h2>
        <p>CPCB, MPCB, ESG compliance tracking, audit management and regulatory reporting</p>
      </div>
      <div style="padding:24px">
        <div class="grid-4" style="margin-bottom:24px">
          ${[
            {label:'Compliance Score',val:'92/100',icon:'fa-shield-alt',color:'#00c853'},
            {label:'Open Violations',val:'3',icon:'fa-times-circle',color:'#ef4444'},
            {label:'Pending Audits',val:'8',icon:'fa-clipboard-check',color:'#f59e0b'},
            {label:'Reports Due',val:'5',icon:'fa-file-alt',color:'#3b82f6'},
          ].map(m=>`
          <div class="metric-card">
            <div style="display:flex;gap:12px;align-items:center">
              <div style="width:44px;height:44px;background:${m.color}20;border-radius:10px;display:flex;align-items:center;justify-content:center">
                <i class="fas ${m.icon}" style="color:${m.color};font-size:18px"></i>
              </div>
              <div>
                <div style="font-size:22px;font-weight:700;color:${m.color}">${m.val}</div>
                <div style="font-size:12px;color:#94a3b8">${m.label}</div>
              </div>
            </div>
          </div>`).join('')}
        </div>
        <div class="grid-2" style="margin-bottom:24px">
          <div class="card">
            <h3 style="font-size:14px;font-weight:600;margin-bottom:16px">Compliance Status by Category</h3>
            ${[
              {cat:'CPCB – Air Emissions',score:95,color:'#00c853'},
              {cat:'MPCB – Water Discharge',score:98,color:'#00c853'},
              {cat:'MPCB – Solid Waste',score:88,color:'#f59e0b'},
              {cat:'ESG Reporting (GRI)',score:91,color:'#00c853'},
              {cat:'Carbon MRV (Verra)',score:94,color:'#00c853'},
              {cat:'Grid Code Compliance',score:89,color:'#f59e0b'},
              {cat:'Cybersecurity (ISO 27001)',score:87,color:'#f59e0b'},
            ].map(c=>`
            <div style="margin-bottom:12px">
              <div style="display:flex;justify-content:space-between;font-size:12px;margin-bottom:4px">
                <span>${c.cat}</span>
                <span style="font-weight:600;color:${c.color}">${c.score}%</span>
              </div>
              <div class="progress-bar">
                <div class="progress-fill" style="width:${c.score}%;background:${c.color}"></div>
              </div>
            </div>`).join('')}
          </div>
          <div class="card">
            <h3 style="font-size:14px;font-weight:600;margin-bottom:16px">Upcoming Audit Schedule</h3>
            <table class="data-table">
              <thead><tr><th>Audit</th><th>Authority</th><th>Date</th><th>Status</th></tr></thead>
              <tbody>
                ${[
                  ['CPCB Annual Inspection','CPCB HQ','Feb 15, 2024','Scheduled'],
                  ['MPCB Effluent Check','MPCB Region','Feb 20, 2024','Scheduled'],
                  ['ESG External Audit','EY India','Mar 10, 2024','Planned'],
                  ['Carbon Credit MRV','Verra Verifier','Mar 25, 2024','Planned'],
                  ['ISO 27001 Audit','BSI Group','Apr 05, 2024','Planned'],
                ].map(r=>`<tr>
                  <td style="font-weight:500;font-size:12px">${r[0]}</td>
                  <td style="color:#94a3b8;font-size:12px">${r[1]}</td>
                  <td style="font-size:12px">${r[2]}</td>
                  <td><span class="badge badge-${r[3]==='Scheduled'?'warning':'info'}">${r[3]}</span></td>
                </tr>`).join('')}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>`;
  },

  // ===== FINANCIAL =====
  financial() {
    return `
    <div>
      <div class="module-header">
        <h2><i class="fas fa-rupee-sign" style="color:#f59e0b;margin-right:8px"></i>Financial Analytics</h2>
        <p>Revenue tracking, cost analysis, ROI calculator, carbon credit and energy trading revenue</p>
      </div>
      <div style="padding:24px">
        <div class="grid-4" style="margin-bottom:24px">
          ${[
            {label:'Total Revenue (MTD)',val:'₹24.8 Cr',icon:'fa-rupee-sign',color:'#00c853',change:'+18.4%'},
            {label:'Energy Trading',val:'₹16.2 Cr',icon:'fa-bolt',color:'#f59e0b',change:'+12.1%'},
            {label:'Carbon Credits',val:'₹5.84 Cr',icon:'fa-seedling',color:'#10b981',change:'+34.2%'},
            {label:'Grid Services',val:'₹2.74 Cr',icon:'fa-network-wired',color:'#3b82f6',change:'+8.7%'},
          ].map(m=>`
          <div class="metric-card">
            <div style="width:44px;height:44px;background:${m.color}20;border-radius:10px;display:flex;align-items:center;justify-content:center;margin-bottom:10px">
              <i class="fas ${m.icon}" style="color:${m.color};font-size:18px"></i>
            </div>
            <div style="font-size:22px;font-weight:700;color:${m.color}">${m.val}</div>
            <div style="font-size:12px;color:#94a3b8;margin-top:2px">${m.label}</div>
            <div class="metric-change up" style="margin-top:6px"><i class="fas fa-arrow-up"></i>${m.change}</div>
          </div>`).join('')}
        </div>
        <div class="grid-2" style="margin-bottom:24px">
          <div class="card">
            <h3 style="font-size:14px;font-weight:600;margin-bottom:16px">Monthly Revenue Trend (12 Months)</h3>
            <div class="chart-wrapper-lg"><canvas id="chart-fin-revenue"></canvas></div>
          </div>
          <div class="card">
            <h3 style="font-size:14px;font-weight:600;margin-bottom:16px">Cost vs Revenue Breakdown</h3>
            <div class="chart-wrapper-lg"><canvas id="chart-fin-cost"></canvas></div>
          </div>
        </div>
        <div class="grid-2">
          <div class="card">
            <h3 style="font-size:14px;font-weight:600;margin-bottom:16px">ROI by Asset Type</h3>
            ${[
              {type:'Solar Plants',roi:'18.4%',payback:'5.4 yrs',npv:'₹42.8 Cr'},
              {type:'Wind Turbines',roi:'15.2%',payback:'6.6 yrs',npv:'₹31.4 Cr'},
              {type:'BESS Systems',roi:'12.8%',payback:'7.8 yrs',npv:'₹18.2 Cr'},
              {type:'Carbon Credits',roi:'42.1%',payback:'2.4 yrs',npv:'₹8.4 Cr'},
            ].map(a=>`
            <div style="display:flex;justify-content:space-between;align-items:center;padding:12px;background:#0f172a;border-radius:8px;margin-bottom:8px">
              <div style="font-size:13px;font-weight:600">${a.type}</div>
              <div style="text-align:right">
                <div style="font-size:14px;font-weight:700;color:#00c853">${a.roi}</div>
                <div style="font-size:11px;color:#94a3b8">Payback: ${a.payback} · NPV: ${a.npv}</div>
              </div>
            </div>`).join('')}
          </div>
          <div class="card">
            <h3 style="font-size:14px;font-weight:600;margin-bottom:16px">Revenue Forecast (Next 12 Months)</h3>
            <div class="chart-wrapper"><canvas id="chart-fin-forecast"></canvas></div>
          </div>
        </div>
      </div>
    </div>`;
  },

  // ===== ESG =====
  esg() {
    return `
    <div>
      <div class="module-header">
        <h2><i class="fas fa-chart-pie" style="color:#10b981;margin-right:8px"></i>ESG Reporting Dashboard</h2>
        <p>Environmental, Social and Governance performance tracking and sustainability reporting</p>
      </div>
      <div style="padding:24px">
        <div class="grid-3" style="margin-bottom:24px">
          ${[
            {label:'Environmental Score',val:'A+',sub:'Top 5% Industry',icon:'fa-leaf',color:'#10b981'},
            {label:'Social Score',val:'A',sub:'Excellent',icon:'fa-users',color:'#3b82f6'},
            {label:'Governance Score',val:'A',sub:'Strong',icon:'fa-shield-alt',color:'#8b5cf6'},
          ].map(m=>`
          <div class="metric-card" style="text-align:center;padding:30px 20px">
            <div style="width:56px;height:56px;background:${m.color}20;border-radius:50%;display:flex;align-items:center;justify-content:center;margin:0 auto 12px">
              <i class="fas ${m.icon}" style="color:${m.color};font-size:22px"></i>
            </div>
            <div style="font-size:40px;font-weight:800;color:${m.color}">${m.val}</div>
            <div style="font-size:14px;color:#94a3b8;margin-top:4px">${m.label}</div>
            <div style="font-size:12px;color:#64748b;margin-top:4px">${m.sub}</div>
          </div>`).join('')}
        </div>
        <div class="grid-2" style="margin-bottom:24px">
          <div class="card">
            <h3 style="font-size:14px;font-weight:600;margin-bottom:16px">Environmental KPIs</h3>
            ${[
              {kpi:'CO₂ Emissions Avoided',val:'1,84,200 tCO₂',target:'2,00,000 tCO₂',pct:92},
              {kpi:'Renewable Energy Generated',val:'14,872 MWh',target:'16,000 MWh',pct:93},
              {kpi:'Water Saved',val:'8,420 KL',target:'10,000 KL',pct:84},
              {kpi:'Waste Diverted from Landfill',val:'184 tonnes',target:'200 tonnes',pct:92},
              {kpi:'Land Restoration',val:'840 ha',target:'1,000 ha',pct:84},
            ].map(k=>`
            <div style="margin-bottom:14px">
              <div style="display:flex;justify-content:space-between;font-size:12px;margin-bottom:4px">
                <span>${k.kpi}</span>
                <span style="color:#94a3b8">${k.val} <span style="color:#64748b">/ ${k.target}</span></span>
              </div>
              <div class="progress-bar">
                <div class="progress-fill" style="width:${k.pct}%;background:${k.pct>90?'#00c853':k.pct>75?'#f59e0b':'#ef4444'}"></div>
              </div>
            </div>`).join('')}
          </div>
          <div class="card">
            <h3 style="font-size:14px;font-weight:600;margin-bottom:16px">GRI Standards Compliance</h3>
            <table class="data-table">
              <thead><tr><th>GRI Topic</th><th>Score</th><th>Status</th></tr></thead>
              <tbody>
                ${[
                  ['GRI 302 – Energy','94%','Compliant'],
                  ['GRI 305 – Emissions','91%','Compliant'],
                  ['GRI 303 – Water','88%','Compliant'],
                  ['GRI 306 – Waste','85%','Compliant'],
                  ['GRI 401 – Employment','92%','Compliant'],
                  ['GRI 413 – Communities','87%','Compliant'],
                  ['GRI 205 – Anti-corruption','96%','Compliant'],
                ].map(r=>`<tr>
                  <td style="font-size:12px">${r[0]}</td>
                  <td style="font-weight:600;color:${parseInt(r[1])>90?'#00c853':parseInt(r[1])>80?'#f59e0b':'#ef4444'}">${r[1]}</td>
                  <td><span class="badge badge-success">${r[2]}</span></td>
                </tr>`).join('')}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>`;
  },

  // ===== ALERTS =====
  alertsModule() {
    return `
    <div>
      <div class="module-header">
        <h2><i class="fas fa-bell" style="color:#f59e0b;margin-right:8px"></i>Alerts & Notifications</h2>
        <p>Real-time alert management across all assets and systems</p>
      </div>
      <div style="padding:24px">
        <div class="grid-4" style="margin-bottom:24px">
          ${[
            {label:'Critical Alerts',val:'3',icon:'fa-exclamation-triangle',color:'#ef4444'},
            {label:'Warnings',val:'12',icon:'fa-exclamation-circle',color:'#f59e0b'},
            {label:'Info Alerts',val:'18',icon:'fa-info-circle',color:'#3b82f6'},
            {label:'Resolved Today',val:'42',icon:'fa-check-circle',color:'#00c853'},
          ].map(m=>`
          <div class="metric-card">
            <div style="display:flex;gap:12px;align-items:center">
              <div style="width:44px;height:44px;background:${m.color}20;border-radius:10px;display:flex;align-items:center;justify-content:center">
                <i class="fas ${m.icon}" style="color:${m.color};font-size:18px"></i>
              </div>
              <div>
                <div style="font-size:32px;font-weight:700;color:${m.color}">${m.val}</div>
                <div style="font-size:12px;color:#94a3b8">${m.label}</div>
              </div>
            </div>
          </div>`).join('')}
        </div>
        <div class="card">
          <h3 style="font-size:14px;font-weight:600;margin-bottom:16px">All Active Alerts</h3>
          ${[
            {sev:'critical',icon:'fa-fire',title:'Thermal Runaway Risk Detected','asset':'Solapur BESS Cell #47','detail':'Temperature: 68°C (Threshold: 55°C). Immediate action required.','time':'2 min ago','action':'Dispatch Team'},
            {sev:'critical',icon:'fa-exclamation-triangle',title:'Grid Frequency Deviation','asset':'Maharashtra Grid – Zone 3','detail':'Frequency: 49.72 Hz (Threshold: 49.8 Hz)','time':'5 min ago','action':'Auto-correcting'},
            {sev:'warning',icon:'fa-battery-quarter',title:'Low SOC Alert','asset':'Aurangabad BESS','detail':'State of Charge below 25%. Schedule immediate charging.','time':'8 min ago','action':'Schedule Charging'},
            {sev:'warning',icon:'fa-cloud-sun',title:'Solar Generation Dip','asset':'Nashik Solar Park','detail':'Generation 40% below forecast. Cloud cover detected.','time':'12 min ago','action':'Acknowledged'},
            {sev:'warning',icon:'fa-wind',title:'High Wind Speed Alert','asset':'Satara Wind Farm','detail':'Wind speed 18.4 m/s. Approaching cut-out speed.','time':'18 min ago','action':'Monitor'},
            {sev:'info',icon:'fa-certificate',title:'Carbon Credits Verified','asset':'Verra Registry','detail':'1,240 tCO₂e verified and issued. VCU-2024-MH-003','time':'1 hr ago','action':'View Credits'},
            {sev:'info',icon:'fa-tools',title:'Maintenance Due','asset':'Pune Inverter INV-021','detail':'Preventive maintenance scheduled for Jan 22.','time':'2 hr ago','action':'View WO'},
            {sev:'success',icon:'fa-check-circle',title:'DR Event Completed','asset':'Maharashtra Grid','detail':'Demand Response Event #DR-2024-0541 completed. ₹1.9L earned.','time':'3 hr ago','action':'View Report'},
          ].map(a=>`
          <div class="alert-item ${a.sev==='success'?'success':a.sev==='warning'?'warning':a.sev==='info'?'info':'critical'}" style="margin-bottom:10px;padding:14px">
            <div style="width:36px;height:36px;background:rgba(255,255,255,0.05);border-radius:8px;display:flex;align-items:center;justify-content:center;flex-shrink:0">
              <i class="fas ${a.icon}" style="font-size:14px"></i>
            </div>
            <div style="flex:1">
              <div style="display:flex;justify-content:space-between;align-items:flex-start">
                <div>
                  <div style="font-size:13px;font-weight:600">${a.title}</div>
                  <div style="font-size:11px;color:#64748b;margin-top:2px">${a.asset}</div>
                  <div style="font-size:12px;color:#94a3b8;margin-top:4px">${a.detail}</div>
                </div>
                <div style="text-align:right;flex-shrink:0;margin-left:16px">
                  <div style="font-size:11px;color:#64748b">${a.time}</div>
                  <button class="btn btn-secondary" style="margin-top:6px;font-size:11px;padding:4px 8px">${a.action}</button>
                </div>
              </div>
            </div>
          </div>`).join('')}
        </div>
      </div>
    </div>`;
  },

  // ===== DOCUMENTS =====
  documents() {
    return `
    <div>
      <div class="module-header">
        <h2><i class="fas fa-file-alt" style="color:#3b82f6;margin-right:8px"></i>Document Management</h2>
        <p>Document repository, digital signatures, version control and approval workflows</p>
      </div>
      <div style="padding:24px">
        <div class="grid-4" style="margin-bottom:24px">
          ${[
            {label:'Total Documents',val:'8,420',icon:'fa-file-alt',color:'#3b82f6'},
            {label:'Pending Approval',val:'24',icon:'fa-clock',color:'#f59e0b'},
            {label:'Expiring Soon',val:'8',icon:'fa-calendar-times',color:'#ef4444'},
            {label:'Signed Today',val:'12',icon:'fa-file-signature',color:'#00c853'},
          ].map(m=>`
          <div class="metric-card">
            <div style="display:flex;gap:12px;align-items:center">
              <div style="width:44px;height:44px;background:${m.color}20;border-radius:10px;display:flex;align-items:center;justify-content:center">
                <i class="fas ${m.icon}" style="color:${m.color};font-size:18px"></i>
              </div>
              <div>
                <div style="font-size:28px;font-weight:700;color:${m.color}">${m.val}</div>
                <div style="font-size:12px;color:#94a3b8">${m.label}</div>
              </div>
            </div>
          </div>`).join('')}
        </div>
        <div class="card">
          <h3 style="font-size:14px;font-weight:600;margin-bottom:16px">Recent Documents</h3>
          <table class="data-table">
            <thead><tr><th>Document</th><th>Category</th><th>Version</th><th>Author</th><th>Date</th><th>Status</th></tr></thead>
            <tbody>
              ${[
                ['BESS O&M Manual 2024','Technical','v3.2','Eng. Sharma','Jan 15','Approved'],
                ['Carbon Credit MRV Report Q4','Carbon','v1.0','CC Officer','Jan 14','Pending Approval'],
                ['Annual ESG Report 2023','ESG','v2.0','ESG Team','Jan 12','Approved'],
                ['Grid Connection Agreement – Nashik','Legal','v1.5','Legal Dept','Jan 10','Approved'],
                ['Drone Survey Report – Gadchiroli','Environmental','v1.0','Env Team','Jan 09','Review'],
                ['Solar Plant Performance Report','Technical','v4.1','Operations','Jan 08','Approved'],
              ].map(r=>`<tr>
                <td style="font-weight:500">${r[0]}</td>
                <td><span class="badge badge-info">${r[1]}</span></td>
                <td style="color:#94a3b8">${r[2]}</td>
                <td style="color:#94a3b8">${r[3]}</td>
                <td style="color:#94a3b8">${r[4]}</td>
                <td><span class="badge badge-${r[5]==='Approved'?'success':r[5]==='Review'?'warning':'info'}">${r[5]}</span></td>
              </tr>`).join('')}
            </tbody>
          </table>
        </div>
      </div>
    </div>`;
  },

  // ===== REPORTS =====
  reports() {
    return `
    <div>
      <div class="module-header">
        <h2><i class="fas fa-chart-bar" style="color:#3b82f6;margin-right:8px"></i>Reports & Analytics</h2>
        <p>Generate PDF, Excel, ESG, Carbon, Energy and GIS reports</p>
      </div>
      <div style="padding:24px">
        <div class="grid-3" style="margin-bottom:24px">
          ${[
            {title:'Energy Generation Report',desc:'Daily/Monthly solar, wind and BESS generation report with analytics',icon:'fa-bolt',color:'#f59e0b',type:'PDF/Excel'},
            {title:'Battery Health Report',desc:'Complete BESS SOC, SOH, RUL and maintenance status report',icon:'fa-battery-three-quarters',color:'#3b82f6',type:'PDF'},
            {title:'ESG Annual Report',desc:'GRI-aligned ESG performance with environmental and social metrics',icon:'fa-chart-pie',color:'#10b981',type:'PDF'},
            {title:'Carbon Credit Report',desc:'Verra/Gold Standard carbon credit generation and trading report',icon:'fa-seedling',color:'#00c853',type:'PDF/XML'},
            {title:'GIS Asset Map Report',desc:'Geospatial asset report with satellite imagery and analysis',icon:'fa-map-marked-alt',color:'#8b5cf6',type:'PDF/KML'},
            {title:'Compliance Report',desc:'CPCB/MPCB/ESG compliance status and audit trail report',icon:'fa-shield-alt',color:'#ec4899',type:'PDF'},
            {title:'Financial Analytics Report',desc:'Revenue, cost, ROI and carbon credit income analysis',icon:'fa-rupee-sign',color:'#f59e0b',type:'Excel/PDF'},
            {title:'IoT Device Report',desc:'Device health, uptime, data quality and firmware status',icon:'fa-microchip',color:'#60a5fa',type:'Excel'},
            {title:'AI Predictions Report',desc:'AI model insights, failure predictions and energy forecasts',icon:'fa-brain',color:'#8b5cf6',type:'PDF'},
          ].map(r=>`
          <div class="card" style="cursor:pointer" onmouseover="this.style.borderColor='${r.color}'" onmouseout="this.style.borderColor='#1f2937'">
            <div style="display:flex;align-items:flex-start;gap:12px;margin-bottom:12px">
              <div style="width:44px;height:44px;background:${r.color}20;border-radius:10px;display:flex;align-items:center;justify-content:center;flex-shrink:0">
                <i class="fas ${r.icon}" style="color:${r.color};font-size:18px"></i>
              </div>
              <div>
                <div style="font-size:13px;font-weight:600">${r.title}</div>
                <span class="badge badge-info" style="margin-top:4px">${r.type}</span>
              </div>
            </div>
            <p style="font-size:12px;color:#94a3b8;margin-bottom:12px">${r.desc}</p>
            <div style="display:flex;gap:8px">
              <button class="btn btn-primary" style="font-size:11px;padding:6px 12px"><i class="fas fa-download"></i> Generate</button>
              <button class="btn btn-secondary" style="font-size:11px;padding:6px 12px"><i class="fas fa-calendar"></i> Schedule</button>
            </div>
          </div>`).join('')}
        </div>
      </div>
    </div>`;
  },

  // ===== USERS =====
  users() {
    return `
    <div>
      <div class="module-header">
        <h2><i class="fas fa-users" style="color:#3b82f6;margin-right:8px"></i>User Management</h2>
        <p>Manage users, roles, permissions and multi-tenant organizations</p>
      </div>
      <div style="padding:24px">
        <div class="grid-4" style="margin-bottom:24px">
          ${[
            {label:'Total Users',val:'1,284',icon:'fa-users',color:'#3b82f6'},
            {label:'Active Today',val:'342',icon:'fa-user-check',color:'#00c853'},
            {label:'Organizations',val:'48',icon:'fa-building',color:'#8b5cf6'},
            {label:'Pending Invites',val:'12',icon:'fa-envelope',color:'#f59e0b'},
          ].map(m=>`
          <div class="metric-card">
            <div style="display:flex;gap:12px;align-items:center">
              <div style="width:44px;height:44px;background:${m.color}20;border-radius:10px;display:flex;align-items:center;justify-content:center">
                <i class="fas ${m.icon}" style="color:${m.color};font-size:18px"></i>
              </div>
              <div>
                <div style="font-size:28px;font-weight:700;color:${m.color}">${m.val}</div>
                <div style="font-size:12px;color:#94a3b8">${m.label}</div>
              </div>
            </div>
          </div>`).join('')}
        </div>
        <div class="card">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:16px">
            <h3 style="font-size:14px;font-weight:600">User List</h3>
            <button class="btn btn-primary" style="font-size:12px"><i class="fas fa-plus"></i> Invite User</button>
          </div>
          <table class="data-table">
            <thead><tr><th>User</th><th>Email</th><th>Role</th><th>Organization</th><th>Last Login</th><th>MFA</th><th>Status</th></tr></thead>
            <tbody>
              ${[
                ['Rajesh Kumar','rajesh@msdiscom.gov.in','Utility Operator','Maharashtra DISCOM','2 min ago','Active','Active'],
                ['Priya Sharma','priya@solardev.com','Solar Plant Manager','SolarTech Ltd','1 hr ago','Active','Active'],
                ['Amit Patel','amit@greengrid.ai','Super Admin','GreenGrid HQ','Online','Active','Active'],
                ['Sunita Rao','sunita@mpcb.gov.in','Government Officer','MPCB Maharashtra','3 hr ago','Active','Active'],
                ['Vikram Singh','vikram@windco.in','Wind Plant Manager','WindPower India','Yesterday','Inactive','Active'],
                ['Neha Joshi','neha@carbon.in','Carbon Credit Officer','Carbon Registry','2 days ago','Active','Suspended'],
              ].map(r=>`<tr>
                <td>
                  <div style="display:flex;align-items:center;gap:10px">
                    <div style="width:32px;height:32px;background:linear-gradient(135deg,#00c853,#1565c0);border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:11px;font-weight:700">${r[0].split(' ').map(w=>w[0]).join('')}</div>
                    <span style="font-weight:500">${r[0]}</span>
                  </div>
                </td>
                <td style="color:#94a3b8;font-size:12px">${r[1]}</td>
                <td><span class="badge badge-primary">${r[2]}</span></td>
                <td style="font-size:12px">${r[3]}</td>
                <td style="color:#94a3b8;font-size:12px">${r[4]}</td>
                <td><span class="badge badge-${r[5]==='Active'?'success':'warning'}">${r[5]}</span></td>
                <td><span class="badge badge-${r[6]==='Active'?'success':'danger'}">${r[6]}</span></td>
              </tr>`).join('')}
            </tbody>
          </table>
        </div>
      </div>
    </div>`;
  },

  // ===== SETTINGS =====
  settings() {
    return `
    <div>
      <div class="module-header">
        <h2><i class="fas fa-cog" style="color:#94a3b8;margin-right:8px"></i>Platform Settings</h2>
        <p>Configure system settings, notifications, integrations and API keys</p>
      </div>
      <div style="padding:24px">
        <div class="grid-2">
          <div class="card" style="margin-bottom:20px">
            <h3 style="font-size:14px;font-weight:600;margin-bottom:16px"><i class="fas fa-user" style="color:#3b82f6;margin-right:8px"></i>Profile Settings</h3>
            ${['Full Name: Rajesh Kumar','Email: rajesh@msdiscom.gov.in','Organization: Maharashtra DISCOM','Role: Utility Operator','Phone: +91 98765 43210'].map(f=>`
            <div style="padding:10px 0;border-bottom:1px solid #1f2937;font-size:13px;color:#94a3b8">${f}</div>`).join('')}
            <button class="btn btn-primary" style="margin-top:12px"><i class="fas fa-edit"></i> Edit Profile</button>
          </div>
          <div class="card" style="margin-bottom:20px">
            <h3 style="font-size:14px;font-weight:600;margin-bottom:16px"><i class="fas fa-bell" style="color:#f59e0b;margin-right:8px"></i>Notification Settings</h3>
            ${[
              {label:'Critical Alerts via SMS',on:true},
              {label:'Critical Alerts via Email',on:true},
              {label:'Daily Summary Report',on:true},
              {label:'Carbon Credit Updates',on:true},
              {label:'Maintenance Reminders',on:false},
              {label:'AI Recommendation Alerts',on:true},
            ].map(n=>`
            <div style="display:flex;justify-content:space-between;align-items:center;padding:10px 0;border-bottom:1px solid #1f2937">
              <span style="font-size:13px;color:#94a3b8">${n.label}</span>
              <div style="width:40px;height:22px;background:${n.on?'#00c853':'#374151'};border-radius:11px;position:relative;cursor:pointer;transition:all 0.2s">
                <div style="width:18px;height:18px;background:#fff;border-radius:50%;position:absolute;top:2px;${n.on?'right:2px':'left:2px'};transition:all 0.2s"></div>
              </div>
            </div>`).join('')}
          </div>
          <div class="card" style="margin-bottom:20px">
            <h3 style="font-size:14px;font-weight:600;margin-bottom:16px"><i class="fas fa-link" style="color:#8b5cf6;margin-right:8px"></i>API Integrations</h3>
            ${[
              {name:'MQTT Broker','host':'mqtt.greengrid.ai:8883',status:'Connected',color:'#00c853'},
              {name:'GeoServer','host':'gis.greengrid.ai:8080',status:'Connected',color:'#00c853'},
              {name:'Verra Registry API','host':'api.verra.org',status:'Connected',color:'#00c853'},
              {name:'Weather API','host':'api.openweathermap.org',status:'Connected',color:'#00c853'},
              {name:'DISCOM SCADA','host':'scada.msdiscom.gov.in',status:'Limited',color:'#f59e0b'},
            ].map(i=>`
            <div style="display:flex;justify-content:space-between;align-items:center;padding:10px 0;border-bottom:1px solid #1f2937">
              <div>
                <div style="font-size:13px;font-weight:500">${i.name}</div>
                <div style="font-size:11px;color:#64748b">${i.host}</div>
              </div>
              <span class="badge badge-${i.status==='Connected'?'success':'warning'}">${i.status}</span>
            </div>`).join('')}
          </div>
          <div class="card">
            <h3 style="font-size:14px;font-weight:600;margin-bottom:16px"><i class="fas fa-lock" style="color:#ec4899;margin-right:8px"></i>Security Settings</h3>
            ${[
              {label:'Multi-Factor Authentication',status:'Enabled',color:'#00c853'},
              {label:'Single Sign-On (SSO)',status:'Enabled',color:'#00c853'},
              {label:'API Rate Limiting',status:'Active',color:'#00c853'},
              {label:'Audit Logging',status:'Active',color:'#00c853'},
              {label:'IP Whitelisting',status:'Configured',color:'#f59e0b'},
              {label:'Data Encryption (AES-256)',status:'Active',color:'#00c853'},
            ].map(s=>`
            <div style="display:flex;justify-content:space-between;align-items:center;padding:10px 0;border-bottom:1px solid #1f2937">
              <span style="font-size:13px;color:#94a3b8">${s.label}</span>
              <span style="font-size:12px;font-weight:600;color:${s.color}">${s.status}</span>
            </div>`).join('')}
          </div>
        </div>
      </div>
    </div>`;
  },
};
