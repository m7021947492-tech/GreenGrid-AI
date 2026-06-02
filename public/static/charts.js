// GreenGrid AI – Charts Module
const Charts = {
  colors: {
    green: '#00c853', blue: '#3b82f6', yellow: '#f59e0b',
    red: '#ef4444', purple: '#8b5cf6', teal: '#10b981',
    pink: '#ec4899', cyan: '#60a5fa',
  },

  defaultOptions(extra={}) {
    return {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { labels: { color: '#94a3b8', font: { size: 11 }, boxWidth: 12 } },
        tooltip: {
          backgroundColor: '#0f172a',
          borderColor: '#1f2937',
          borderWidth: 1,
          titleColor: '#f1f5f9',
          bodyColor: '#94a3b8',
        }
      },
      scales: {
        x: { grid: { color: '#1f2937' }, ticks: { color: '#64748b', font: { size: 10 } } },
        y: { grid: { color: '#1f2937' }, ticks: { color: '#64748b', font: { size: 10 } } }
      },
      ...extra
    };
  },

  make(id, type, data, options={}) {
    const canvas = document.getElementById(id);
    if (!canvas) return null;
    const ctx = canvas.getContext('2d');
    const chart = new Chart(ctx, { type, data, options: { ...this.defaultOptions(), ...options } });
    App.charts[id] = chart;
    return chart;
  },

  days7() { return ['Mon','Tue','Wed','Thu','Fri','Sat','Sun']; },
  months12() { return ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec']; },
  hours24() { return Array.from({length:24},(_,i)=>`${String(i).padStart(2,'0')}:00`); },
  rand(min,max,n=7) { return Array.from({length:n},()=>Math.floor(Math.random()*(max-min)+min)); },

  initDashboard() {
    // Energy Main Chart
    Charts.make('chart-energy-main', 'bar', {
      labels: Charts.days7(),
      datasets: [
        { label:'Solar Generated', data:[4800,5200,4600,5400,4900,5800,4872], backgroundColor:'rgba(245,158,11,0.7)', borderRadius:4 },
        { label:'Wind Generated', data:[3100,3400,2900,3200,3500,3100,3180], backgroundColor:'rgba(96,165,250,0.7)', borderRadius:4 },
        { label:'Consumed', data:[3200,3400,3100,3500,3300,3000,3210], backgroundColor:'rgba(239,68,68,0.5)', borderRadius:4 },
      ]
    });

    // Energy Mix Doughnut
    Charts.make('chart-energy-mix', 'doughnut', {
      labels: ['Solar','Wind','BESS Discharge','Grid Import'],
      datasets: [{ data:[4872,3180,1245,480], backgroundColor:['rgba(245,158,11,0.8)','rgba(96,165,250,0.8)','rgba(59,130,246,0.8)','rgba(239,68,68,0.5)'], borderWidth:0 }]
    }, { plugins: { legend: { position: 'bottom', labels: { color: '#94a3b8', font:{size:11} } } }, scales: undefined, cutout:'70%' });

    // Carbon Chart
    Charts.make('chart-carbon-dash', 'line', {
      labels: Charts.months12(),
      datasets: [{ label:'CO₂ Saved (tCO₂)', data:[12400,13200,14100,13800,15400,16200,14900,16800,17400,18200,17800,18420], fill:true, backgroundColor:'rgba(16,185,129,0.15)', borderColor:'#10b981', tension:0.4, pointRadius:3 }]
    });

    // Revenue Doughnut
    Charts.make('chart-revenue-dash', 'doughnut', {
      labels: ['Energy Trading','Carbon Credits','Grid Services','Demand Response'],
      datasets: [{ data:[16200000,5840000,2740000,1200000], backgroundColor:['rgba(0,200,83,0.8)','rgba(16,185,129,0.8)','rgba(59,130,246,0.8)','rgba(245,158,11,0.8)'], borderWidth:0 }]
    }, { plugins: { legend: { position: 'bottom', labels: { color: '#94a3b8', font:{size:11} } } }, scales: undefined, cutout:'60%' });
  },

  initBESS() {
    // Charge/Discharge Cycles
    Charts.make('chart-bess-cycles', 'bar', {
      labels: Array.from({length:30},(_,i)=>`Day ${i+1}`),
      datasets: [
        { label:'Charge (MWh)', data: Charts.rand(800,1400,30), backgroundColor:'rgba(59,130,246,0.7)', borderRadius:3 },
        { label:'Discharge (MWh)', data: Charts.rand(700,1300,30), backgroundColor:'rgba(245,158,11,0.7)', borderRadius:3 },
      ]
    });

    // SOH Trend
    Charts.make('chart-bess-soh', 'line', {
      labels: Charts.months12(),
      datasets: [
        { label:'Nashik BESS', data:[96,95,95,94,94,93,93,93,94,94,94,94], borderColor:'#00c853', tension:0.4, pointRadius:3 },
        { label:'Pune Hub', data:[92,91,90,90,89,89,88,88,88,88,88,88], borderColor:'#3b82f6', tension:0.4, pointRadius:3 },
        { label:'Mumbai Store', data:[84,83,82,80,79,78,77,77,76,76,76,76], borderColor:'#f59e0b', tension:0.4, pointRadius:3 },
      ]
    });

    // Temperature
    Charts.make('chart-bess-temp', 'line', {
      labels: Charts.hours24(),
      datasets: [
        { label:'Nashik (°C)', data: Charts.rand(28,36,24), borderColor:'#00c853', tension:0.4, pointRadius:2 },
        { label:'Mumbai (°C)', data: Charts.rand(30,40,24), borderColor:'#f59e0b', tension:0.4, pointRadius:2 },
        { label:'Solapur (°C)', data: Charts.rand(35,72,24), borderColor:'#ef4444', tension:0.4, pointRadius:2 },
      ]
    });

    // Voltage
    Charts.make('chart-bess-voltage', 'line', {
      labels: Charts.hours24(),
      datasets: [
        { label:'Voltage (V)', data: Charts.rand(380,410,24), borderColor:'#3b82f6', tension:0.3, pointRadius:2 },
        { label:'Current (A)', data: Charts.rand(120,280,24), borderColor:'#8b5cf6', tension:0.3, pointRadius:2 },
      ]
    });
  },

  initSolar() {
    // Generation vs Irradiance
    Charts.make('chart-solar-gen', 'line', {
      labels: Charts.hours24(),
      datasets: [
        { label:'Generation (MWh)', data:[0,0,0,0,0,0,20,180,450,720,880,940,920,840,760,680,520,320,120,20,0,0,0,0], fill:true, backgroundColor:'rgba(245,158,11,0.15)', borderColor:'#f59e0b', tension:0.4, pointRadius:2 },
        { label:'Irradiance (W/m²)', data:[0,0,0,0,0,0,30,220,520,820,940,980,960,880,800,720,540,340,140,30,0,0,0,0], borderColor:'#ec4899', tension:0.4, pointRadius:2, borderDash:[4,4] },
      ]
    });

    // Performance Ratio
    Charts.make('chart-solar-pr', 'bar', {
      labels:['Nashik','Pune','Vidarbha','Konkan','Gujarat','Rajasthan'],
      datasets:[
        { label:'Performance Ratio %', data:[83.2,79.1,85.4,81.7,88.2,89.1], backgroundColor:['rgba(0,200,83,0.8)','rgba(245,158,11,0.8)','rgba(0,200,83,0.8)','rgba(245,158,11,0.8)','rgba(0,200,83,0.8)','rgba(0,200,83,0.8)'], borderRadius:6 },
        { label:'Target (%))', data:[85,85,85,85,85,85], type:'line', borderColor:'#ef4444', borderDash:[4,4], pointRadius:4 },
      ]
    });

    // Loss Analysis
    Charts.make('chart-solar-loss', 'doughnut', {
      labels:['Soiling','Shading','Temperature','Cable','Inverter','Other'],
      datasets:[{data:[3.2,1.8,2.4,0.8,1.2,0.6],backgroundColor:['rgba(239,68,68,0.8)','rgba(245,158,11,0.8)','rgba(251,113,133,0.8)','rgba(59,130,246,0.8)','rgba(139,92,246,0.8)','rgba(100,116,139,0.8)'],borderWidth:0}]
    },{plugins:{legend:{position:'bottom',labels:{color:'#94a3b8',font:{size:10}}}},scales:undefined,cutout:'60%'});

    // Forecast
    Charts.make('chart-solar-forecast', 'line', {
      labels:['Mon','Tue','Wed','Thu','Fri','Sat','Sun'],
      datasets:[
        {label:'AI Forecast',data:[8420,9200,7800,8900,9400,8200,8600],borderColor:'#8b5cf6',tension:0.4,borderDash:[4,4],pointRadius:4},
        {label:'Actual (past)',data:[8420,9100,7900,null,null,null,null],borderColor:'#f59e0b',tension:0.4,pointRadius:4},
      ]
    });
  },

  initWind() {
    Charts.make('chart-wind-power', 'line', {
      labels:Charts.hours24(),
      datasets:[
        {label:'Wind Speed (m/s)',data:Charts.rand(4,14,24),borderColor:'#60a5fa',tension:0.4,pointRadius:2},
        {label:'Power Output (MW)',data:Charts.rand(120,480,24),borderColor:'#00c853',tension:0.4,pointRadius:2},
      ]
    });

    Charts.make('chart-wind-eff', 'bar', {
      labels:['Satara','Dhule','Kutch','Jaisalmer','Chitradurga','Tirunelveli'],
      datasets:[{label:'Efficiency %',data:[87,83,92,94,85,79],backgroundColor:'rgba(96,165,250,0.8)',borderRadius:6}]
    });
  },

  initEMS() {
    Charts.make('chart-ems-schedule', 'bar', {
      labels:['00-03','03-06','06-09','09-12','12-15','15-18','18-21','21-24'],
      datasets:[
        {label:'Solar',data:[0,0,180,680,740,620,40,0],backgroundColor:'rgba(245,158,11,0.8)',borderRadius:4},
        {label:'Wind',data:[120,140,140,160,180,170,150,130],backgroundColor:'rgba(96,165,250,0.8)',borderRadius:4},
        {label:'BESS',data:[0,0,0,0,0,200,400,200],backgroundColor:'rgba(59,130,246,0.8)',borderRadius:4},
        {label:'Grid',data:[400,360,0,0,-120,-50,100,300],backgroundColor:'rgba(239,68,68,0.7)',borderRadius:4},
      ]
    });

    Charts.make('chart-ems-load', 'line', {
      labels:Charts.hours24(),
      datasets:[
        {label:'AI Forecast',data:[420,380,360,340,360,400,520,720,840,920,880,840,800,820,860,940,1020,960,880,800,720,640,560,480],borderColor:'#8b5cf6',tension:0.4,borderDash:[4,4],pointRadius:2},
        {label:'Actual Load',data:[400,370,350,330,355,410,530,730,847,930,875,835,null,null,null,null,null,null,null,null,null,null,null,null],borderColor:'#00c853',tension:0.4,pointRadius:2,fill:true,backgroundColor:'rgba(0,200,83,0.05)'},
      ]
    });
  },

  initCarbon() {
    Charts.make('chart-carbon-trend', 'bar', {
      labels:Charts.months12(),
      datasets:[
        {label:'Carbon Reduced (tCO₂)',data:[12400,13200,14100,13800,15400,16200,14900,16800,17400,18200,17800,18420],backgroundColor:'rgba(16,185,129,0.7)',borderRadius:4},
        {label:'Credits Issued',data:[1240,1320,1410,1380,1540,1620,1490,1680,1740,1820,1780,1842],backgroundColor:'rgba(0,200,83,0.7)',borderRadius:4},
      ]
    });

    Charts.make('chart-carbon-registry', 'doughnut', {
      labels:['Verra (VCS)','Gold Standard','UNFCCC CDM'],
      datasets:[{data:[8400,6840,3180],backgroundColor:['rgba(16,185,129,0.8)','rgba(245,158,11,0.8)','rgba(59,130,246,0.8)'],borderWidth:0}]
    },{plugins:{legend:{position:'bottom',labels:{color:'#94a3b8',font:{size:11}}}},scales:undefined,cutout:'65%'});
  },

  initFinancial() {
    Charts.make('chart-fin-revenue', 'bar', {
      labels:Charts.months12(),
      datasets:[
        {label:'Energy Trading (₹L)',data:[1840,1960,1780,2040,2240,2480,2180,2620,2740,2840,2680,2820],backgroundColor:'rgba(0,200,83,0.7)',borderRadius:4},
        {label:'Carbon Credits (₹L)',data:[420,480,520,490,580,640,560,680,720,784,760,784],backgroundColor:'rgba(16,185,129,0.7)',borderRadius:4},
        {label:'Grid Services (₹L)',data:[220,240,210,260,280,310,270,330,350,360,340,360],backgroundColor:'rgba(59,130,246,0.7)',borderRadius:4},
      ]
    });

    Charts.make('chart-fin-cost', 'bar', {
      labels:['O&M','Financing','Depreciation','Grid Charges','Insurance','Admin'],
      datasets:[
        {label:'Cost (₹L)',data:[840,1240,680,420,180,240],backgroundColor:'rgba(239,68,68,0.7)',borderRadius:6},
        {label:'Budget (₹L)',data:[900,1200,700,400,200,260],backgroundColor:'rgba(245,158,11,0.4)',borderRadius:6},
      ]
    });

    Charts.make('chart-fin-forecast', 'line', {
      labels:Charts.months12(),
      datasets:[
        {label:'Revenue Forecast (₹Cr)',data:[2.2,2.4,2.1,2.6,2.8,3.1,2.9,3.3,3.6,3.8,3.5,3.9],borderColor:'#00c853',tension:0.4,fill:true,backgroundColor:'rgba(0,200,83,0.1)',pointRadius:3},
      ]
    });
  },

  initAI() {
    Charts.make('chart-ai-forecast', 'line', {
      labels:['Today','Day 2','Day 3','Day 4','Day 5','Day 6','Day 7'],
      datasets:[
        {label:'Solar Forecast (MWh)',data:[8420,9100,7800,8900,9400,8200,8700],borderColor:'#f59e0b',tension:0.4,pointRadius:4},
        {label:'Wind Forecast (MWh)',data:[3180,3400,2900,3200,3600,3100,3300],borderColor:'#60a5fa',tension:0.4,pointRadius:4},
        {label:'Total Forecast (MWh)',data:[11600,12500,10700,12100,13000,11300,12000],borderColor:'#00c853',tension:0.4,pointRadius:4,borderWidth:2},
      ]
    });

    Charts.make('chart-ai-models', 'bar', {
      labels:['BESS Fail','Solar Gen','Wind Power','Peak Load','Carbon','Anomaly'],
      datasets:[
        {label:'Accuracy %',data:[94.8,92.1,89.4,95.2,87.8,96.4],backgroundColor:['rgba(0,200,83,0.8)','rgba(245,158,11,0.8)','rgba(96,165,250,0.8)','rgba(16,185,129,0.8)','rgba(139,92,246,0.8)','rgba(0,200,83,0.8)'],borderRadius:6},
      ]
    },{scales:{y:{min:80,max:100}}});
  },

  initEnvironmental() {
    Charts.make('chart-env-air', 'line', {
      labels:Charts.hours24(),
      datasets:[
        {label:'PM2.5 (µg/m³)',data:Charts.rand(12,48,24),borderColor:'#ef4444',tension:0.4,pointRadius:2},
        {label:'PM10 (µg/m³)',data:Charts.rand(25,80,24),borderColor:'#f59e0b',tension:0.4,pointRadius:2},
        {label:'SO₂ (ppb)',data:Charts.rand(4,18,24),borderColor:'#8b5cf6',tension:0.4,pointRadius:2},
        {label:'NO₂ (ppb)',data:Charts.rand(8,32,24),borderColor:'#3b82f6',tension:0.4,pointRadius:2},
      ]
    });
  },

  initGIS() {
    setTimeout(() => GISModule.init(), 200);
  }
};

// ===== GIS Module =====
const GISModule = {
  map: null,
  layers: {},

  init() {
    if (App.map) {
      App.map.remove();
      App.map = null;
    }
    const mapEl = document.getElementById('gis-map');
    if (!mapEl) return;

    const map = L.map('gis-map', {
      center: [19.7515, 75.7139],
      zoom: 6,
      zoomControl: true
    });
    App.map = map;

    // Dark tile layer
    L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
      attribution: '&copy; OpenStreetMap &copy; CARTO',
      maxZoom: 19
    }).addTo(map);

    // Add assets
    const assets = [
      // Solar plants
      {type:'solar',lat:20.0059,lng:73.7897,name:'Nashik Solar Park',cap:'200 MW',status:'Online'},
      {type:'solar',lat:18.5204,lng:73.8567,name:'Pune Rooftop Grid',cap:'50 MW',status:'Online'},
      {type:'solar',lat:21.1458,lng:79.0882,name:'Vidarbha Solar Farm',cap:'500 MW',status:'Partial'},
      {type:'solar',lat:22.3072,lng:73.1812,name:'Gujarat Solar Array',cap:'300 MW',status:'Online'},
      {type:'solar',lat:26.2389,lng:73.0243,name:'Rajasthan Solar Mega',cap:'400 MW',status:'Online'},
      // Wind farms
      {type:'wind',lat:17.6868,lng:74.0183,name:'Satara Wind Farm',cap:'135 MW',status:'Online'},
      {type:'wind',lat:20.9167,lng:74.7749,name:'Dhule Wind Farm',cap:'90 MW',status:'Online'},
      {type:'wind',lat:23.7337,lng:68.8592,name:'Kutch Wind Farm',cap:'180 MW',status:'Online'},
      {type:'wind',lat:26.9157,lng:70.9083,name:'Jaisalmer Wind Farm',cap:'240 MW',status:'Online'},
      // BESS sites
      {type:'bess',lat:20.0059,lng:73.8097,name:'Nashik BESS-1',cap:'50 MWh',status:'Online'},
      {type:'bess',lat:19.0760,lng:72.8777,name:'Mumbai Grid Store',cap:'200 MWh',status:'Charging'},
      {type:'bess',lat:21.1458,lng:79.1082,name:'Nagpur BESS',cap:'75 MWh',status:'Online'},
      {type:'bess',lat:17.6599,lng:75.9064,name:'Solapur BESS',cap:'25 MWh',status:'Maintenance'},
    ];

    const colors = { solar:'#f59e0b', wind:'#60a5fa', bess:'#3b82f6' };
    const icons = { solar:'☀️', wind:'💨', bess:'🔋' };

    assets.forEach(a => {
      const color = colors[a.type];
      const statusColor = a.status==='Online'?'#22c55e':a.status==='Charging'||a.status==='Partial'?'#f59e0b':'#ef4444';
      const icon = L.divIcon({
        html: `<div style="background:${color};width:28px;height:28px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:14px;border:2px solid ${statusColor};box-shadow:0 0 8px ${color}80">${icons[a.type]}</div>`,
        className: '',
        iconSize: [28, 28],
        iconAnchor: [14, 14]
      });
      const marker = L.marker([a.lat, a.lng], { icon }).addTo(map);
      marker.bindPopup(`
        <div style="background:#111827;color:#f1f5f9;border-radius:8px;padding:12px;min-width:180px;font-family:sans-serif">
          <div style="font-size:13px;font-weight:700;color:${color};margin-bottom:6px">${a.name}</div>
          <div style="font-size:12px;color:#94a3b8">Type: ${a.type.toUpperCase()}</div>
          <div style="font-size:12px;color:#94a3b8">Capacity: ${a.cap}</div>
          <div style="font-size:12px;margin-top:4px"><span style="color:${statusColor}">● ${a.status}</span></div>
        </div>`, { className: 'dark-popup' }
      );
      App.markers.push({marker, type: a.type});
    });
  },

  toggleLayer(type) {
    App.markers.forEach(m => {
      if (m.type === type) {
        if (App.map.hasLayer(m.marker)) {
          App.map.removeLayer(m.marker);
        } else {
          App.map.addLayer(m.marker);
        }
      }
    });
  }
};
