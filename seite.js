{ const g = i => document.getElementById(i), e = n => n.toLocaleString('de-DE', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 });
  const r = () => { const w = +g('w').value, n = +g('n').value, q = +g('q').value, v = w * n * q / 100; g('wo').textContent = e(w); g('no').textContent = n; g('qo').textContent = q + ' %'; g('s').textContent = e(v); const m = Math.max(v, 9.99); g('b1').style.width = v / m * 100 + '%'; g('b2').style.width = 9.99 / m * 100 + '%'; };
  for (const i of ['w', 'n', 'q']) g(i).addEventListener('input', r); r(); }
{ const g = i => document.getElementById(i), ruhig = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const G = { sanitaer: ['Muster Sanitär', 'Bei uns läuft Wasser unter der Spüle raus!', 'Das ist dringend. Können Sie den Haupthahn zudrehen? Und wie ist Ihre Adresse?', 'Hahn ist zu. Birkenweg 4, Lindner.', 'Danke, Frau Lindner. Ich melde das sofort. Sie bekommen schnell einen Rückruf.', 'Dringend: Rohrbruch, Lindner, Birkenweg 4'],
    auto: ['Muster Automobile', 'Ist der blaue Kombi noch da?', 'Das klärt mein Chef sicher mit Ihnen. Möchten Sie gleich einen Termin zur Probefahrt?', 'Ja, am Samstag, wenn das geht.', 'Samstag um 10 Uhr ist frei. Ich trage Sie ein. Wie ist Ihr Name?', 'Probefahrt Samstag 10 Uhr, blauer Kombi'],
    maler: ['Muster Malerbetrieb', 'Ich brauche ein Angebot für drei Zimmer.', 'Gern. Wie groß sind die Zimmer ungefähr, und wo ist die Wohnung?', 'Etwa 60 Quadratmeter, Am Anger 11.', 'Donnerstag um 14 Uhr wäre frei für das Aufmaß. Passt das?', 'Aufmaß Donnerstag 14 Uhr, 3 Zimmer, Am Anger 11'],
    friseur: ['Muster Friseur', 'Haben Sie morgen noch was frei? Waschen und schneiden.', 'Morgen um 11 oder um 15 Uhr. Was passt Ihnen besser?', 'Um 15 Uhr.', 'Ist eingetragen. Auf welchen Namen?', 'Morgen 15 Uhr, waschen und schneiden'] };
  let lauf = 0, zeilen = [];
  const zeile = (k, t) => { const p = document.createElement('p'); p.className = k; p.textContent = t; g('verlauf').append(p); g('verlauf').scrollTop = 1e5; };
  const spiel = async sofort => { const n = ++lauf, d = G[g('art').value], name = g('betrieb').value.trim() || d[0]; self.speechSynthesis?.cancel(); g('kopfname').textContent = name; g('verlauf').replaceChildren();
    zeilen = [['ki', `Guten Tag, hier ist der KI-Assistent von ${name}. Worum geht es?`], ['er', d[1]], ['ki', d[2]], ['er', d[3]], ['ki', d[4]], ['zettel', 'In der App: ' + d[5]]];
    for (const [k, t] of zeilen) { if (n !== lauf) return; zeile(k, t); if (!sofort && !ruhig) await new Promise(r => setTimeout(r, 900)); } if (sofort) g('verlauf').scrollTop = 0; };
  g('probe').addEventListener('submit', e => { e.preventDefault(); spiel(); g('verlauf').scrollIntoView({ block: 'center', behavior: ruhig ? 'auto' : 'smooth' }); });
  g('art').addEventListener('change', () => spiel());
  if (!self.speechSynthesis) g('hoeren').hidden = true;
  g('hoeren').addEventListener('click', () => { const s = speechSynthesis; if (s.speaking) { s.cancel(); return; } for (const [k, t] of zeilen.slice(0, 5)) { const u = new SpeechSynthesisUtterance(t); u.lang = 'de-DE'; u.pitch = k === 'ki' ? 1.05 : .8; u.rate = 1.05; const v = s.getVoices().find(x => x.lang.startsWith('de')); if (v) u.voice = v; s.speak(u); } });
  spiel(true); }
