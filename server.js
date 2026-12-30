// Terry's MF Quiz: a multiplayer music trivia server. No packages needed, just Node 18 or newer.
const http = require('http');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const SONGS = require('./songs.js');

const PORT = process.env.PORT || 3000;
const STORE = /^[a-z]{2}$/i.test(process.env.STORE || '') ? process.env.STORE : 'US'; // iTunes storefront
const COUNTDOWN = 5000, REVEAL = 10000;
const CLIPS = [5, 7, 10], ANSWER = 20; // seconds of music to choose from, then seconds to answer once it stops
const MAX_PLAYERS = 20, MAX_ROOMS = 500;
const page = () => fs.readFileSync(path.join(__dirname, 'index.html'));

/* ---------- matching guesses ---------- */
const plain = s => String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const squash = s => plain(s)
  .replace(/&/g, ' and ').replace(/['’‘`.]/g, '').replace(/[^\p{L}\p{N}]+/gu, ' ').trim()
  .replace(/^(the|a) (?=\S)/, '');
// Drops "(feat. X)", "[Remastered]" and " - 2011 Remaster" from a title
const bare = s => {
  const t = String(s).replace(/[([][^)\]]*[)\]]/g, ' ').replace(/\s-\s.*$/, ' ').replace(/\sfeat\.?\s.*$/i, ' ');
  return squash(t) ? t : String(s);
};
function distance(a, b) {
  let row = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const next = [i];
    for (let j = 1; j <= b.length; j++)
      next[j] = Math.min(next[j - 1] + 1, row[j] + 1, row[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    row = next;
  }
  return row[b.length];
}
// 2 = right, 1 = close, 0 = wrong
function compare(guess, target) {
  const g = guess.replace(/ /g, ''), t = target.replace(/ /g, '');
  if (!g || !t) return 0;
  if (g === t) return 2;
  const d = distance(g, t), allow = t.length < 5 ? 0 : Math.min(3, Math.floor(t.length / 5));
  return d <= allow ? 2 : t.length >= 5 && d <= allow + 2 ? 1 : 0;
}
const best = (guess, targets) => Math.max(0, ...targets.map(t => compare(guess, t)));
const titleForms = t => [...new Set([squash(t), squash(bare(t))])];
function artistForms(a) {
  const out = new Set([squash(a)]);
  for (const part of String(a).split(/\s*(?:,|&|\bfeat\.?|\bfeaturing\b|\bwith\b|\bx\b)\s*/i)) if (squash(part).length > 2) out.add(squash(part));
  const words = squash(a).split(' ');
  if (words.length === 2 && words[1].length >= 5) out.add(words[1]); // "Springsteen"
  return [...out];
}
function judge(text, track) {
  const whole = squash(text).slice(0, 120);
  const pieces = [whole, ...String(text).slice(0, 120).split(/\s+(?:by|-|–)\s+/i).map(squash)];
  let song = 0, artist = 0;
  const titles = titleForms(track.title), artists = artistForms(track.artist);
  for (const p of pieces) { song = Math.max(song, best(p, titles)); artist = Math.max(artist, best(p, artists)); }
  // "billie jean michael jackson" or the other way round
  for (const t of titles) for (const a of artists)
    if (compare(whole, `${t} ${a}`) === 2 || compare(whole, `${a} ${t}`) === 2) song = artist = 2;
  return { song, artist };
}

/* ---------- finding clips ---------- */
const cache = new Map();
const keep = (k, v) => { if (cache.size > 3000) cache.delete(cache.keys().next().value); cache.set(k, v); return v; };
async function getJSON(url) {
  const r = await fetch(url, { signal: AbortSignal.timeout(7000) });
  if (!r.ok) throw new Error('HTTP ' + r.status);
  return r.json();
}
const NOT_ORIGINAL = /karaoke|tribute|cover version|made famous|originally performed|instrumental|\blive\b|remix|sped up|slowed|lullaby|8.?bit/i;
const fromApple = r => ({
  title: r.trackName, artist: r.artistName, clip: r.previewUrl, link: r.trackViewUrl, store: 'Apple Music',
  art: (r.artworkUrl100 || '').replace('100x100', '400x400'),
});
const fromDeezer = r => ({
  title: r.title, artist: r.artist.name, clip: r.preview, link: r.link, store: 'Deezer', art: r.album?.cover_big || '',
});
const usable = t => /^https:/.test(t.clip || '') && t.title && t.artist;
const sources = {
  apple: async (term, limit, by) => (await getJSON(`https://itunes.apple.com/search?media=music&entity=song&country=${STORE}&limit=${limit}` +
    (by ? '&attribute=artistTerm' : '') + `&term=${encodeURIComponent(term)}`)).results.map(fromApple).filter(usable),
  deezer: async (term, limit) => ((await getJSON(`https://api.deezer.com/search?limit=${limit}&q=${encodeURIComponent(term)}`)).data || [])
    .map(fromDeezer).filter(usable),
};
const sameArtist = (found, wanted) => {
  const f = squash(found), forms = [squash(wanted), ...squash(wanted).split(' and ')];
  return forms.some(w => ` ${f} `.includes(` ${w} `));
};
async function findSong(song) {
  if (song.clip) return song;
  const key = squash(song.title) + '|' + squash(song.artist);
  if (cache.has(key)) return cache.get(key);
  for (const source of ['apple', 'deezer']) {
    try {
      const hits = (await sources[source](`${bare(song.title)} ${song.artist}`, 12))
        .filter(t => sameArtist(t.artist, song.artist) && compare(squash(bare(t.title)), squash(bare(song.title))) === 2);
      const hit = hits.find(t => !NOT_ORIGINAL.test(t.title)) || null;
      if (hit) {
        const track = { ...hit, title: song.title, artist: song.artist };
        // Deezer clip links expire, so only Apple's are remembered
        return source === 'apple' ? keep(key, track) : track;
      }
    } catch (e) { console.warn(`${source}: ${e.message}`); }
  }
  return null;
}
async function songsBy(name) {
  const key = 'artist|' + squash(name);
  if (cache.has(key)) return cache.get(key);
  for (const source of ['apple', 'deezer']) {
    try {
      const seen = new Set();
      const hits = (await sources[source](name, 50, true)).filter(t => {
        const k = squash(bare(t.title));
        if (!sameArtist(t.artist, name) || NOT_ORIGINAL.test(t.title) || seen.has(k)) return false;
        return seen.add(k);
      }).slice(0, 20).map(t => ({ ...t, title: bare(t.title).trim() }));
      if (hits.length) return source === 'apple' ? keep(key, hits) : hits;
    } catch (e) { console.warn(`${source}: ${e.message}`); }
  }
  return [];
}

/* ---------- rooms ---------- */
const rooms = new Map();
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = crypto.randomInt(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const songKey = s => squash(bare(s.title)) + '|' + squash(s.artist);
function newCode() {
  const abc = 'ABCDEFGHJKMNPQRSTUVWXYZ';
  let c; do { c = Array.from({ length: 4 }, () => abc[crypto.randomInt(abc.length)]).join(''); } while (rooms.has(c));
  return c;
}
const fresh = () => ({ song: 0, artist: 0, songPick: null, artistPick: null });
function addPlayer(room, name) {
  name = String(name || '').replace(/\s+/g, ' ').trim().slice(0, 16) || 'Player';
  const taken = new Set([...room.players.values()].map(p => p.name.toLowerCase()));
  let n = name, i = 2; while (taken.has(n.toLowerCase())) n = `${name.slice(0, 13)} ${i++}`;
  const p = { id: crypto.randomBytes(4).toString('hex'), token: crypto.randomBytes(16).toString('hex'), name: n, score: 0, now: fresh(), stream: null, away: Date.now(), last: 0 };
  room.players.set(p.token, p);
  return p;
}
const online = room => [...room.players.values()].filter(p => p.stream);

function view(room, me) {
  const t = room.track, open = room.phase === 'reveal';
  return {
    code: room.code, you: me.id, host: room.host, phase: room.phase, left: Math.max(0, room.ends - Date.now()), total: room.total,
    round: room.round, settings: room.settings, categories: Object.keys(SONGS), clips: CLIPS, answer_time: ANSWER, error: room.error,
    players: [...room.players.values()].map(p => ({
      id: p.id, name: p.name, score: p.score, on: !!p.stream, song: p.now.song > 0, artist: p.now.artist > 0, gain: p.now.song + p.now.artist,
    })),
    mine: me.now,
    clip: ['countdown', 'play', 'reveal'].includes(room.phase) && t ? t.clip : null,
    options: room.phase === 'play' && room.settings.mode === 'choice' ? room.options : null,
    answer: open && t ? { title: t.title, artist: t.artist, art: t.art, link: t.link, store: t.store } : null,
  };
}
const push = (room, p) => p.stream && p.stream.write(`data: ${JSON.stringify(view(room, p))}\n\n`);
const sync = room => { for (const p of room.players.values()) push(room, p); };

function phase(room, name, ms, then) {
  clearTimeout(room.timer);
  room.phase = name; room.total = ms; room.ends = Date.now() + ms;
  if (then) room.timer = setTimeout(then, ms);
  sync(room);
}
function toLobby(room, error = '') {
  room.game++; room.track = null; room.round = 0; room.error = error;
  for (const p of [...room.players.values()]) { p.score = 0; p.now = fresh(); }
  phase(room, 'lobby', 0);
}
async function startGame(room) {
  const game = ++room.game;
  room.error = ''; room.round = 0; room.ready = []; room.track = null; room.misses = 0;
  for (const p of room.players.values()) { p.score = 0; p.now = fresh(); }
  phase(room, 'loading', 0);
  const { artists, categories, rounds } = room.settings;
  let pool = [];
  if (artists.length) {
    const found = await Promise.all(artists.map(songsBy));
    if (room.game !== game) return;
    const none = artists.filter((_, i) => !found[i].length);
    if (none.length) return toLobby(room, `No clips found for ${none.join(', ')}. Check the spelling or remove them.`);
    pool = found.flat();
  } else pool = categories.flatMap(c => SONGS[c]);
  const unique = [...new Map(pool.map(s => [songKey(s), s])).values()];
  if (unique.length < rounds) return toLobby(room, `Only ${unique.length} songs found. Add another artist or play fewer rounds.`);
  room.pool = unique;
  // Songs this room has already heard go to the back of the line
  const order = shuffle(unique);
  room.queue = [...order.filter(s => !room.heard.has(songKey(s))), ...order.filter(s => room.heard.has(songKey(s)))];
  nextRound(room, game);
}
// Keeps one song looked up ahead of time, so rounds start promptly and lookups stay slow and steady
function stock(room, game) {
  return room.stocking ||= (async () => {
    while (room.game === game && room.ready.length < 1 && room.queue.length && room.misses < 6) {
      const t = await findSong(room.queue.shift());
      if (room.game !== game) break;
      if (t) { room.ready.push(t); room.misses = 0; } else room.misses++;
    }
  })().finally(() => { room.stocking = null; });
}
async function nextRound(room, game) {
  if (room.game !== game) return;
  if (room.round >= room.settings.rounds) return phase(room, 'final', 0);
  if (!room.ready.length) {
    if (room.phase !== 'loading') phase(room, 'loading', 0);
    while (room.stocking) await room.stocking; // may belong to a game that was stopped
    await stock(room, game);
    if (room.game !== game) return;
  }
  if (!room.ready.length)
    return room.round ? phase(room, 'final', 0) : toLobby(room, "Couldn't reach the music service. Wait a minute and try again.");
  room.track = room.ready.shift();
  room.round++; room.heard.add(songKey(room.track));
  for (const p of room.players.values()) p.now = fresh();
  if (room.settings.mode === 'choice') room.options = makeOptions(room);
  phase(room, 'countdown', COUNTDOWN, () => phase(room, 'play', (room.settings.seconds + ANSWER) * 1000, () => reveal(room)));
}
function makeOptions(room) {
  const t = room.track, everyone = Object.values(SONGS).flat();
  const pick = (field, right) => {
    const out = [right], has = v => out.some(o => squash(o) === squash(v) || (field === 'artist' && sameArtist(o, v)));
    for (const s of [...shuffle(room.pool), ...shuffle(everyone)]) {
      if (out.length === 4) break;
      if (field === 'title' && s.artist !== t.artist && squash(s.title) === squash(t.title)) continue;
      if (!has(s[field])) out.push(s[field]);
    }
    return shuffle(out);
  };
  return { song: pick('title', t.title), artist: pick('artist', t.artist) };
}
function reveal(room) {
  const game = room.game;
  for (const p of room.players.values()) p.score += p.now.song + p.now.artist;
  phase(room, 'reveal', REVEAL, () => nextRound(room, game));
  if (room.round < room.settings.rounds) stock(room, game);
}
const finished = (room, p) => room.settings.mode === 'choice' ? p.now.songPick !== null && p.now.artistPick !== null : p.now.song && p.now.artist;
function checkAllDone(room) {
  const here = online(room);
  if (room.phase === 'play' && here.length && here.every(p => finished(room, p))) reveal(room);
}
const POINTS = 1; // for the song, and again for the artist, however long it takes

function passHost(room) {
  const h = [...room.players.values()].find(p => p.id === room.host);
  if (h && (h.stream || Date.now() - h.away < 20000)) return false;
  const next = online(room)[0];
  if (!next || next.id === room.host) return false;
  room.host = next.id; return true;
}
function drop(room, p) {
  room.players.delete(p.token);
  if (p.stream) p.stream.end();
  p.stream = null; p.away = 0;
  passHost(room); sync(room); checkAllDone(room);
}
setInterval(() => {
  for (const room of rooms.values()) {
    for (const p of room.players.values()) if (p.stream) p.stream.write(': hi\n\n');
    if (online(room).length) {
      room.empty = 0;
      let changed = passHost(room);
      if (room.phase === 'lobby') for (const p of [...room.players.values()])
        if (!p.stream && Date.now() - p.away > 60000) { room.players.delete(p.token); changed = true; }
      if (changed) sync(room);
      checkAllDone(room);
    } else if (!room.empty) room.empty = Date.now();
    else if (Date.now() - room.empty > 10 * 60000) { room.game++; clearTimeout(room.timer); rooms.delete(room.code); }
  }
}, 10000).unref();

/* ---------- what players can do ---------- */
const fail = (status, message) => Object.assign(new Error(message), { status });
function applySettings(room, s) {
  const now = room.settings;
  if (Array.isArray(s.categories)) { const c = s.categories.filter(x => Object.hasOwn(SONGS, x)); if (c.length) now.categories = [...new Set(c)]; }
  if (typeof s.artists === 'string') now.artists = [...new Set(s.artists.split(/[,\n;]/).map(a => a.trim().slice(0, 40)).filter(a => squash(a)))].slice(0, 8);
  if ([5, 10, 15, 20].includes(s.rounds)) now.rounds = s.rounds;
  if (CLIPS.includes(s.seconds)) now.seconds = s.seconds;
  if (['type', 'choice'].includes(s.mode)) now.mode = s.mode;
}
function act(b) {
  if (b.action === 'create') {
    if (rooms.size >= MAX_ROOMS) throw fail(503, 'All rooms are in use. Try again shortly.');
    const room = { code: newCode(), players: new Map(), host: null, phase: 'lobby', ends: 0, total: 0, round: 0, game: 0, error: '', heard: new Set(), ready: [], queue: [], pool: [], track: null,
      settings: { categories: ['80s', '90s', '2000s', '2010s'], artists: [], rounds: 10, seconds: 10, mode: 'type' } };
    rooms.set(room.code, room);
    const p = addPlayer(room, b.name); room.host = p.id;
    return { code: room.code, token: p.token };
  }
  const room = rooms.get(String(b.code || '').toUpperCase().trim());
  if (!room) throw fail(404, "No room with that code. Check it with whoever's hosting.");
  if (b.action === 'join') {
    if (room.players.size >= MAX_PLAYERS) throw fail(403, 'That room is full.');
    const p = addPlayer(room, b.name); sync(room);
    return { code: room.code, token: p.token };
  }
  const me = room.players.get(String(b.token));
  if (!me) throw fail(404, "You're no longer in that room.");
  const hostOnly = () => { if (me.id !== room.host) throw fail(403, 'Only the host can do that.'); };
  switch (b.action) {
    case 'ping': return {};
    case 'leave': drop(room, me); return {};
    case 'kick': { hostOnly(); const p = [...room.players.values()].find(p => p.id === b.id); if (p && p !== me) drop(room, p); return {}; }
    case 'settings': hostOnly(); if (room.phase === 'lobby') { applySettings(room, b.settings || {}); room.error = ''; sync(room); } return {};
    case 'start': hostOnly(); if (room.phase === 'lobby') { applySettings(room, b.settings || {}); startGame(room); } return {};
    case 'skip': hostOnly(); if (b.round === room.round) { if (room.phase === 'play') reveal(room); else if (room.phase === 'reveal') nextRound(room, room.game); } return {};
    case 'lobby': hostOnly(); if (room.phase !== 'lobby') toLobby(room); return {};
    case 'guess': {
      if (room.phase !== 'play' || room.settings.mode !== 'type' || b.round !== room.round) return { late: true };
      if (Date.now() - me.last < 300) return { slow: true };
      me.last = Date.now();
      const r = judge(b.text || '', room.track), hit = { song: r.song === 2 && !me.now.song, artist: r.artist === 2 && !me.now.artist };
      if (hit.song) me.now.song = POINTS;
      if (hit.artist) me.now.artist = POINTS;
      if (hit.song || hit.artist) { sync(room); checkAllDone(room); }
      return { ...hit, close: !hit.song && !hit.artist && ((r.song === 1 && !me.now.song) || (r.artist === 1 && !me.now.artist)) };
    }
    case 'pick': {
      const kind = b.kind === 'artist' ? 'artist' : 'song';
      if (room.phase !== 'play' || room.settings.mode !== 'choice' || b.round !== room.round || me.now[kind + 'Pick'] !== null) return {};
      const value = room.options[kind][b.index]; if (value === undefined) return {};
      me.now[kind + 'Pick'] = value;
      if (value === room.track[kind === 'song' ? 'title' : 'artist']) me.now[kind] = POINTS;
      sync(room); checkAllDone(room); return {};
    }
  }
  throw fail(400, 'Unknown action.');
}

/* ---------- web server ---------- */
const server = http.createServer((req, res) => {
  let url; try { url = new URL('http://x' + req.url); } catch { res.writeHead(400); return res.end(); }
  res.setHeader('X-Content-Type-Options', 'nosniff'); res.setHeader('X-Frame-Options', 'DENY');
  const json = (status, body) => { res.writeHead(status, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' }); res.end(JSON.stringify(body)); };
  if (req.method === 'GET' && url.pathname === '/') {
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-cache', 'Referrer-Policy': 'no-referrer' });
    return res.end(page());
  }
  if (req.method === 'GET' && url.pathname === '/events') {
    const room = rooms.get(url.searchParams.get('code')), me = room?.players.get(url.searchParams.get('token'));
    if (!me) return json(404, { error: 'gone' });
    res.writeHead(200, { 'Content-Type': 'text/event-stream', 'Cache-Control': 'no-cache, no-transform', 'X-Accel-Buffering': 'no' });
    res.write('retry: 1500\n\n');
    if (me.stream) me.stream.end();
    me.stream = res; room.empty = 0;
    res.on('close', () => { if (me.stream === res) { me.stream = null; me.away = Date.now(); sync(room); } });
    return sync(room);
  }
  if (req.method === 'POST' && url.pathname === '/api') {
    let body = '';
    req.setEncoding('utf8');
    req.on('data', d => { body += d; if (body.length > 5000) req.destroy(); });
    req.on('end', () => {
      try { json(200, act(JSON.parse(body) || {})); }
      catch (e) { if (!e.status && !(e instanceof SyntaxError)) console.error(e); json(e.status || 400, { error: e.status ? e.message : 'Something went wrong. Try again.' }); }
    });
    return;
  }
  json(404, { error: 'Not found' });
});
if (require.main === module) server.listen(PORT, () => console.log(`Terry's MF Quiz is on http://localhost:${PORT}`));
module.exports = { judge, server };
