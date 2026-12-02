/* Supabase adapter for Compás. Requires the public publishable/anon key and RLS. */
(() => {
  const $ = (id) => document.getElementById(id);
  const copy = {
    es: { setup:'Supabase todavía no está configurado. La lectura permanece bloqueada hasta conectar el backend.', login:'Inicia sesión o crea una cuenta para enviar partituras.', logged:'Sesión iniciada.', signedOut:'Sesión cerrada.', verify:'Cuenta creada. Revisa tu correo para confirmar la dirección y luego inicia sesión.', count:'Partituras aprobadas: {n} de 2', unlocked:'Ya tienes acceso a Compás.', locked:'Para desbloquear el atril hacen falta dos partituras aprobadas. Puedes enviar propuestas abajo.', needLogin:'Inicia sesión para enviar una propuesta.', badPdf:'El archivo no parece un PDF válido.', uploaded:'Propuesta enviada. Queda pendiente de revisión.', uploadError:'No se pudo enviar la propuesta. Comprueba tu conexión e inténtalo de nuevo.', noCatalog:'Aún no hay partituras aprobadas en el catálogo común.', open:'Abrir partitura', refresh:'Actualizar estado', signIn:'Iniciar sesión', signUp:'Crear cuenta', signOut:'Cerrar sesión', account:'Cuenta Compás', readError:'No se pudo consultar tu estado. Vuelve a iniciar sesión o actualiza.', rateLimit:'Supabase ha alcanzado el límite de correos de prueba: 2 por hora para todo el proyecto. No pulses «Crear cuenta» repetidamente. Espera a que se restablezca o configura un servidor SMTP propio en Supabase.' },
    en: { setup:'Supabase is not configured yet. Reading stays locked until the backend is connected.', login:'Sign in or create an account to submit scores.', logged:'Signed in.', signedOut:'Signed out.', verify:'Account created. Check your email to confirm the address, then sign in.', count:'Approved scores: {n} of 2', unlocked:'You now have access to Compás.', locked:'Two approved scores are required to unlock the music stand. You can submit proposals below.', needLogin:'Sign in to submit a proposal.', badPdf:'This file does not appear to be a valid PDF.', uploaded:'Proposal submitted. It is awaiting review.', uploadError:'The proposal could not be submitted. Check your connection and try again.', noCatalog:'There are no approved scores in the shared catalog yet.', open:'Open score', refresh:'Refresh status', signIn:'Sign in', signUp:'Create account', signOut:'Sign out', account:'Compás account', readError:'Could not retrieve your status. Sign in again or refresh.' },
    fr: { setup:'Supabase n’est pas encore configuré. La lecture reste verrouillée jusqu’à la connexion du service.', login:'Connectez-vous ou créez un compte pour proposer des partitions.', logged:'Session ouverte.', signedOut:'Session fermée.', verify:'Compte créé. Vérifiez votre courriel puis connectez-vous.', count:'Partitions approuvées : {n} sur 2', unlocked:'Vous avez maintenant accès à Compás.', locked:'Deux partitions approuvées sont nécessaires pour débloquer le pupitre. Vous pouvez envoyer des propositions ci-dessous.', needLogin:'Connectez-vous pour proposer une partition.', badPdf:'Ce fichier ne semble pas être un PDF valide.', uploaded:'Proposition envoyée. Elle est en attente de vérification.', uploadError:'Échec de l’envoi. Vérifiez la connexion et réessayez.', noCatalog:'Aucune partition approuvée dans le catalogue commun pour le moment.', open:'Ouvrir la partition', refresh:'Actualiser le statut', signIn:'Connexion', signUp:'Créer un compte', signOut:'Déconnexion', account:'Compte Compás', readError:'Impossible de lire votre statut. Reconnectez-vous ou actualisez.' },
    de: { setup:'Supabase ist noch nicht eingerichtet. Das Notenlesen bleibt gesperrt, bis das Backend verbunden ist.', login:'Melden Sie sich an oder erstellen Sie ein Konto, um Noten einzureichen.', logged:'Angemeldet.', signedOut:'Abgemeldet.', verify:'Konto erstellt. Bestätigen Sie Ihre E-Mail-Adresse und melden Sie sich dann an.', count:'Genehmigte Noten: {n} von 2', unlocked:'Sie haben jetzt Zugriff auf Compás.', locked:'Zum Freischalten sind zwei genehmigte Noten erforderlich. Sie können unten Vorschläge einreichen.', needLogin:'Melden Sie sich an, um Noten einzureichen.', badPdf:'Diese Datei scheint kein gültiges PDF zu sein.', uploaded:'Vorschlag gesendet. Er wartet auf Prüfung.', uploadError:'Vorschlag konnte nicht gesendet werden. Prüfen Sie die Verbindung und versuchen Sie es erneut.', noCatalog:'Noch keine genehmigten Noten im gemeinsamen Katalog.', open:'Noten öffnen', refresh:'Status aktualisieren', signIn:'Anmelden', signUp:'Konto erstellen', signOut:'Abmelden', account:'Compás-Konto', readError:'Status konnte nicht abgerufen werden. Melden Sie sich erneut an oder aktualisieren Sie.' }
  };
  const recoveryCopy = {
    es:{forgotPassword:'He olvidado mi contraseña',resetSent:'Si el correo está registrado, recibirás un enlace para restablecer la contraseña.',recoveryPrompt:'Escribe una contraseña nueva de al menos 8 caracteres.',newPassword:'Nueva contraseña',savePassword:'Guardar contraseña nueva',passwordUpdated:'Contraseña actualizada. Ya puedes usarla para iniciar sesión.'},
    en:{forgotPassword:'Forgot password?',resetSent:'If that email is registered, you will receive a password reset link.',recoveryPrompt:'Enter a new password with at least 8 characters.',newPassword:'New password',savePassword:'Save new password',passwordUpdated:'Password updated. You can sign in now.'},
    fr:{forgotPassword:'Mot de passe oublié ?',resetSent:'Si cette adresse est enregistrée, vous recevrez un lien de réinitialisation.',recoveryPrompt:'Saisissez un nouveau mot de passe d’au moins 8 caractères.',newPassword:'Nouveau mot de passe',savePassword:'Enregistrer le nouveau mot de passe',passwordUpdated:'Mot de passe modifié. Vous pouvez vous connecter.'},
    de:{forgotPassword:'Passwort vergessen?',resetSent:'Wenn die E-Mail registriert ist, erhalten Sie einen Link zum Zurücksetzen.',recoveryPrompt:'Geben Sie ein neues Passwort mit mindestens 8 Zeichen ein.',newPassword:'Neues Passwort',savePassword:'Neues Passwort speichern',passwordUpdated:'Passwort geändert. Sie können sich jetzt anmelden.'}
  };
  Object.keys(recoveryCopy).forEach(code => Object.assign(copy[code], recoveryCopy[code]));
  const ownerAccessCopy = {
    es: 'Acceso completo al atril. Tu cuenta está exenta de aportar partituras.',
    en: 'Full music stand access. Your account is exempt from submitting scores.',
    fr: 'Accès complet au pupitre. Votre compte est dispensé de proposer des partitions.',
    de: 'Voller Zugriff auf das Notenpult. Für dein Konto sind keine Beiträge erforderlich.',
  };
  const uploadNotice = {
    es:'Al enviar una propuesta, el PDF se sube a Supabase para revisarlo. Tus partituras personales y el audio del micrófono no se suben.',
    en:'When you submit a proposal, its PDF is uploaded to Supabase for review. Personal scores and microphone audio are not uploaded.',
    fr:'Lorsque vous envoyez une proposition, son PDF est téléversé sur Supabase pour vérification. Vos partitions personnelles et le son du micro ne sont pas envoyés.',
    de:'Beim Einreichen eines Vorschlags wird das PDF zur Prüfung an Supabase hochgeladen. Persönliche Noten und Mikrofon-Audio werden nicht hochgeladen.'
  };
  const lang = () => localStorage.getItem('compas-language') || document.documentElement.lang?.slice(0,2) || 'es';
  const t = (key) => copy[lang()]?.[key] || copy.es[key] || key;
  function authErrorText(error) {
    return /email rate limit exceeded|over_email_send_rate_limit/i.test((error.code||'')+' '+(error.message||'')) ? t('rateLimit') : error.message;
  }
  const statusEl = $('accountStatus');
  const config = window.COMPAS_SUPABASE || {};
  const ready = Boolean(config.url && config.anonKey && !config.url.includes('YOUR_PROJECT') && !config.anonKey.includes('YOUR_SUPABASE'));
  const reader = $('reader-shell') || document.querySelector('.reader-shell');
  let client = null;
  let currentUser = null;
  let hasAccess = false;
  let recoveryMode = false;
  let ownerAccess = false;
  let statusRequest = 0;
  // Match the owner without publishing the email address. Supabase verifies the session.
  const ownerEmailFingerprint = '1aa535213f7bc1e671d3bdfaac8d4c45413f3458e60fb13832268edb25dcdb68';
  const accountActions = $('signInBtn').parentElement;
  const resetButton = document.createElement('button');
  resetButton.type='button'; resetButton.id='resetPasswordBtn';
  resetButton.style.cssText='border:0;padding:8px 2px;background:transparent;color:var(--green-dark);font-size:12px;text-decoration:underline;text-underline-offset:3px;cursor:pointer';
  const newPasswordWrap = document.createElement('label');
  newPasswordWrap.id='newPasswordWrap'; newPasswordWrap.hidden=true; newPasswordWrap.style.display='none';
  const newPasswordLabel = document.createElement('span');
  const newPasswordInput = document.createElement('input');
  newPasswordInput.id='newPassword'; newPasswordInput.type='password'; newPasswordInput.autocomplete='new-password'; newPasswordInput.minLength=8;
  newPasswordWrap.append(newPasswordLabel,newPasswordInput);
  const updatePasswordButton = document.createElement('button');
  updatePasswordButton.type='button'; updatePasswordButton.id='updatePasswordBtn'; updatePasswordButton.hidden=true;
  accountActions.insertBefore(resetButton,$('signOutBtn'));
  accountActions.insertBefore(updatePasswordButton,$('signOutBtn'));
  accountActions.after(newPasswordWrap);

  function setStatus(message, error = false) {
    statusEl.textContent = message;
    statusEl.dataset.activeKey=Object.keys(copy[lang()]||copy.es).find(k=>t(k)===message)||'';
    statusEl.classList.toggle('error', error);
  }
  function proposalStatus(message, error=false, field=null) {
    const target=$('contribStatus');target.textContent=message;
    target.dataset.activeKey=Object.keys({...copy[lang()],...window.compasReaderCopy[lang()]}).find(k=>t(k)===message || submissionText(k)===message)||'';
    target.classList.toggle('error',error);
    if(field) {field.focus();field.setAttribute('aria-invalid','true');}
  }
  const submissionText=key=>window.compasReaderCopy[lang()]?.[key] || window.compasReaderCopy.es[key];
  let uploading=false;
  function setReaderAccess(allowed, message) {
    hasAccess = allowed;
    $('accountRequirement').hidden = ownerAccess;
    $('accountSteps').hidden = ownerAccess;
    reader?.setAttribute('data-locked', allowed ? 'false' : 'true');
    const gate = $('accessGate');
    gate.hidden = allowed;
    gate.textContent = message || (allowed ? t('unlocked') : t('locked'));
    ['pdfInput','xmlInput','listenBtn','prevBtn','nextBtn','fullBtn'].forEach(id => { const el=$(id); if (el) el.disabled = !allowed; });
    $('proposalLogin').hidden=Boolean(currentUser);
    $('contribTitle').disabled = !currentUser;
    $('contribComposer').disabled = !currentUser;
    $('contribSource').disabled = !currentUser;
    $('contribLicense').disabled = !currentUser;
    $('contribPdf').disabled = !currentUser;
    $('rightsCheck').disabled = !currentUser;
    $('contributeForm').querySelector('button[type="submit"]').disabled = uploading;
    document.dispatchEvent(new Event('compas-access'));
  }
  function setSignedInUI(user) {
    const accountChanged = currentUser?.id !== user?.id || currentUser?.email !== user?.email;
    currentUser = user || null;
    if (accountChanged) {
      statusRequest++;
      ownerAccess = false;
      setReaderAccess(false, user ? t('locked') : t('login'));
    }
    $('accountEmail').disabled = Boolean(user);
    $('accountPassword').hidden = Boolean(user) || recoveryMode;
    $('displayNameWrap').hidden = true;
    $('signInBtn').hidden = Boolean(user) || recoveryMode;
    $('signUpBtn').hidden = Boolean(user) || recoveryMode;
    resetButton.hidden = Boolean(user) || recoveryMode;
    newPasswordWrap.hidden = !recoveryMode;
    newPasswordWrap.style.display = recoveryMode ? 'grid' : 'none';
    updatePasswordButton.hidden = !recoveryMode;
    $('signOutBtn').hidden = !user;
    $('accountEmail').value = user?.email || '';
    $('accountPassword').value = '';
    if (ownerAccess) showOwnerAccess();
    else if (user) $('contributionCount').textContent = t('count').replace('{n}', '…');
    else $('contributionCount').textContent = t('count').replace('{n}', '0');
  }
  function showOwnerAccess() {
    $('contributionCount').textContent = ownerAccessCopy[lang()] || ownerAccessCopy.es;
  }
  async function hasVerifiedOwnerEmail(user) {
    if (!user.email || !window.crypto?.subtle) return false;
    const email = user.email.trim().toLowerCase();
    const digest = await window.crypto.subtle.digest('SHA-256', new TextEncoder().encode(email));
    const fingerprint = Array.from(new Uint8Array(digest), byte => byte.toString(16).padStart(2, '0')).join('');
    if (fingerprint !== ownerEmailFingerprint) return false;

    const { data, error } = await client.auth.getUser();
    const verifiedUser = data?.user;
    return !error && verifiedUser?.id === user.id && Boolean(verifiedUser.email_confirmed_at)
      && verifiedUser.email?.trim().toLowerCase() === email;
  }
  async function refreshStatus() {
    const request = ++statusRequest;
    if (!client || !currentUser) {
      setReaderAccess(false, ready ? t('login') : t('setup'));
      return;
    }
    const owner = await hasVerifiedOwnerEmail(currentUser).catch(() => false);
    if (request !== statusRequest) return;
    ownerAccess = owner;
    if (ownerAccess) {
      showOwnerAccess();
      setReaderAccess(true, t('unlocked'));
      return;
    }
    const { data, error } = await client.rpc('my_contribution_status');
    if (request !== statusRequest) return;
    if (error) {
      setReaderAccess(false, t('readError'));
      setStatus(error.message, true);
      return;
    }
    const result = Array.isArray(data) ? data[0] : data;
    const n = Number(result?.approved_count || 0);
    const allowed = Boolean(result?.access_granted);
    $('contributionCount').textContent = t('count').replace('{n}', String(n));
    setReaderAccess(allowed, allowed ? t('unlocked') : t('locked'));
  }
  async function signIn() {
    const email = $('accountEmail').value.trim();
    const password = $('accountPassword').value;
    if (!email || !password) return setStatus(t('login'), true);
    const { data, error } = await client.auth.signInWithPassword({ email, password });
    if (error) { const detail = String(error.code || '') + ' ' + String(error.message || ''); return setStatus(/email rate limit exceeded|over_email_send_rate_limit/i.test(detail) ? t('rateLimit') : error.message, true); }
    setSignedInUI(data.user);
    setStatus(t('logged'));
    await refreshStatus();
  }
  async function signUp() {
    const email = $('accountEmail').value.trim();
    const password = $('accountPassword').value;
    if (!email || password.length < 8) return setStatus(submissionText('email_password'), true);
    const { data, error } = await client.auth.signUp({
      email, password,
      options: { data: { display_name: $('displayName').value.trim() }, emailRedirectTo: window.location.origin + window.location.pathname }
    });
    if (error) { const detail = String(error.code || '') + ' ' + String(error.message || ''); return setStatus(/email rate limit exceeded|over_email_send_rate_limit/i.test(detail) ? t('rateLimit') : error.message, true); }
    $('accountPassword').value = '';
    setStatus(data.session ? t('logged') : t('verify'));
    if (data.session) { setSignedInUI(data.user); await refreshStatus(); }
  }
  async function requestPasswordReset() {
    const email = $('accountEmail').value.trim();
    if (!email) return setStatus(submissionText('enter_email'), true);
    const { error } = await client.auth.resetPasswordForEmail(email, { redirectTo: window.location.origin + window.location.pathname });
    if (error) return setStatus(authErrorText(error), true);
    setStatus(t('resetSent'));
  }
  async function updatePassword() {
    const password = newPasswordInput.value;
    if (password.length < 8) return setStatus(submissionText('password_min'), true);
    const { data, error } = await client.auth.updateUser({password});
    if (error) return setStatus(authErrorText(error), true);
    recoveryMode = false; newPasswordInput.value=''; setSignedInUI(data.user);
    setStatus(t('passwordUpdated')); await refreshStatus();
  }
  async function signOut() {
    const { error } = await client.auth.signOut();
    if (error) { const detail = String(error.code || '') + ' ' + String(error.message || ''); return setStatus(/email rate limit exceeded|over_email_send_rate_limit/i.test(detail) ? t('rateLimit') : error.message, true); }
    setSignedInUI(null);
    setStatus(t('signedOut'));
    await refreshStatus();
  }
  async function readSignature(file) {
    const bytes = new Uint8Array(await file.slice(0, 5).arrayBuffer());
    return new TextDecoder().decode(bytes) === '%PDF-';
  }
  $('contributeForm').addEventListener('submit', async (event) => {
    event.preventDefault();
    event.stopImmediatePropagation();
    if (uploading) return;
    if (!currentUser) return proposalStatus(t(client?'needLogin':'setup'),true);
    const form=$('contributeForm');
    form.querySelectorAll('[aria-invalid]').forEach(el=>el.removeAttribute('aria-invalid'));
    const title=$('contribTitle').value.trim(), composer=$('contribComposer').value.trim();
    const source=$('contribSource').value.trim(), licenseCode=$('contribLicense').value;
    if(!title) return proposalStatus(submissionText('title_missing'),true,$('contribTitle'));
    if(!composer) return proposalStatus(submissionText('composer_missing'),true,$('contribComposer'));
    if(!source) return proposalStatus(submissionText('source_missing'),true,$('contribSource'));
    if (/^(?:[a-z][a-z0-9+.-]*:)(?:\/\/|\S)/i.test(source)) {
      try { if(new URL(source).protocol!=='https:') throw new Error(); }
      catch { return proposalStatus(submissionText('bad_link'),true,$('contribSource')); }
    }
    if (!['public_domain_es','cc0','cc_by','cc_by_sa','other_open'].includes(licenseCode))
      return proposalStatus(submissionText('license_missing'),true,$('contribLicense'));
    const file=$('contribPdf').files[0];
    if(!file || file.size>15*1024*1024) return proposalStatus(t('badPdf'),true,$('contribPdf'));
    if(!$('rightsCheck').checked) return proposalStatus(submissionText('rights_missing'),true,$('rightsCheck'));
    const submit=form.querySelector('button[type="submit"]');
    uploading=true;submit.disabled=true;
    proposalStatus(submissionText('uploading'));
    const path = `${currentUser.id}/${crypto.randomUUID()}.pdf`;
    try {
      if(!(await readSignature(file))) return proposalStatus(t('badPdf'),true,$('contribPdf'));
      const { error: uploadError } = await client.storage.from('score-submissions').upload(path, file, {
        contentType: 'application/pdf', cacheControl: '3600', upsert: false
      });
      if (uploadError) throw uploadError;
      const { error: insertError } = await client.from('score_submissions').insert({
        user_id: currentUser.id,
        title,
        composer,
        source_url: source,
        license_code: licenseCode,
        storage_path: path,
        status: 'pending'
      });
      if (insertError) throw insertError;
      proposalStatus(t('uploaded'));
      $('contributeForm').reset();
      $('contribFileLabel').textContent=$('contribFileLabel').dataset.emptyText || $('contribPdf').accept;
      await refreshStatus();
    } catch (error) {
      console.error('Compás submission failed:', error);
      proposalStatus(`${t('uploadError')} ${error.message || ''}`.trim(), true);
    } finally {
      uploading=false;submit.disabled=false;
    }
  }, true);

  function renderSharedScores(rows) {
    const host = $('sharedScores');
    host.replaceChildren();
    const title = document.createElement('h3');
    title.textContent=submissionText('catalog_title');
    host.append(title);
    if (!rows?.length) {
      const p = document.createElement('p'); p.textContent = t('noCatalog'); host.append(p); return;
    }
    const list = document.createElement('ul');
    rows.forEach(row => {
      const li = document.createElement('li');
      const label = document.createElement('span');
      label.textContent = `${row.title} — ${row.composer}`;
      const button = document.createElement('button');
      button.type = 'button'; button.textContent = t('open'); button.disabled = !hasAccess;
      button.addEventListener('click', async () => {
        if (!hasAccess) return;
        const { data, error } = await client.storage.from('score-submissions').createSignedUrl(row.storage_path, 600);
        if (error) { const detail = String(error.code || '') + ' ' + String(error.message || ''); return setStatus(/email rate limit exceeded|over_email_send_rate_limit/i.test(detail) ? t('rateLimit') : error.message, true); }
        try {
          const response=await fetch(data.signedUrl);
          if(!response.ok) throw new Error(t('readError'));
          const blob=await response.blob();
          document.dispatchEvent(new CustomEvent('compas-score',{detail:{blob,name:row.title}}));
          reader.scrollIntoView({block:'start'});
        } catch {setStatus(t('readError'),true);}
      });
      li.append(label, button); list.append(li);
    });
    host.append(list);
  }
  async function loadSharedScores() {
    const { data, error } = await client.from('score_submissions')
      .select('id,title,composer,storage_path,created_at')
      .eq('status','approved').order('created_at',{ascending:false});
    if (error) { console.warn('Could not load shared scores:', error.message); renderSharedScores([]); return; }
    renderSharedScores(data);
  }
  function initTranslations() {
    const paint = () => {
      refreshButton.textContent=t('refresh');
      if(statusEl.dataset.activeKey) statusEl.textContent=t(statusEl.dataset.activeKey);
      const target=$('contribStatus'), key=target.dataset.activeKey;
      if(key) target.textContent=submissionText(key)||t(key);
      const catalogTitle=$('sharedScores').querySelector('h3');
      if(catalogTitle) catalogTitle.textContent=submissionText('catalog_title');
      $('signInBtn').textContent = t('signIn'); $('signUpBtn').textContent = t('signUp');
      $('signOutBtn').textContent = t('signOut');
      resetButton.textContent = t('forgotPassword');
      updatePasswordButton.textContent = t('savePassword');
      newPasswordLabel.textContent = t('newPassword');
      $('uploadNotice').textContent = uploadNotice[lang()] || uploadNotice.es;
      if (ownerAccess) showOwnerAccess();
      else if (!currentUser) $('contributionCount').textContent = t('count').replace('{n}', '0');
      if (!hasAccess) $('accessGate').textContent = ready ? (currentUser ? t('locked') : t('login')) : t('setup');
    };
    $('languageSelect').addEventListener('change', paint);
    paint();
  }

  $('signInBtn').addEventListener('click', () => client && signIn());
  $('signUpBtn').addEventListener('click', () => client && signUp());
  resetButton.addEventListener('click', () => client && requestPasswordReset());
  updatePasswordButton.addEventListener('click', () => client && updatePassword());
  $('signOutBtn').addEventListener('click', () => client && signOut());
  const refreshButton = document.createElement('button');
  refreshButton.type='button'; refreshButton.className='refresh-status'; refreshButton.textContent=t('refresh');
  refreshButton.addEventListener('click', async () => { if (client) { await refreshStatus(); await loadSharedScores(); } });
  $('accountBox').append(refreshButton);
  initTranslations();

  if (!ready || !window.supabase?.createClient) {
    setSignedInUI(null); setReaderAccess(false, t('setup')); setStatus(t('setup'), true);
    $('signInBtn').disabled = true; $('signUpBtn').disabled = true;
    renderSharedScores([]);
    return;
  }
  client = window.supabase.createClient(config.url, config.anonKey, {
    auth: { persistSession:true, autoRefreshToken:true, detectSessionInUrl:true }
  });
  client.auth.onAuthStateChange((event, session) => {
    if (event === 'PASSWORD_RECOVERY') {
      recoveryMode = true; setSignedInUI(session?.user || null); newPasswordInput.focus(); setStatus(t('recoveryPrompt')); return;
    }
    setSignedInUI(session?.user || null);
    setStatus(session ? t('logged') : t('signedOut'));
    window.setTimeout(() => { refreshStatus(); loadSharedScores(); }, 0);
  });
  client.auth.getSession().then(async ({ data, error }) => {
    if (error) setStatus(error.message, true);
    setSignedInUI(data.session?.user || null);
    if (!recoveryMode) setStatus(data.session ? t('logged') : t('login'));
    await refreshStatus();
    await loadSharedScores();
  });
  document.addEventListener('visibilitychange', () => { if (!document.hidden && client && currentUser) refreshStatus(); });
})();
