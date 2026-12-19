// Chamado todo dia pela Vercel (cron em vercel.json).
// Faz uma consulta leve ao banco para o Supabase gratuito não pausar o projeto por falta de uso.
const fs = require('fs');
const path = require('path');

module.exports = async (req, res) => {
  try {
    const cfg = fs.readFileSync(path.join(process.cwd(), 'assets', 'config.js'), 'utf8');
    const url = cfg.match(/url: '([^']+)'/)[1];
    const key = cfg.match(/key: '([^']+)'/)[1];
    const r = await fetch(`${url}/rest/v1/rpc/spin_aulas_abertas`, {
      method: 'POST',
      headers: { apikey: key, Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
      body: '{}'
    });
    const aulas = r.ok ? (await r.json()).length : null;
    res.status(r.ok ? 200 : 502).json({ ok: r.ok, status: r.status, aulas_abertas: aulas, em: new Date().toISOString() });
  } catch (e) {
    res.status(500).json({ ok: false, erro: String(e) });
  }
};
