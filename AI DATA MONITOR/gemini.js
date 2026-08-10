import CONFIG from './config.js';

export async function askGemini(userMessage, currentData) {
  const dataContext = `
Current organisation data snapshot (${new Date().toLocaleTimeString()}):

WEATHER:    ${currentData.weather.temp}°C, humidity ${currentData.weather.humidity}%, wind ${currentData.weather.wind} km/h
CRYPTO:     BTC $${currentData.crypto.btc} (${currentData.crypto.btcChange}% 24h), ETH $${currentData.crypto.eth}
SERVER:     CPU ${currentData.server.cpuUsage}%, Memory ${currentData.server.memoryUsed}%, Active users ${currentData.server.activeUsers}, Errors ${currentData.server.errorRate}%
BUSINESS:   Sales $${currentData.business.salesToday}, Orders ${currentData.business.newOrders}, Tasks ${currentData.business.pendingTasks}, Team online ${currentData.business.teamOnline}
`;

  const prompt = `You are an intelligent data analyst for ${CONFIG.ORG_NAME}.
Here is the live data:\n${dataContext}\n
User question: ${userMessage}

Answer concisely (2-4 sentences). If something looks unusual, flag it clearly.`;

  const res = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${CONFIG.GEMINI_KEY}`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] })
    }
  );

  const json = await res.json();
  return json.candidates[0].content.parts[0].text;
}