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
// Other names people will type
const ALSO = {
  'p!nk': ['pink'], '2pac': ['tupac', 'tupac shakur'], 'the notorious b.i.g.': ['biggie', 'biggie smalls', 'notorious big'], 'daryl hall & john oates': ['hall and oates'],
  'twenty one pilots': ['21 pilots'], 'blink-182': ['blink'], '4 non blondes': ['four non blondes'], 'huntr/x': ['huntrix', 'kpop demon hunters'], 'silk sonic': ['bruno mars'], 'mgk': ['machine gun kelly'],
  'creedence clearwater revival': ['ccr', 'creedence'], 'guns n\' roses': ['guns and roses', 'gnr'], 'red hot chili peppers': ['rhcp', 'chili peppers'], 'elvis presley': ['elvis'],
  'rage against the machine': ['ratm'], 'led zeppelin': ['zeppelin', 'led zep'], 'ac/dc': ['ac dc'], 'usher': ['usher raymond'], 'thnks fr th mmrs': ['thanks for the memories'],
};
const also = s => (ALSO[plain(s)] || []).map(squash);
function judge(text, track) {
  const whole = squash(text).slice(0, 120);
  const pieces = [whole, ...String(text).slice(0, 120).split(/\s+(?:by|-|–)\s+/i).map(squash)];
  let song = 0, artist = 0;
  const titles = [...titleForms(track.title), ...also(track.title)];
  const artists = [...new Set([track.artist, ...(track.others || [])].flatMap(a => [...artistForms(a), ...also(a)]))];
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
// Looks only at the extra bits, such as "(Live)" or "- Remix", so "Live and Let Die" is fine
const NOT_ORIGINAL = /karaoke|tribute|cover version|made famous|originally performed|instrumental|\blive\b|remix|sped up|slowed|lullaby|8.?bit/i;
const fromApple = r => ({
  title: r.trackName, artist: r.artistName, clip: r.previewUrl, link: r.trackViewUrl, store: 'Apple Music',
  art: (r.artworkUrl100 || '').replace('100x100', '400x400'),
});
const fromDeezer = r => ({
  title: r.title, artist: r.artist.name, clip: r.preview, link: r.link, store: 'Deezer', art: r.album?.cover_big || '',
});
const extras = s => (String(s).match(/[([][^)\]]*[)\]]|\s-\s.*$/g) || []).join(' ');
const altered = t => NOT_ORIGINAL.test(extras(t.title)) || /karaoke|tribute/i.test(t.title + t.artist);
const featured = t => [t.artist, ...[...String(t.title).matchAll(/[([](?:feat\.?|ft\.?|with)\s+([^)\]]+)/gi)].map(m => m[1])];
const usable = t => /^https:/.test(t.clip || '') && t.title && t.artist;
const sources = {
  apple: async (term, limit, by) => (await getJSON(`https://itunes.apple.com/search?media=music&entity=song&country=${STORE}&limit=${limit}` +
    (by ? '&attribute=artistTerm' : '') + `&term=${encodeURIComponent(term)}`)).results.map(fromApple).filter(usable),
  deezer: async (term, limit) => ((await getJSON(`https://api.deezer.com/search?limit=${limit}&q=${encodeURIComponent(term)}`)).data || [])
    .map(fromDeezer).filter(usable),
};
const sameArtist = (found, wanted) => {
  const f = squash(found), forms = [squash(wanted), ...also(wanted), ...squash(wanted).split(' and ')];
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
      const hit = hits.find(t => !altered(t)) || (NOT_ORIGINAL.test(extras(song.title)) && hits[0]) || null;
      if (hit) {
        const track = { ...hit, title: song.title, artist: song.artist, others: featured(hit) };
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
      const hits = (await sources[source](name, 100, true)).filter(t => {
        const k = squash(bare(t.title));
        if (!sameArtist(t.artist, name) || altered(t) || seen.has(k)) return false;
        return seen.add(k);
      })
        .slice(0, 35).map(t => ({ ...t, others: featured(t), title: bare(t.title).trim() }));
      if (hits.length) return source === 'apple' ? keep(key, hits) : hits;
    } catch (e) { console.warn(`${source}: ${e.message}`); }
  }
  return [];
}

/* ---------- rooms ---------- */
const rooms = new Map();
// Songs from any of the chosen decades that are also in any of the chosen genres
const matching = ({ years, genres }) => SONGS.songs.filter(s => (!years.length || years.includes(s.year)) && (!genres.length || s.genres.some(g => genres.includes(g))));
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = crypto.randomInt(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const songKey = s => squash(bare(s.title)) + '|' + squash(s.artist);
const mark = s => crypto.createHash('sha1').update(songKey(s)).digest('hex').slice(0, 8); // short fingerprint, so phones can remember what they've heard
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
  const p = { id: crypto.randomBytes(4).toString('hex'), token: crypto.randomBytes(16).toString('hex'), name: n, score: 0, now: fresh(), stream: null, away: Date.now(), last: 0, talked: 0 };
  room.players.set(p.token, p);
  return p;
}
/* ---------- trash talk ---------- */
const TAUNTS = ['Too easy.', 'Enjoy last place.', 'My grandma knew that one.', 'Are you even listening?', 'Turn your volume up.', 'Embarrassing.', "I'm just warming up.", 'Clean your ears out.',
  'Was that a guess or a cry for help?', 'You peaked in round one.', 'Sit down.', 'Did you fall asleep?', 'Stick to podcasts.', 'I can smell the panic.', 'Lucky guess.', 'Remember this moment.'];
const event = (p, name, data) => p.stream && p.stream.write(`event: ${name}\ndata: ${JSON.stringify(data)}\n\n`);
function post(room, m) { room.chat.push(m); room.chat = room.chat.slice(-40); for (const p of room.players.values()) event(p, 'talk', m); }
function say(room, me, b) {
  if (Date.now() - me.talked < 1200) throw fail(429, 'Easy. One burn at a time.');
  const quick = TAUNTS[b.taunt], text = quick || String(b.text || '').replace(/\s+/g, ' ').trim().slice(0, 140);
  if (!text) return {};
  me.talked = Date.now();
  const to = [...room.players.values()].find(p => p.id === b.to && p !== me);
  const m = { id: ++room.talks, from: me.id, name: me.name, to: to ? to.id : '', toName: to ? to.name : '', text };
  // Typed messages wait for the reveal, so nobody can give the answer away
  const wait = !quick && (room.phase === 'play' || room.phase === 'countdown');
  if (wait) room.held.push(m); else post(room, m);
  return { wait };
}
const online = room => [...room.players.values()].filter(p => p.stream);

function view(room, me) {
  const t = room.track, open = room.phase === 'reveal';
  return {
    code: room.code, you: me.id, host: room.host, phase: room.phase, left: Math.max(0, room.ends - Date.now()), total: room.total,
    round: room.round, settings: room.settings, years: SONGS.years, genres: SONGS.genres, matches: matching(room.settings).length, rounds: room.rounds, clips: CLIPS, answer_time: ANSWER, error: room.error,
    players: [...room.players.values()].map(p => ({
      id: p.id, name: p.name, score: p.score, on: !!p.stream, song: p.now.song > 0, artist: p.now.artist > 0, gain: p.now.song + p.now.artist,
    })),
    mine: me.now,
    clip: ['countdown', 'play', 'reveal'].includes(room.phase) && t ? t.clip : null,
    options: room.phase === 'play' && room.settings.mode === 'choice' ? room.options : null,
    answer: open && t ? { title: t.title, artist: t.artist, art: t.art, link: t.link, store: t.store, mark: mark(t) } : null,
  };
}
const push = (room, p) => p.stream && p.stream.write(`data: ${JSON.stringify(view(room, p))}\n\n`);
const sync = room => { for (const p of room.players.values()) push(room, p); };

function phase(room, name, ms, then) {
  clearTimeout(room.timer);
  room.phase = name; room.total = ms; room.ends = Date.now() + ms;
  if (then) room.timer = setTimeout(then, ms);
  sync(room);
  if (name !== 'play' && name !== 'countdown') for (const m of room.held.splice(0)) post(room, m);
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
  const { artists, rounds } = room.settings;
  let pool = [];
  if (artists.length) {
    const found = await Promise.all(artists.map(songsBy));
    if (room.game !== game) return;
    const none = artists.filter((_, i) => !found[i].length);
    if (none.length) return toLobby(room, `No clips found for ${none.join(', ')}. Check the spelling or remove them.`);
    pool = found.flat();
  } else pool = matching(room.settings);
  const unique = [...new Map(pool.map(s => [songKey(s), s])).values()];
  if (!unique.length) return toLobby(room, 'No songs match those choices. Add another decade or genre.');
  room.rounds = Math.min(rounds, unique.length);
  room.pool = unique;
  // New songs first, then anything already heard, longest ago first
  const when = new Map([...room.heard].map((m, i) => [m, i]));
  const order = shuffle(unique).map(s => ({ s, at: when.get(mark(s)) ?? -1 })).sort((a, b) => a.at - b.at);
  room.queue = order.map(o => o.s);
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
  if (room.round >= room.rounds) return phase(room, 'final', 0);
  if (!room.ready.length) {
    if (room.phase !== 'loading') phase(room, 'loading', 0);
    while (room.stocking) await room.stocking; // may belong to a game that was stopped
    await stock(room, game);
    if (room.game !== game) return;
  }
  if (!room.ready.length)
    return room.round ? phase(room, 'final', 0) : toLobby(room, "Couldn't reach the music service. Wait a minute and try again.");
  room.track = room.ready.shift();
  room.round++; remember(room, [mark(room.track)]);
  for (const p of room.players.values()) p.now = fresh();
  if (room.settings.mode === 'choice') room.options = makeOptions(room);
  phase(room, 'countdown', COUNTDOWN, () => phase(room, 'play', (room.settings.seconds + ANSWER) * 1000, () => reveal(room)));
}
function remember(room, marks) { for (const m of marks) { room.heard.delete(m); room.heard.add(m); } }
function makeOptions(room) {
  const t = room.track, everyone = SONGS.songs;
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
  if (room.round < room.rounds) stock(room, game);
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
  // An empty list means any
  for (const k of ['years', 'genres']) if (Array.isArray(s[k])) now[k] = SONGS[k].filter(x => s[k].includes(x));
  if (typeof s.artists === 'string') now.artists = [...new Set(s.artists.split(/[,\n;]/).map(a => a.trim().slice(0, 40)).filter(a => squash(a)))].slice(0, 8);
  if ([5, 10, 15, 20].includes(s.rounds)) now.rounds = s.rounds;
  if (CLIPS.includes(s.seconds)) now.seconds = s.seconds;
  if (['type', 'choice'].includes(s.mode)) now.mode = s.mode;
}
function act(b) {
  if (b.action === 'create') {
    if (rooms.size >= MAX_ROOMS) throw fail(503, 'All rooms are in use. Try again shortly.');
    const room = { code: newCode(), players: new Map(), host: null, phase: 'lobby', ends: 0, total: 0, round: 0, rounds: 0, game: 0, error: '', heard: new Set(), ready: [], queue: [], pool: [], track: null, chat: [], held: [], talks: 0,
      settings: { years: [], genres: [], artists: [], rounds: 10, seconds: 10, mode: 'type' } };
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
    case 'say': return say(room, me, b);
    case 'leave': drop(room, me); return {};
    case 'kick': { hostOnly(); const p = [...room.players.values()].find(p => p.id === b.id); if (p && p !== me) drop(room, p); return {}; }
    case 'settings': hostOnly(); if (room.phase === 'lobby') { applySettings(room, b.settings || {}); room.error = ''; sync(room); } return {};
    case 'start': hostOnly(); if (room.phase === 'lobby') { applySettings(room, b.settings || {});
      if (Array.isArray(b.heard)) { const now = [...room.heard]; remember(room, b.heard.slice(-800).filter(m => /^[0-9a-f]{8}$/.test(m))); remember(room, now); }
      startGame(room); } return {};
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
    event(me, 'talks', { taunts: TAUNTS, chat: room.chat });
    res.on('close', () => { if (me.stream === res) { me.stream = null; me.away = Date.now(); sync(room); } });
    return sync(room);
  }
  if (req.method === 'POST' && url.pathname === '/api') {
    let body = '';
    req.setEncoding('utf8');
    req.on('data', d => { body += d; if (body.length > 15000) req.destroy(); });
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
