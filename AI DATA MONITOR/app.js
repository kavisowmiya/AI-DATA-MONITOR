import { fetchAllData }     from './data.js';
import { initCharts, updateCharts } from './charts.js';
import { initChat, setData }  from './chat.js';
import CONFIG from './config.js';

let latestData = null;

async function renderKPIs(data) {
  document.getElementById('kpi-grid').innerHTML = `
    <div class="kpi"><div class="label">Temperature</div>
      <div class="value">${data.weather.temp}°C</div></div>
    <div class="kpi"><div class="label">Humidity</div>
      <div class="value">${data.weather.humidity}%</div></div>
    <div class="kpi"><div class="label">Bitcoin</div>
      <div class="value">$${data.crypto.btc.toLocaleString()}</div>
      <div class="change ${data.crypto.btcChange >= 0 ? 'pos':'neg'}">${data.crypto.btcChange}% 24h</div></div>
    <div class="kpi"><div class="label">CPU Usage</div>
      <div class="value">${data.server.cpuUsage}%</div></div>
    <div class="kpi"><div class="label">Sales today</div>
      <div class="value">$${data.business.salesToday.toLocaleString()}</div></div>
    <div class="kpi"><div class="label">Active users</div>
      <div class="value">${data.server.activeUsers}</div></div>
  `;
  document.getElementById('last-update').textContent =
    'Updated ' + new Date().toLocaleTimeString();
}

async function refresh() {
  latestData = await fetchAllData();
  renderKPIs(latestData);
  updateCharts(latestData);
  setData(latestData);
}

initCharts();
initChat();
refresh();
setInterval(refresh, CONFIG.REFRESH_INTERVAL);