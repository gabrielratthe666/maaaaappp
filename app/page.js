"use client";
import React from 'react';

const initialGarages = [
  { id: 1, name: 'Garage ABC', city: 'Montréal', status: 'À relancer', x: 42, y: 55, contact: 'Jean Tremblay', phone: '514-555-1234', next: 'Aujourd’hui 15:00' },
  { id: 2, name: 'Auto Laval', city: 'Laval', status: 'Client', x: 36, y: 46, contact: 'Sophie Martin', phone: '450-555-2100', next: 'Demain 09:00' },
  { id: 3, name: 'Pneu Rapide', city: 'Longueuil', status: 'Prospect', x: 48, y: 64, contact: 'Marc Lefebvre', phone: '438-555-3322', next: 'Vendredi 10:30' },
  { id: 4, name: 'Carrosserie Expert', city: 'Québec', status: 'Visite', x: 72, y: 38, contact: 'Michel Dubois', phone: '418-555-7878', next: 'Lundi 08:30' },
  { id: 5, name: 'Garage Centre', city: 'Trois-Rivières', status: 'À appeler', x: 58, y: 44, contact: 'Julie Moreau', phone: '819-555-4411', next: 'Aujourd’hui 17:00' },
];

const initialEmployees = [
  { id: 1, name: 'Marc', state: 'En ligne' },
  { id: 2, name: 'Sophie', state: 'En route' },
  { id: 3, name: 'Kevin', state: 'Disponible' },
  { id: 4, name: 'Julie', state: 'En visite' },
];

const initialNotifications = [
  { id: 1, text: 'Rappel: Garage ABC dans 30 min' },
  { id: 2, text: 'Kevin a ajouté 3 pins aujourd’hui' },
  { id: 3, text: 'Nouvelle relance requise: Pneu Rapide' },
];

const initialNotes = {
  1: 'Client intéressé par une démo complète.',
  2: 'Déjà client, suivi mensuel.',
  3: 'Prospect chaud.',
  4: 'Soumission envoyée.',
  5: 'Appel à faire avant fin de journée.',
};

function statusBadge(status) {
  switch (status) {
    case 'Client':
      return { background: 'rgba(34,197,94,0.18)', color: '#9ff3b7', border: '1px solid rgba(34,197,94,0.35)' };
    case 'À relancer':
      return { background: 'rgba(249,115,22,0.18)', color: '#ffd4a3', border: '1px solid rgba(249,115,22,0.35)' };
    case 'À appeler':
      return { background: 'rgba(234,179,8,0.18)', color: '#fff0a3', border: '1px solid rgba(234,179,8,0.35)' };
    case 'Visite':
      return { background: 'rgba(59,130,246,0.18)', color: '#b8d5ff', border: '1px solid rgba(59,130,246,0.35)' };
    default:
      return { background: 'rgba(217,70,239,0.18)', color: '#f3b4ff', border: '1px solid rgba(217,70,239,0.35)' };
  }
}

function pinColor(status) {
  switch (status) {
    case 'Client': return '#33dd77';
    case 'À relancer': return '#ff9f43';
    case 'À appeler': return '#ffd84c';
    case 'Visite': return '#4da3ff';
    default: return '#d36cff';
  }
}

export default function Page() {
  const [garages, setGarages] = React.useState(initialGarages);
  const [employees] = React.useState(initialEmployees);
  const [notifications, setNotifications] = React.useState(initialNotifications);
  const [selectedId, setSelectedId] = React.useState(initialGarages[0].id);
  const [search, setSearch] = React.useState('');
  const [filter, setFilter] = React.useState('Tous');
  const [notes, setNotes] = React.useState(initialNotes);
  const [form, setForm] = React.useState({ name: '', city: '', contact: '', phone: '', status: 'Prospect' });

  React.useEffect(() => {
    try {
      const raw = localStorage.getItem('sasq-wash-crm-data-v1');
      if (!raw) return;
      const saved = JSON.parse(raw);
      if (saved.garages?.length) setGarages(saved.garages);
      if (saved.notes) setNotes(saved.notes);
      if (saved.notifications?.length) setNotifications(saved.notifications);
      if (saved.selectedId) setSelectedId(saved.selectedId);
    } catch {}
  }, []);

  React.useEffect(() => {
    try {
      localStorage.setItem('sasq-wash-crm-data-v1', JSON.stringify({ garages, notes, notifications, selectedId }));
    } catch {}
  }, [garages, notes, notifications, selectedId]);

  const filtered = garages.filter((g) => {
    const q = `${g.name} ${g.city} ${g.contact}`.toLowerCase();
    return q.includes(search.toLowerCase()) && (filter === 'Tous' || g.status === filter);
  });

  const selected = garages.find((g) => g.id === selectedId) || garages[0];

  function addGarage(e) {
    e.preventDefault();
    if (!form.name.trim()) return;
    const id = Date.now();
    const newGarage = {
      id,
      name: form.name.trim(),
      city: form.city.trim() || 'Québec',
      contact: form.contact.trim() || 'Nouveau contact',
      phone: form.phone.trim() || '---',
      status: form.status,
      next: 'À planifier',
      x: 20 + Math.round(Math.random() * 60),
      y: 25 + Math.round(Math.random() * 50),
    };
    setGarages((prev) => [newGarage, ...prev]);
    setSelectedId(id);
    setNotes((prev) => ({ ...prev, [id]: 'Nouvelle fiche créée.' }));
    setNotifications((prev) => [{ id: Date.now() + 1, text: `Nouveau garage ajouté: ${newGarage.name}` }, ...prev].slice(0, 8));
    setForm({ name: '', city: '', contact: '', phone: '', status: 'Prospect' });
  }

  function updateNote(value) {
    setNotes((prev) => ({ ...prev, [selected.id]: value }));
  }

  return (
    <main style={{ minHeight: '100vh', padding: 20, background: 'radial-gradient(circle at top, #32104f 0%, #09020e 45%, #040106 100%)' }}>
      <div style={{ maxWidth: 1500, margin: '0 auto', borderRadius: 28, overflow: 'hidden', border: '1px solid rgba(216, 180, 255, 0.18)', boxShadow: '0 20px 80px rgba(124, 58, 237, 0.22)', background: 'rgba(11, 4, 20, 0.92)' }}>
        <div style={{ display: 'flex', gap: 16, justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', padding: '18px 22px', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
          <div>
            <div style={{ fontSize: 34, fontWeight: 900, letterSpacing: 1, color: '#d69cff' }}>SASQ-WASH CRM</div>
            <div style={{ color: 'rgba(255,255,255,0.65)' }}>Carte partagée • rappels • prototype fonctionnel</div>
          </div>
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Rechercher garage, ville, contact" style={{ padding: '12px 14px', borderRadius: 14, minWidth: 250 }} />
            <select value={filter} onChange={(e) => setFilter(e.target.value)} style={{ padding: '12px 14px', borderRadius: 14 }}>
              <option>Tous</option>
              <option>Prospect</option>
              <option>À appeler</option>
              <option>À relancer</option>
              <option>Visite</option>
              <option>Client</option>
            </select>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '300px minmax(0, 1fr) 330px' }}>
          <aside style={{ padding: 18, borderRight: '1px solid rgba(255,255,255,0.08)', background: 'rgba(0,0,0,0.16)' }}>
            <form onSubmit={addGarage} style={{ display: 'grid', gap: 10, padding: 14, borderRadius: 18, background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.09)' }}>
              <div style={{ fontWeight: 800, color: '#f0caff' }}>Ajouter un garage</div>
              <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Nom du garage" style={{ padding: 10, borderRadius: 12 }} />
              <input value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} placeholder="Ville" style={{ padding: 10, borderRadius: 12 }} />
              <input value={form.contact} onChange={(e) => setForm({ ...form, contact: e.target.value })} placeholder="Contact" style={{ padding: 10, borderRadius: 12 }} />
              <input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="Téléphone" style={{ padding: 10, borderRadius: 12 }} />
              <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })} style={{ padding: 10, borderRadius: 12 }}>
                <option>Prospect</option>
                <option>À appeler</option>
                <option>À relancer</option>
                <option>Visite</option>
                <option>Client</option>
              </select>
              <button type="submit" style={{ padding: '12px 14px', borderRadius: 14, border: 0, background: 'linear-gradient(90deg, #7c3aed, #c026d3)', color: 'white', fontWeight: 800, cursor: 'pointer' }}>+ Ajouter</button>
            </form>

            <div style={{ marginTop: 20 }}>
              <div style={{ marginBottom: 10, fontSize: 13, textTransform: 'uppercase', letterSpacing: 2, color: 'rgba(255,255,255,0.55)' }}>Équipe</div>
              <div style={{ display: 'grid', gap: 10 }}>
                {employees.map((e) => (
                  <div key={e.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderRadius: 16, padding: '12px 14px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)' }}>
                    <div>
                      <div style={{ fontWeight: 700 }}>{e.name}</div>
                      <div style={{ color: 'rgba(255,255,255,0.65)', fontSize: 14 }}>{e.state}</div>
                    </div>
                    <div style={{ width: 11, height: 11, borderRadius: 999, background: '#28e27c', boxShadow: '0 0 18px #28e27c' }} />
                  </div>
                ))}
              </div>
            </div>

            <div style={{ marginTop: 20 }}>
              <div style={{ marginBottom: 10, fontSize: 13, textTransform: 'uppercase', letterSpacing: 2, color: 'rgba(255,255,255,0.55)' }}>Garages visibles</div>
              <div style={{ display: 'grid', gap: 10, maxHeight: 420, overflow: 'auto', paddingRight: 4 }}>
                {filtered.map((g) => (
                  <button key={g.id} onClick={() => setSelectedId(g.id)} style={{ textAlign: 'left', padding: '12px 14px', borderRadius: 16, cursor: 'pointer', color: 'white', background: selectedId === g.id ? 'rgba(192, 38, 211, 0.18)' : 'rgba(255,255,255,0.04)', border: selectedId === g.id ? '1px solid rgba(225, 116, 255, 0.55)' : '1px solid rgba(255,255,255,0.08)' }}>
                    <div style={{ fontWeight: 700 }}>{g.name}</div>
                    <div style={{ color: 'rgba(255,255,255,0.62)', fontSize: 14 }}>{g.city}</div>
                  </button>
                ))}
              </div>
            </div>
          </aside>

          <section style={{ padding: 18 }}>
            <div style={{ borderRadius: 22, border: '1px solid rgba(255,255,255,0.08)', padding: 14, background: 'linear-gradient(180deg, rgba(29,12,54,0.92), rgba(6,6,15,0.96))' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12, gap: 10, flexWrap: 'wrap' }}>
                <div>
                  <div style={{ fontSize: 22, fontWeight: 800 }}>Carte des clients</div>
                  <div style={{ color: 'rgba(255,255,255,0.6)' }}>Pins cliquables avec fiche détaillée</div>
                </div>
                <div style={{ padding: '8px 12px', borderRadius: 999, background: 'rgba(34,197,94,0.15)', border: '1px solid rgba(34,197,94,0.3)', color: '#98f2b2', fontSize: 14 }}>Sauvegarde locale active</div>
              </div>

              <div style={{ position: 'relative', minHeight: 560, borderRadius: 24, overflow: 'hidden', border: '1px solid rgba(255,255,255,0.08)', background: 'radial-gradient(circle at 50% 30%, rgba(168,85,247,0.25), transparent 20%), linear-gradient(180deg, #0c1020 0%, #08060f 100%)' }}>
                <div style={{ position: 'absolute', inset: 0, backgroundImage: 'linear-gradient(rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.06) 1px, transparent 1px)', backgroundSize: '34px 34px', opacity: 0.32 }} />
                <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(circle at 24% 60%, rgba(74,222,128,0.16), transparent 16%), radial-gradient(circle at 60% 30%, rgba(96,165,250,0.18), transparent 18%), radial-gradient(circle at 74% 24%, rgba(250,204,21,0.18), transparent 12%), radial-gradient(circle at 42% 48%, rgba(217,70,239,0.20), transparent 18%)' }} />

                <div style={{ position: 'absolute', left: '22%', top: '57%', fontWeight: 900, fontSize: 32, color: 'rgba(255,255,255,0.9)' }}>Montréal</div>
                <div style={{ position: 'absolute', left: '12%', top: '44%', fontWeight: 700, fontSize: 24, color: 'rgba(255,255,255,0.72)' }}>Laval</div>
                <div style={{ position: 'absolute', left: '55%', top: '38%', fontWeight: 700, fontSize: 22, color: 'rgba(255,255,255,0.72)' }}>Trois-Rivières</div>
                <div style={{ position: 'absolute', left: '73%', top: '24%', fontWeight: 700, fontSize: 26, color: 'rgba(255,255,255,0.72)' }}>Québec</div>
                <div style={{ position: 'absolute', left: '68%', top: '62%', fontWeight: 700, fontSize: 22, color: 'rgba(255,255,255,0.72)' }}>Sherbrooke</div>

                {filtered.map((g) => (
                  <button key={g.id} onClick={() => setSelectedId(g.id)} title={g.name} style={{ position: 'absolute', left: `${g.x}%`, top: `${g.y}%`, transform: 'translate(-50%, -50%)', background: 'transparent', border: 0, cursor: 'pointer' }}>
                    <div style={{ width: 22, height: 22, borderRadius: 999, background: pinColor(g.status), boxShadow: `0 0 22px ${pinColor(g.status)}`, border: '3px solid rgba(255,255,255,0.55)' }} />
                    <div style={{ width: 12, height: 12, margin: '3px auto 0', transform: 'rotate(45deg)', background: 'rgba(255,255,255,0.3)' }} />
                  </button>
                ))}

                {selected && (
                  <div style={{ position: 'absolute', left: 22, bottom: 22, width: 360, maxWidth: 'calc(100% - 44px)', borderRadius: 24, padding: 16, background: 'rgba(7, 5, 14, 0.82)', border: '1px solid rgba(216,180,255,0.28)', backdropFilter: 'blur(10px)', boxShadow: '0 20px 60px rgba(0,0,0,0.35)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 10 }}>
                      <div>
                        <div style={{ fontWeight: 900, fontSize: 28, color: '#f2c8ff' }}>{selected.name}</div>
                        <div style={{ color: 'rgba(255,255,255,0.72)' }}>{selected.city}, QC</div>
                      </div>
                      <span style={{ ...statusBadge(selected.status), padding: '8px 12px', borderRadius: 999, fontWeight: 700, fontSize: 14 }}>{selected.status}</span>
                    </div>
                    <div style={{ marginTop: 14, display: 'grid', gap: 8, fontSize: 15 }}>
                      <div><span style={{ color: 'rgba(255,255,255,0.55)' }}>Contact:</span> {selected.contact}</div>
                      <div><span style={{ color: 'rgba(255,255,255,0.55)' }}>Téléphone:</span> {selected.phone}</div>
                      <div><span style={{ color: 'rgba(255,255,255,0.55)' }}>Prochaine relance:</span> {selected.next}</div>
                    </div>
                    <textarea value={notes[selected.id] || ''} onChange={(e) => updateNote(e.target.value)} style={{ width: '100%', minHeight: 100, padding: 12, borderRadius: 16, marginTop: 14 }} />
                    <div style={{ marginTop: 10, display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 8 }}>
                      <button style={{ padding: '10px 12px', borderRadius: 14, border: 0, background: '#9b36f3', color: 'white', fontWeight: 700 }}>Appeler</button>
                      <button style={{ padding: '10px 12px', borderRadius: 14, background: 'rgba(255,255,255,0.08)', color: 'white' }}>Rappel</button>
                      <button style={{ padding: '10px 12px', borderRadius: 14, background: 'rgba(255,255,255,0.08)', color: 'white' }}>Itinéraire</button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </section>

          <aside style={{ padding: 18, borderLeft: '1px solid rgba(255,255,255,0.08)', background: 'rgba(0,0,0,0.16)' }}>
            <div style={{ padding: 16, borderRadius: 18, background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)' }}>
              <div style={{ fontSize: 24, fontWeight: 800 }}>Notifications</div>
              <div style={{ display: 'grid', gap: 10, marginTop: 14 }}>
                {notifications.map((n) => (
                  <div key={n.id} style={{ padding: '12px 14px', borderRadius: 14, background: 'rgba(192,38,211,0.12)', border: '1px solid rgba(216,180,255,0.18)' }}>{n.text}</div>
                ))}
              </div>
            </div>

            <div style={{ padding: 16, borderRadius: 18, background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)', marginTop: 16 }}>
              <div style={{ fontSize: 24, fontWeight: 800 }}>Rappels du jour</div>
              <div style={{ display: 'grid', gap: 10, marginTop: 14 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', padding: '12px 14px', borderRadius: 14, background: 'rgba(255,255,255,0.06)' }}><span>Garage ABC</span><span>10:00</span></div>
                <div style={{ display: 'flex', justifyContent: 'space-between', padding: '12px 14px', borderRadius: 14, background: 'rgba(255,255,255,0.06)' }}><span>Auto Laval</span><span>14:00</span></div>
                <div style={{ display: 'flex', justifyContent: 'space-between', padding: '12px 14px', borderRadius: 14, background: 'rgba(255,255,255,0.06)' }}><span>Pneu Rapide</span><span>16:30</span></div>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginTop: 16 }}>
              <div style={{ padding: 16, borderRadius: 18, background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)' }}>
                <div style={{ color: 'rgba(255,255,255,0.58)', fontSize: 14 }}>Clients</div>
                <div style={{ fontWeight: 900, fontSize: 34, marginTop: 6 }}>{garages.length}</div>
              </div>
              <div style={{ padding: 16, borderRadius: 18, background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)' }}>
                <div style={{ color: 'rgba(255,255,255,0.58)', fontSize: 14 }}>Relances</div>
                <div style={{ fontWeight: 900, fontSize: 34, marginTop: 6 }}>{garages.filter((g) => g.status === 'À relancer').length}</div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}
