/* =====================================================================
   AF Services – couche d'accès aux données (Supabase)
   Toutes les lectures / écritures passent par ici.
   ===================================================================== */
(function () {
  const CFG = window.AF_CONFIG || {};
  const ABS = ['intemperie', 'maladie', 'accident'];
  let sb = null, recoveryCb = null;
  const urls = {};               // chemin de fichier -> lien temporaire
  const hm = t => (t ? String(t).slice(0, 5) : null);
  const mustOk = r => { if (r.error) throw r.error; return r.data; };

  function configured() {
    return !!(CFG.SUPABASE_URL && CFG.SUPABASE_ANON_KEY && !/COLLEZ|xxxx/i.test(CFG.SUPABASE_URL + CFG.SUPABASE_ANON_KEY));
  }

  /* ---------- conversions base -> application ---------- */
  const mOuv = r => ({ id: r.id, prenom: r.prenom, nom: r.nom, tel: r.tel || '', actif: r.actif, multi: r.multi, camion: r.camion, createur: !!r.createur });
  const mChan = r => ({ id: r.id, nom: r.nom, client: r.client || '', adresse: r.adresse || '', ville: r.ville || '', lat: r.lat, lng: r.lng,
    debut: r.debut || '', fin: r.fin || '', statut: r.statut, consignes: r.consignes || '', soc: r.soc, createur: r.createur, facture: r.facture });
  const mAff = r => ({ id: r.id, ouvrier: r.ouvrier_id, date: r.date, chantier: r.chantier_id });
  const mBon = r => ({ id: r.id, pointage: r.pointage_id, nom: r.nom, path: r.path, heure: hm(r.heure), img: r.path ? urls[r.path] || null : null });
  const mPt = r => ({ id: r.id, ouvrier: r.ouvrier_id, type: r.type, date: r.date, debut: hm(r.debut) || '07:00', fin: hm(r.fin), chantier: r.chantier_id,
    soc: r.soc, note: r.note || '', ecart: r.ecart, lat: r.lat, lng: r.lng, finLat: r.fin_lat, finLng: r.fin_lng, auto: r.auto,
    bons: (r.pointage_bons || []).map(mBon) });
  const mMedia = r => ({ id: r.id, chantier: r.chantier_id, ouvrier: r.ouvrier_id, date: r.date, heure: hm(r.heure), type: r.type, cat: r.cat,
    texte: r.texte || '', path: r.path, img: r.path ? urls[r.path] || null : null });
  const mCli = r => ({ id: r.id, nom: r.nom, adresse: r.adresse || '', tel: r.tel || '' });
  const mBC = r => {
    const m = r.modif_at ? new Date(r.modif_at) : null;
    return { id: r.id, num: r.num, date: r.date, heure: hm(r.heure), chauffeur: r.chauffeur, camion: r.camion, client: r.client_id, sens: r.sens,
      matiere: r.matiere, qte: String(r.poids_kg), rem: r.rem || '', signPath: r.sign_path, sign: r.sign_path ? urls[r.sign_path] || null : null,
      photoPaths: r.photos || [], photos: (r.photos || []).map(p => urls[p]).filter(Boolean), facture: r.facture, chantier: r.chantier_id || null,
      modif: m ? { date: localDate(m), heure: localHM(m) } : null };
  };
  const localDate = d => d.toLocaleDateString('sv-SE', { timeZone: 'Europe/Brussels' });
  const localHM = d => new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Brussels', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).format(d);

  /* ---------- fichiers (photos, bons, signatures) ---------- */
  async function sign(paths) {
    const todo = [...new Set(paths.filter(p => p && !urls[p]))];
    for (let i = 0; i < todo.length; i += 100) {
      const part = todo.slice(i, i + 100);
      const { data, error } = await sb.storage.from('fichiers').createSignedUrls(part, 60 * 60 * 12);
      if (error) { console.warn(error); continue; }
      (data || []).forEach(x => { if (x.signedUrl) urls[x.path] = x.signedUrl; });
    }
  }
  function dataUrlToBlob(u) {
    const [h, b] = u.split(','); const mime = (h.match(/data:([^;]+)/) || [])[1] || 'image/jpeg';
    const bin = atob(b); const a = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) a[i] = bin.charCodeAt(i);
    return new Blob([a], { type: mime });
  }
  async function upload(folder, fileOrDataUrl) {
    const blob = typeof fileOrDataUrl === 'string' ? dataUrlToBlob(fileOrDataUrl) : fileOrDataUrl;
    const ext = (blob.type.split('/')[1] || 'bin').replace('jpeg', 'jpg').replace(/[^a-z0-9]/g, '');
    const now = new Date();
    const path = `${folder}/${localDate(now).slice(0, 7)}/${crypto.randomUUID()}.${ext}`;
    mustOk(await sb.storage.from('fichiers').upload(path, blob, { contentType: blob.type, upsert: false }));
    await sign([path]);
    return path;
  }

  /* lit toutes les lignes, par paquets de 1000 */
  async function all(build) {
    const out = []; let from = 0;
    for (;;) {
      const rows = mustOk(await build().range(from, from + 999));
      out.push(...rows);
      if (rows.length < 1000) return out;
      from += 1000;
    }
  }

  const API = {
    configured,
    async init() {
      if (!configured()) return null;
      sb = window.supabase.createClient(CFG.SUPABASE_URL, CFG.SUPABASE_ANON_KEY, {
        auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true }
      });
      sb.auth.onAuthStateChange(ev => { if (ev === 'PASSWORD_RECOVERY' && recoveryCb) recoveryCb(); });
      const { data } = await sb.auth.getSession();
      return data.session;
    },
    onRecovery(cb) { recoveryCb = cb; },
    async session() { const { data } = await sb.auth.getSession(); return data.session; },
    async whoami() {
      if (!(await API.session())) return null;
      return mustOk(await sb.rpc('qui_suis_je'));
    },
    async listeConnexion() { return mustOk(await sb.rpc('liste_connexion')); },
    async loginOuvrier(id, pin) {
      const s = await API.session();
      if (!s || !(s.user && s.user.is_anonymous)) {
        if (s) await sb.auth.signOut();
        mustOk(await sb.auth.signInAnonymously());
      }
      const r = mustOk(await sb.rpc('connecter_ouvrier', { p_ouvrier: id, p_pin: pin }));
      if (!r.ok) throw new Error(r.erreur);
    },
    async loginAdmin(email, password) { mustOk(await sb.auth.signInWithPassword({ email, password })); },
    async signupAdmin(email, password) {
      const d = mustOk(await sb.auth.signUp({ email, password, options: { emailRedirectTo: location.origin + location.pathname } }));
      return { confirm: !d.session };
    },
    async resetPassword(email) { mustOk(await sb.auth.resetPasswordForEmail(email, { redirectTo: location.origin + location.pathname })); },
    async setPassword(password) { mustOk(await sb.auth.updateUser({ password })); },
    async claimAdmin() { mustOk(await sb.rpc('devenir_admin')); },
    async logout(isWorker) {
      try {
        if (isWorker) { const s = await API.session(); if (s) await sb.from('devices').delete().eq('auth_uid', s.user.id); }
      } catch (e) { console.warn(e); }
      await sb.auth.signOut();
    },

    /* ---------- chargement des données ---------- */
    async load(from, to, opts = {}) {
      const q = (t, sel = '*') => sb.from(t).select(sel);
      const [ouv, chan, aff, pts, med, cli, bc] = await Promise.all([
        all(() => q('ouvriers').order('prenom')),
        all(() => q('chantiers').order('id')),
        all(() => q('affectations').gte('date', from).lte('date', to).order('id')),
        all(() => q('pointages', '*, pointage_bons(*)').gte('date', from).lte('date', to).order('date').order('debut')),
        mustOk(await q('medias').order('created_at', { ascending: false }).limit(400)),
        all(() => q('clients').order('nom')),
        opts.bons === false ? [] : all(() => q('bons_camions').order('date', { ascending: false }).order('id', { ascending: false }))
      ]);
      await sign([
        ...med.map(m => m.path),
        ...pts.flatMap(p => (p.pointage_bons || []).map(b => b.path)),
        ...bc.flatMap(b => [b.sign_path, ...(b.photos || [])])
      ]);
      return {
        ouvriers: ouv.map(mOuv), chantiers: chan.map(mChan), aff: aff.map(mAff), pointages: pts.map(mPt),
        medias: med.map(mMedia), clients: cli.map(mCli), bc: bc.map(mBC)
      };
    },
    async loadPointages(from, to) {
      const pts = await all(() => sb.from('pointages').select('*, pointage_bons(*)').gte('date', from).lte('date', to).order('date').order('debut'));
      const aff = await all(() => sb.from('affectations').select('*').gte('date', from).lte('date', to).order('id'));
      await sign(pts.flatMap(p => (p.pointage_bons || []).map(b => b.path)));
      return { pointages: pts.map(mPt), aff: aff.map(mAff) };
    },
    async chantierTotals() {
      const [t, b] = await Promise.all([sb.rpc('totaux_chantiers'), sb.rpc('bons_par_chantier')]);
      return { heures: mustOk(t), bons: mustOk(b) };
    },
    async chantierDetail(id) {
      const pts = mustOk(await sb.from('pointages').select('*, pointage_bons(*)').eq('chantier_id', id)
        .order('date', { ascending: false }).order('debut', { ascending: false }).limit(300));
      await sign(pts.flatMap(p => (p.pointage_bons || []).map(b => b.path)));
      return pts.map(mPt);
    },

    /* ---------- côté ouvrier ---------- */
    async startPointage(type, chantier, soc, pos, ecart) {
      const r = mustOk(await sb.rpc('commencer_pointage', { p_type: type, p_chantier: chantier || null, p_soc: soc || null,
        p_lat: pos ? pos.lat : null, p_lng: pos ? pos.lng : null, p_ecart: ecart == null ? null : Math.round(ecart) }));
      return mPt(r);
    },
    async stopPointage(id, note, pos) {
      return mPt(mustOk(await sb.rpc('terminer_pointage', { p_id: id, p_note: note == null ? null : note,
        p_lat: pos ? pos.lat : null, p_lng: pos ? pos.lng : null })));
    },
    async setNote(id, note) { mustOk(await sb.rpc('noter_pointage', { p_id: id, p_note: note })); },
    async addPointageBon(pointageId, file, nom) {
      const path = await upload('bons-livraison', file);
      return mBon(mustOk(await sb.from('pointage_bons').insert({ pointage_id: pointageId, nom, path }).select().single()));
    },
    async join(ouvrierId, chantierId, date) {
      return mAff(mustOk(await sb.from('affectations').insert({ ouvrier_id: ouvrierId, date, chantier_id: chantierId }).select().single()));
    },
    async createChantierFr(x, ouvrierId, date) {
      const geo = await API.geocode(x.adresse, x.ville);
      return mChan(mustOk(await sb.from('chantiers').insert({ nom: x.nom, client: x.client, adresse: x.adresse, ville: x.ville,
        debut: date, soc: 'fr', createur: ouvrierId, consignes: x.consignes || '', lat: geo && geo.lat, lng: geo && geo.lng }).select().single()));
    },
    async createChantierAF(x, ouvrierId, date) {
      const geo = await API.geocode(x.adresse, x.ville);
      return mChan(mustOk(await sb.from('chantiers').insert({ nom: x.nom, client: x.client, adresse: x.adresse, ville: x.ville,
        debut: date, soc: 'af', createur: ouvrierId, consignes: x.consignes || '', lat: geo && geo.lat, lng: geo && geo.lng }).select().single()));
    },
    async addMedia(m) {
      const path = m.file ? await upload('photos', m.file) : null;
      return mMedia(mustOk(await sb.from('medias').insert({ chantier_id: m.chantier, ouvrier_id: m.ouvrier || null, type: m.type,
        cat: m.cat, texte: m.texte || '', path }).select().single()));
    },
    async finishChantier(id) { mustOk(await sb.rpc('terminer_chantier', { p_id: id })); },

    /* ---------- bons camions ---------- */
    async saveClient(c) {
      const row = { nom: c.nom, adresse: c.adresse || '', tel: c.tel || '' };
      const r = c.id ? await sb.from('clients').update(row).eq('id', c.id).select().single()
                     : await sb.from('clients').insert(row).select().single();
      return mCli(mustOk(r));
    },
    async saveBC(d, chauffeur) {
      let signPath = d.signPath || null;
      if (d.sign && d.sign.startsWith('data:')) signPath = await upload('signatures', d.sign);
      if (!d.sign) signPath = null;
      const paths = [];
      for (const p of d.photos) paths.push(p.startsWith('data:') ? await upload('bons-camions', p) : (d.photoMap && d.photoMap[p]) || p);
      const row = { date: d.date, camion: d.camion, client_id: +d.client, sens: d.sens, matiere: d.matiere.trim(),
        poids_kg: Math.round(parseFloat(String(d.qte).replace(',', '.'))), rem: (d.rem || '').trim(), sign_path: signPath, photos: paths,
        chantier_id: d.chantier ? +d.chantier : null };
      const r = d.editId ? await sb.from('bons_camions').update(row).eq('id', d.editId).select().single()
                         : await sb.from('bons_camions').insert({ ...row, chauffeur }).select().single();
      const data = mustOk(r);
      if (d.editId && !data) throw new Error('bc_verrouille');
      return mBC(data);
    },
    async setBCFacture(ids, v) {
      return mustOk(await sb.from('bons_camions').update({ facture: v }).in('id', ids).select()).map(mBC);
    },

    /* ---------- facturation ---------- */
    async billingSummary() {
      const [j, f] = await Promise.all([sb.rpc('jours_a_facturer'), sb.from('factures').select('id,chantier_id,ref,type,created_at').order('created_at', { ascending: false })]);
      return { jours: mustOk(j), factures: mustOk(f) };
    },
    async billingDetail(cid) {
      const [pts, med, fac, fj, bcs] = await Promise.all([
        all(() => sb.from('pointages').select('*, pointage_bons(*)').eq('chantier_id', cid).eq('type', 'chantier').order('date', { ascending: false }).order('debut')),
        all(() => sb.from('medias').select('*').eq('chantier_id', cid).eq('type', 'bon').order('date', { ascending: false })),
        mustOk(await sb.from('factures').select('*').eq('chantier_id', cid).order('created_at', { ascending: false })),
        mustOk(await sb.from('factures_jours').select('*').eq('chantier_id', cid)),
        all(() => sb.from('bons_camions').select('*').eq('chantier_id', cid).order('date', { ascending: false }))
      ]);
      await sign([...med.map(m => m.path), ...pts.flatMap(p => (p.pointage_bons || []).map(b => b.path)), ...bcs.flatMap(b => b.photos || [])]);
      return { pointages: pts.map(mPt), bons: med.map(mMedia), factures: fac, jours: fj, bc: bcs.map(mBC) };
    },
    async facturer(cid, dates, ref, note, type) {
      return mustOk(await sb.rpc('facturer_jours', { p_chantier: cid, p_dates: dates, p_ref: ref || '', p_note: note || '', p_type: type || 'facture' }));
    },
    async annulerFacture(id) { mustOk(await sb.rpc('annuler_facture', { p_id: id })); },
    async deletePointages(ids) { if (ids.length) mustOk(await sb.from('pointages').delete().in('id', ids)); },
    async detachBC(ids) { if (ids.length) mustOk(await sb.from('bons_camions').update({ chantier_id: null }).in('id', ids)); },
    async deleteChantier(id) { mustOk(await sb.from('chantiers').delete().eq('id', id)); },
    async setStatut(cid, statut) { return mChan(mustOk(await sb.from('chantiers').update({ statut }).eq('id', cid).select().single())); },

    /* ---------- côté bureau ---------- */
    async saveChantier(c, old) {
      const row = { nom: c.nom, client: c.client, adresse: c.adresse, ville: c.ville, debut: c.debut || null, fin: c.fin || null,
        statut: c.statut, consignes: c.consignes, soc: c.soc };
      if (!old || old.adresse !== c.adresse || old.ville !== c.ville || old.lat == null) {
        const g = await API.geocode(c.adresse, c.ville);
        row.lat = g ? g.lat : null; row.lng = g ? g.lng : null;
      }
      const r = c.id ? await sb.from('chantiers').update(row).eq('id', c.id).select().single()
                     : await sb.from('chantiers').insert(row).select().single();
      return mChan(mustOk(r));
    },
    async setFacture(id, v) { return mChan(mustOk(await sb.from('chantiers').update({ facture: v }).eq('id', id).select().single())); },
    async addTeam(chantierId, ouvriers, days) {
      const rows = []; ouvriers.forEach(o => days.forEach(date => rows.push({ ouvrier_id: o, date, chantier_id: chantierId })));
      if (!rows.length) return [];
      return mustOk(await sb.from('affectations').upsert(rows, { onConflict: 'ouvrier_id,date,chantier_id', ignoreDuplicates: true }).select()).map(mAff);
    },
    async setAffectations(ouvrier, days, chantiers) {
      mustOk(await sb.from('affectations').delete().eq('ouvrier_id', ouvrier).in('date', days));
      const rows = []; days.forEach(date => chantiers.forEach(c => rows.push({ ouvrier_id: ouvrier, date, chantier_id: c })));
      return rows.length ? mustOk(await sb.from('affectations').insert(rows).select()).map(mAff) : [];
    },
    async saveOuvrier(o, pin) {
      const row = { prenom: o.prenom, nom: o.nom, tel: o.tel, actif: o.actif, multi: o.multi, camion: o.camion, createur: !!o.createur };
      const r = mustOk(o.id ? await sb.from('ouvriers').update(row).eq('id', o.id).select().single()
                            : await sb.from('ouvriers').insert(row).select().single());
      mustOk(await sb.from('ouvrier_pins').upsert({ ouvrier_id: r.id, pin }));
      return mOuv(r);
    },
    async getPins() {
      const rows = mustOk(await sb.from('ouvrier_pins').select('*'));
      const m = {}; rows.forEach(r => m[r.ouvrier_id] = r.pin); return m;
    },
    async devicesCount() {
      const rows = mustOk(await sb.from('devices').select('ouvrier_id'));
      const m = {}; rows.forEach(r => m[r.ouvrier_id] = (m[r.ouvrier_id] || 0) + 1); return m;
    },
    async disconnectDevices(ouvrierId) { mustOk(await sb.from('devices').delete().eq('ouvrier_id', ouvrierId)); },
    async declareAbsence(ouvriers, days, type, note, today, nowHM) {
      for (const o of ouvriers) {
        mustOk(await sb.from('pointages').delete().eq('ouvrier_id', o).in('date', days).in('type', ABS));
        if (days.includes(today)) mustOk(await sb.from('pointages').update({ fin: nowHM }).eq('ouvrier_id', o).eq('date', today).is('fin', null).not('type', 'in', `(${ABS.join(',')})`));
      }
      const rows = []; ouvriers.forEach(o => days.forEach(date => rows.push({ ouvrier_id: o, type, date, debut: '07:00', note })));
      return mustOk(await sb.from('pointages').insert(rows).select('*, pointage_bons(*)')).map(mPt);
    },
    async deleteAbsence(id) { mustOk(await sb.from('pointages').delete().eq('id', id)); },
    async admins() {
      const [a, i] = await Promise.all([sb.from('admins').select('*').order('created_at'), sb.from('admin_invites').select('*').order('created_at')]);
      return { admins: mustOk(a), invites: mustOk(i) };
    },
    async inviteAdmin(email) { mustOk(await sb.from('admin_invites').upsert({ email: email.trim().toLowerCase() })); },
    async removeInvite(email) { mustOk(await sb.from('admin_invites').delete().eq('email', email)); },
    async removeAdmin(uid) { mustOk(await sb.from('admins').delete().eq('auth_uid', uid)); },

    /* ---------- divers ---------- */
    async fournisseurs() { return mustOk(await sb.from('fournisseurs').select('*').order('nom')); },
    async saveFournisseur(x) {
      const geo = await API.geocode(x.adresse, x.ville);
      const row = { nom: x.nom, categorie: x.categorie, adresse: x.adresse, ville: x.ville, tel: x.tel, client: x.client, note: x.note };
      if (geo || !x.id) { row.lat = geo && geo.lat; row.lng = geo && geo.lng; }
      return mustOk(x.id ? await sb.from('fournisseurs').update(row).eq('id', x.id).select().single()
                         : await sb.from('fournisseurs').insert(row).select().single());
    },
    async deleteFournisseur(id) { mustOk(await sb.from('fournisseurs').delete().eq('id', id)); },
    async geocode(adresse, ville) {
      const q = [adresse, ville].filter(Boolean).join(', ');
      if (!q.trim()) return null;
      try {
        const r = await fetch('https://nominatim.openstreetmap.org/search?format=json&limit=1&countrycodes=be,de,nl,lu&q=' + encodeURIComponent(q));
        const j = await r.json();
        return j && j[0] ? { lat: +j[0].lat, lng: +j[0].lon } : null;
      } catch (e) { return null; }
    }
  };
  window.API = API;
})();
