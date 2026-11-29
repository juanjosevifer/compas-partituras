/* Compás — no se envía audio ni partituras a un servidor. */
(() => {
  const $ = (id) => document.getElementById(id);
  const pdfInput = $('pdfInput'), xmlInput = $('xmlInput');
  let pdfDoc = null, page = 1, pageCount = 0, pdfBlob = null, pdfUrl = null;
  let expected = [], cursor = 0, audioCtx = null, analyser = null, micStream = null, listening = false;
  let lastMidi = null, samePitchCount = 0, lastAcceptedAt = 0, lastMicTick = 0, renderToken = 0;
  const noteNames = ['Do','Do♯','Re','Re♯','Mi','Fa','Fa♯','Sol','Sol♯','La','La♯','Si'];

  if (window.pdfjsLib) {
    pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
  }

  const openPdf = async (blob, name, save = true) => {
    if (!window.pdfjsLib) return showPdfError('Para mostrar PDFs, conecta la tablet a Internet y vuelve a cargar Compás.');
    pdfBlob = blob;
    if (pdfUrl) URL.revokeObjectURL(pdfUrl);
    pdfUrl = URL.createObjectURL(blob);
    $('emptyState').hidden = true;
    $('pdfCanvas').hidden = false;
    $('pdfLoading').hidden = false;
    $('scoreTitle').textContent = name;
    $('scoreMeta').textContent = 'PDF · guardado en esta tablet';
    try {
      pdfDoc = await pdfjsLib.getDocument({ url: pdfUrl }).promise;
      pageCount = pdfDoc.numPages;
      page = 1;
      $('pageTotal').textContent = pageCount;
      $('listenBtn').disabled = expected.length === 0;
      $('listenHelp').textContent = expected.length ? 'MusicXML vinculado. Activa el micro y empieza a tocar.' : 'Vincula el MusicXML de esta obra para seguir las notas.';
      $('pdfLoading').hidden = true;
      await renderPage();
      if (save) await persist('pdf', { blob, name });
      updateProgressUI();
    } catch (err) {
      console.error(err);
      showPdfError('No se ha podido abrir este PDF. Prueba con otro archivo.');
    }
  };

  async function renderPage() {
    if (!pdfDoc) return;
    const token = ++renderToken;
    const p = await pdfDoc.getPage(page);
    const canvas = $('pdfCanvas'), stage = $('scoreStage');
    const base = p.getViewport({ scale: 1 });
    const ratio = Math.min((stage.clientWidth - 54) / base.width, (stage.clientHeight - 54) / base.height, 1.8);
    const viewport = p.getViewport({ scale: Math.max(.5, ratio) });
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(viewport.width * dpr);
    canvas.height = Math.floor(viewport.height * dpr);
    canvas.style.width = `${Math.floor(viewport.width)}px`;
    canvas.style.height = `${Math.floor(viewport.height)}px`;
    const ctx = canvas.getContext('2d', { alpha: false });
    await p.render({ canvasContext: ctx, viewport, transform: dpr === 1 ? null : [dpr, 0, 0, dpr, 0, 0] }).promise;
    if (token !== renderToken) return;
    $('pageCurrent').textContent = page;
  }
  function showPdfError(msg) {
    $('pdfLoading').hidden = true;
    $('emptyState').hidden = true;
    $('pdfCanvas').hidden = true;
    let error = $('pdfError');
    if (!error) { error = document.createElement('div'); error.id = 'pdfError'; error.className = 'pdf-error'; $('scoreStage').append(error); }
    error.textContent = msg;
  }
  function changePage(next) {
    if (!pdfDoc) return;
    page = Math.max(1, Math.min(pageCount, next));
    renderPage();
    $('pageCurrent').textContent = page;
  }

  pdfInput.addEventListener('change', async () => {
    const file = pdfInput.files?.[0]; if (!file) return;
    await openPdf(file, file.name); pdfInput.value = '';
  });

  xmlInput.addEventListener('change', async () => {
    const file = xmlInput.files?.[0]; if (!file) return;
    try {
      const xml = await file.text();
      const parsed = parseMusicXml(xml);
      if (!parsed.length) throw new Error('No hay notas legibles en este MusicXML.');
      expected = parsed;
      cursor = 0; lastMidi = null; updateProgressUI();
      $('listenBtn').disabled = !pdfDoc;
      $('listenHelp').textContent = pdfDoc ? `${expected.length} notas preparadas. Activa el micro y toca la melodía principal.` : 'MusicXML cargado. Ahora abre el PDF de esta misma edición.';
      $('scoreMeta').textContent = `${file.name} · MusicXML vinculado`;
      await persist('xml', { xml, name: file.name });
    } catch (err) { alert(err.message || 'No se pudo leer el MusicXML.'); }
    xmlInput.value = '';
  });

  const contributionFile = $('contribPdf');
  contributionFile.addEventListener('change', () => {
    const file = contributionFile.files?.[0];
    $('contribFileLabel').textContent = file ? `${file.name} · ${(file.size / 1048576).toFixed(1)} MB` : 'Selecciona un PDF de hasta 15 MB';
  });
  $('contributeForm').addEventListener('submit', async (event) => {
    event.preventDefault();
    const file = contributionFile.files?.[0];
    const status = $('contribStatus');
    if (!file || file.type !== 'application/pdf') { status.textContent = 'Selecciona un archivo PDF válido.'; return; }
    if (file.size > 15 * 1024 * 1024) { status.textContent = 'El archivo supera el límite de 15 MB.'; return; }
    const draft = { title:$('contribTitle').value.trim(), composer:$('contribComposer').value.trim(), source:$('contribSource').value.trim(), license:$('contribLicense').value, pdf:file, addedAt:new Date().toISOString() };
    try {
      const db = await dbPromise;
      const key = `contribution-${Date.now()}`;
      await new Promise((resolve,reject)=>{ const tx=db.transaction('files','readwrite'); tx.objectStore('files').put(draft,key); tx.oncomplete=resolve; tx.onerror=()=>reject(tx.error); });
      status.textContent = 'Borrador guardado en esta tablet. Aún no se ha enviado al catálogo común.';
      status.classList.add('success');
      event.target.reset(); $('contribFileLabel').textContent = 'Selecciona un PDF de hasta 15 MB';
    } catch { status.textContent = 'No se pudo guardar el borrador en este navegador.'; }
  });

  function parseMusicXml(xml) {
    const doc = new DOMParser().parseFromString(xml, 'application/xml');
    if (doc.querySelector('parsererror')) throw new Error('El archivo MusicXML no parece válido.');
    const out = [];
    for (const part of [...doc.getElementsByTagName('part')]) {
      for (const measure of [...part.getElementsByTagName('measure')]) {
        for (const note of [...measure.children].filter(n => n.localName === 'note')) {
          if (note.getElementsByTagName('rest').length || note.getElementsByTagName('chord').length) continue;
          const pitch = note.getElementsByTagName('pitch')[0];
          if (!pitch) continue;
          const step = pitch.getElementsByTagName('step')[0]?.textContent;
          const octave = Number(pitch.getElementsByTagName('octave')[0]?.textContent);
          const alter = Number(pitch.getElementsByTagName('alter')[0]?.textContent || 0);
          const offsets = { C:0, D:2, E:4, F:5, G:7, A:9, B:11 };
          if (!(step in offsets) || !Number.isFinite(octave)) continue;
          out.push({ midi: (octave + 1) * 12 + offsets[step] + alter, measure: Number(measure.getAttribute('number')) || out.length + 1 });
        }
      }
      if (out.length) break;
    }
    return out;
  }

  $('prevBtn').addEventListener('click', () => changePage(page - 1));
  $('nextBtn').addEventListener('click', () => changePage(page + 1));
  $('fullBtn').addEventListener('click', () => $('scoreStage').requestFullscreen?.());
  window.addEventListener('resize', () => { if (pdfDoc) renderPage(); });
  $('autoToggle').addEventListener('change', () => { if (!expected.length) $('listenHelp').textContent = 'Vincula el MusicXML de esta obra para seguir las notas.'; });

  $('listenBtn').addEventListener('click', async () => {
    if (listening) return stopListening();
    try {
      micStream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false } });
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      const source = audioCtx.createMediaStreamSource(micStream);
      analyser = audioCtx.createAnalyser(); analyser.fftSize = 4096; analyser.smoothingTimeConstant = .15;
      source.connect(analyser); listening = true;
      $('listenBtn').textContent = 'Detener escucha'; $('listenBtn').classList.add('active'); $('listenLed').classList.add('active');
      $('listenStatus').textContent = 'Escuchando'; $('listenHelp').textContent = 'Toca la melodía escrita en el MusicXML vinculado.';
      listenLoop();
    } catch (err) {
      $('listenHelp').textContent = err.name === 'NotAllowedError' ? 'Permite el acceso al micrófono en los ajustes del navegador.' : 'No se pudo activar el micrófono. Comprueba los permisos y vuelve a intentarlo.';
    }
  });
  function stopListening() {
    listening = false;
    micStream?.getTracks().forEach(t => t.stop()); micStream = null;
    audioCtx?.close(); audioCtx = null; analyser = null;
    $('listenBtn').textContent = 'Activar micrófono'; $('listenBtn').classList.remove('active'); $('listenLed').classList.remove('active');
    $('listenStatus').textContent = 'Modo escucha'; $('pitchHz').textContent = 'Micrófono detenido';
  }
  function listenLoop() {
    if (!listening || !analyser) return;
    const now = performance.now();
    if (now - lastMicTick < 65) { requestAnimationFrame(listenLoop); return; }
    lastMicTick = now;
    const buf = new Float32Array(analyser.fftSize);
    analyser.getFloatTimeDomainData(buf);
    const frequency = autoCorrelate(buf, audioCtx.sampleRate);
    if (frequency > 55 && frequency < 1200) {
      const midi = Math.round(69 + 12 * Math.log2(frequency / 440));
      const hz = 440 * Math.pow(2, (midi - 69) / 12);
      $('pitchName').textContent = `${noteNames[(midi % 12 + 12) % 12]}${Math.floor(midi / 12) - 1}`;
      $('pitchHz').textContent = `${Math.round(hz)} Hz`;
      if (midi === lastMidi) samePitchCount++; else { samePitchCount = 1; lastMidi = midi; }
      if (samePitchCount >= 3 && Date.now() - lastAcceptedAt > 135) { matchNote(midi); lastAcceptedAt = Date.now(); }
    }
    requestAnimationFrame(listenLoop);
  }
  function autoCorrelate(buf, sampleRate) {
    let rms = 0; for (let i = 0; i < buf.length; i++) rms += buf[i] * buf[i]; rms = Math.sqrt(rms / buf.length);
    if (rms < .018) return -1;
    let start = 0, end = buf.length - 1;
    while (start < end && Math.abs(buf[start]) < .15) start++;
    while (end > start && Math.abs(buf[end]) < .15) end--;
    const signal = buf.subarray(start, end + 1), size = signal.length;
    const minLag = Math.max(2, Math.floor(sampleRate / 1200));
    const maxLag = Math.min(Math.ceil(sampleRate / 55), Math.floor(size / 2));
    if (maxLag <= minLag) return -1;
    const correlations = new Float32Array(maxLag - minLag + 1);
    let energy = 0;
    for (let i = 0; i < size; i += 2) energy += signal[i] * signal[i];
    let best = minLag, bestValue = -Infinity;
    for (let lag = minLag; lag <= maxLag; lag++) {
      let sum = 0;
      for (let i = 0; i < size - lag; i += 2) sum += signal[i] * signal[i + lag];
      correlations[lag - minLag] = sum;
      if (sum > bestValue) { bestValue = sum; best = lag; }
    }
    if (bestValue / energy < .72) return -1;
    const a = correlations[Math.max(0, best - minLag - 1)], b = correlations[best - minLag], c = correlations[Math.min(correlations.length - 1, best - minLag + 1)];
    const shift = .5 * (a - c) / (a - 2 * b + c);
    return sampleRate / (best + shift);
  }
  function matchNote(midi) {
    if (!expected.length || cursor >= expected.length) return;
    let match = -1, penalty = Infinity;
    const max = Math.min(expected.length, cursor + 15);
    for (let i = cursor; i < max; i++) {
      const n = expected[i].midi;
      const pitchPenalty = Math.abs(n - midi) === 0 ? 0 : Math.abs((n % 12) - (midi % 12)) === 0 ? .35 : 5;
      const total = pitchPenalty + (i - cursor) * .22;
      if (total < penalty) { penalty = total; match = i; }
    }
    if (match < 0 || penalty > 1.2) return;
    cursor = match + 1;
    const pct = Math.min(100, Math.round(cursor * 100 / expected.length));
    $('progressFill').style.width = `${pct}%`; $('progressPct').textContent = `${pct}%`;
    const isAuto = $('autoToggle').checked && pageCount > 1;
    if (isAuto) {
      const target = Math.min(pageCount, Math.max(1, Math.floor((cursor / expected.length) * pageCount) + 1));
      if (target !== page) changePage(target);
    }
    if (cursor >= expected.length) $('listenHelp').textContent = '¡Final de la obra! Puedes volver a empezar desde el principio.';
  }
  function updateProgressUI() {
    const pct = expected.length ? Math.round(cursor * 100 / expected.length) : 0;
    $('progressFill').style.width = `${pct}%`; $('progressPct').textContent = `${pct}%`;
  }

  // Persistencia local: los documentos nunca salen del almacenamiento del navegador.
  const dbPromise = new Promise((resolve, reject) => {
    const req = indexedDB.open('compas-local', 1);
    req.onupgradeneeded = () => req.result.createObjectStore('files');
    req.onsuccess = () => resolve(req.result); req.onerror = () => reject(req.error);
  });
  async function persist(key, value) {
    try { const db = await dbPromise; await new Promise((resolve, reject) => { const tx = db.transaction('files','readwrite'); tx.objectStore('files').put(value,key); tx.oncomplete = resolve; tx.onerror = () => reject(tx.error); }); }
    catch { $('scoreMeta').textContent = 'Abierto en esta sesión · almacenamiento no disponible'; }
  }
  async function restore() {
    try {
      const db = await dbPromise;
      const get = key => new Promise((resolve, reject) => { const req=db.transaction('files').objectStore('files').get(key); req.onsuccess=()=>resolve(req.result); req.onerror=()=>reject(req.error); });
      const [savedPdf, savedXml] = await Promise.all([get('pdf'),get('xml')]);
      if (savedXml?.xml) { expected = parseMusicXml(savedXml.xml); $('listenHelp').textContent = `${expected.length} notas preparadas. Abre un PDF y activa el micrófono.`; }
      if (savedPdf?.blob) await openPdf(savedPdf.blob, savedPdf.name || 'Mi partitura', false);
    } catch { /* Primera visita o almacenamiento local bloqueado. */ }
  }
  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) navigator.serviceWorker.register('sw.js').catch(()=>{});
  restore();

  let installEvent;
  window.addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); installEvent = e; $('installBtn').hidden = false; });
  $('installBtn').addEventListener('click', async () => { if (!installEvent) return; installEvent.prompt(); await installEvent.userChoice; installEvent = null; $('installBtn').hidden = true; });
})();
