import Chart from 'https://cdn.jsdelivr.net/npm/chart.js@4/+esm';

const history = { labels:[], cpu:[], sales:[], temp:[] };

let trendChart, kpiChart;

export function initCharts() {
  const tCtx = document.getElementById('trendChart').getContext('2d');
  const kCtx = document.getElementById('kpiChart').getContext('2d');

  trendChart = new Chart(tCtx, {
    type: 'line',
    data: {
      labels: history.labels,
      datasets: [
        { label: 'CPU %',      data: history.cpu,   borderColor:'#378ADD', tension:0.4, fill:false },
        { label: 'Temp (°C)',  data: history.temp,  borderColor:'#D85A30', tension:0.4, fill:false }
      ]
    },
    options: { responsive:true, animation:false, scales:{ y:{ beginAtZero:true } } }
  });

  kpiChart = new Chart(kCtx, {
    type: 'bar',
    data: {
      labels: ['Sales', 'Orders', 'Tasks', 'Online'],
      datasets: [{ label: 'Current', data:[0,0,0,0], backgroundColor:'#1D9E75' }]
    },
    options: { responsive:true, animation:false }
  });
}

export function updateCharts(data) {
  const time = new Date().toLocaleTimeString();
  history.labels.push(time);
  history.cpu.push(data.server.cpuUsage);
  history.temp.push(data.weather.temp);
  history.sales.push(data.business.salesToday);

  if (history.labels.length > 20) {    // keep last 20 points only
    history.labels.shift();
    history.cpu.shift();
    history.temp.shift();
    history.sales.shift();
  }

  trendChart.update();

  kpiChart.data.datasets[0].data = [
    data.business.salesToday,
    data.business.newOrders,
    data.business.pendingTasks,
    data.business.teamOnline
  ];
  kpiChart.update();
}
import { askGemini } from './gemini.js';

let currentData = null;

export function setData(data) { currentData = data; }

export function initChat() {
  const input = document.getElementById('chat-input');
  const btn   = document.getElementById('chat-send');

  btn.addEventListener('click', sendMessage);
  input.addEventListener('keydown', e => { if (e.key === 'Enter') sendMessage(); });

  // Suggested starter questions
  document.querySelectorAll('.quick-q').forEach(btn => {
    btn.addEventListener('click', () => {
      document.getElementById('chat-input').value = btn.textContent;
      sendMessage();
    });
  });
}

async function sendMessage() {
  const input = document.getElementById('chat-input');
  const msg   = input.value.trim();
  if (!msg || !currentData) return;

  addBubble(msg, 'user');
  input.value = '';
  addBubble('Thinking...', 'ai', 'thinking');

  try {
    const reply = await askGemini(msg, currentData);
    document.getElementById('thinking').remove();
    addBubble(reply, 'ai');
  } catch(e) {
    document.getElementById('thinking').remove();
    addBubble('Error reaching Gemini. Check your API key.', 'ai');
  }
}

function addBubble(text, role, id='') {
  const box   = document.getElementById('chat-messages');
  const el    = document.createElement('div');
  el.className = `bubble ${role}`;
  if (id) el.id = id;
  el.textContent = text;
  box.appendChild(el);
  box.scrollTop = box.scrollHeight;
}