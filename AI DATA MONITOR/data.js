export async function fetchAllData() {
  const [weather, crypto, server, business] = await Promise.all([
    fetchWeather(),
    fetchCrypto(),
    fetchServerStats(),
    fetchBusinessMetrics()
  ]);
  return { weather, crypto, server, business, timestamp: new Date() };
}

async function fetchWeather() {
  const city = 'Chennai';
  const res = await fetch(
    `https://api.open-meteo.com/v1/forecast?latitude=13.08&longitude=80.27¤t=temperature_2m,relative_humidity_2m,wind_speed_10m`
  );
  const d = await res.json();
  return {
    temp:     d.current.temperature_2m,
    humidity: d.current.relative_humidity_2m,
    wind:     d.current.wind_speed_10m
  };
}

async function fetchCrypto() {
  const res = await fetch(
    'https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,ethereum&vs_currencies=usd&include_24hr_change=true'
  );
  const d = await res.json();
  return {
    btc:       d.bitcoin.usd,
    btcChange: d.bitcoin.usd_24h_change.toFixed(2),
    eth:       d.ethereum.usd,
    ethChange: d.ethereum.usd_24h_change.toFixed(2)
  };
}

function fetchServerStats() {
  return {                      // simulate internal server data
    cpuUsage:    Math.floor(Math.random() * 40 + 30),
    memoryUsed:  Math.floor(Math.random() * 20 + 60),
    activeUsers: Math.floor(Math.random() * 100 + 200),
    errorRate:   (Math.random() * 2).toFixed(2)
  };
}

function fetchBusinessMetrics() {
  return {                      // replace with your real DB / API
    salesToday:  Math.floor(Math.random() * 5000 + 20000),
    newOrders:   Math.floor(Math.random() * 50 + 80),
    pendingTasks:Math.floor(Math.random() * 30 + 10),
    teamOnline:  Math.floor(Math.random() * 20 + 30)
  };
}