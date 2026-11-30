/* Compás — audio and personal scores stay on-device; submitted contribution PDFs are uploaded for review. */
(() => {
  const $ = (id) => document.getElementById(id);
  const translations = {
    es: {
      page_title:'Compás — tu música, sin interrupciones', install:'Instalar en tablet', nav_scores:'Mis partituras', nav_library:'Biblioteca', nav_contribute:'Colaborar', eyebrow:'TU ATRIL DIGITAL', hero_title:'Sigue tocando.', hero_em:'Compás pasa página.', hero_desc:'Abre tu partitura, activa el micrófono y deja que la música marque el paso. Diseñado para tocar con las manos libres.', hero_open:'Abrir mis partituras', how_link:'Cómo funciona', privacy:'El audio se analiza en tu dispositivo; no se graba ni se sube.', art_listening:'Escuchando tu interpretación', your_scores:'TU REPERTORIO', reader_title:'Un atril para tus partituras', local_files:'Tus archivos se quedan en este dispositivo', open_pdf:'Abrir partitura PDF', link_xml:'Vincular MusicXML', no_score:'Ninguna partitura abierta', choose_pdf:'Elige un PDF para empezar', listen_mode:'Modo escucha', link_xml_help:'Vincula el MusicXML de esta obra para que Compás pueda seguir las notas.', activate_mic:'Activar micrófono', waiting_score:'Esperando partitura', progress:'Progreso estimado', previous_page:'Página anterior', next_page:'Página siguiente', auto_turn:'Pasar páginas automáticamente', while_playing:'Al avanzar por la música', reader_note:'El reconocimiento funciona mejor con melodías claras y un instrumento cerca de la tablet. Para interpretar PDFs, acompáñalos con el MusicXML de la misma edición.', empty_title:'Tu próxima página empieza aquí', empty_desc:'Abre un PDF desde la tablet. Puedes vincular su MusicXML para activar el seguimiento de notas y el cambio automático de página.', choose_score:'Elegir una partitura', open_repertoire:'REPERTORIO ABIERTO', free_scores:'Partituras gratuitas para descubrir', external_catalogs:'Catálogos externos con licencias y condiciones propias', open_license:'DOMINIO PÚBLICO · CREATIVE COMMONS', mutopia_desc:'Ediciones descargables de música clásica. Permite descargar, imprimir, interpretar y compartir según la licencia de cada edición.', explore_mutopia:'Explorar Mutopia', score_library:'BIBLIOTECA DE PARTITURAS', imslp_desc:'Gran biblioteca de partituras; el estado de derechos cambia según la obra, la edición y el país. Revisa cada ficha antes de descargar o compartir.', search_imslp:'Buscar en IMSLP', choral_repertoire:'REPERTORIO CORAL', cpdl_desc:'Partituras corales y vocales con información de autoría y licencia en las páginas de cada obra.', explore_cpdl:'Explorar CPDL', license_note:'Compás enlaza con los catálogos; no descarga ni vuelve a publicar sus archivos. El acceso gratuito no siempre significa que una edición pueda redistribuirse libremente.', community:'COMUNIDAD COMPÁS', share_score:'¿Compartes una partitura?', community_desc:'Ayuda a ampliar el repertorio abierto. Solo se aceptan obras que puedas compartir legalmente: dominio público o una licencia que permita su redistribución.', review_title:'Cada propuesta se revisa', review_desc:'Comprobamos atribución, fuente y licencia antes de añadir una obra al catálogo común.', work_title:'Título de la obra', composer:'Compositor/a', source_link:'Fuente o enlace', edition_license:'Licencia de la edición', select_license:'Selecciona una licencia', public_domain:'Dominio público verificado en España', other_license:'Otra licencia abierta (indicar en la fuente)', pdf_file:'Archivo PDF', select_pdf_size:'Selecciona un PDF de hasta 15 MB', title_placeholder:'Ej. Preludio en Do mayor', composer_placeholder:'Nombre del compositor', rights_confirm:'Confirmo que tengo derecho a compartir esta edición y acepto que se publique gratis si supera la revisión.', send_proposal:'Enviar propuesta', draft_notice:'Las propuestas se envían a revisión; solo las partituras aprobadas aparecen en el catálogo común.', simple:'SENCILLO, COMO DEBE SER', steps_title:'De la primera nota a la última página', step1_title:'Abre tu PDF', step1_desc:'Usa una partitura que ya tengas. El archivo se abre localmente en la tablet.', step2_title:'Vincula el MusicXML', step2_desc:'Permite comparar las notas escritas con las que detecta el micrófono.', step3_title:'Toca. Compás te sigue', step3_desc:'Activa la escucha y la página avanza conforme progresa la melodía.', footer:'Hecho para que la música no se detenga.', catalogs_licenses:'Catálogos y licencias', pdf_saved:'PDF · guardado en esta tablet', linked_musicxml:'MusicXML vinculado', mic_off:'Micrófono detenido', listening:'Escuchando', stop_listening:'Detener escucha', play_written:'Toca la melodía escrita en el MusicXML vinculado.', mic_permission:'Permite el acceso al micrófono en los ajustes del navegador.', mic_error:'No se pudo activar el micrófono. Comprueba los permisos y vuelve a intentarlo.', invalid_pdf:'Selecciona un archivo PDF válido.', file_too_large:'El archivo supera el límite de 15 MB.', draft_saved:'Borrador guardado en esta tablet. Aún no se ha enviado al catálogo común.', draft_error:'No se pudo guardar el borrador en este navegador.', pdf_error:'No se ha podido abrir este PDF. Prueba con otro archivo.', pdf_online:'Para mostrar PDFs, conecta la tablet a Internet y vuelve a cargar Compás.', xml_error:'El archivo MusicXML no parece válido.', no_notes:'No hay notas legibles en este MusicXML.', xml_ready:'notas preparadas. Activa el micro y toca la melodía principal.', xml_open_pdf:'MusicXML cargado. Ahora abre el PDF de esta misma edición.', finale:'¡Final de la obra! Puedes volver a empezar desde el principio.', select_pdf:'Selecciona un PDF de hasta 15 MB', session_only:'Abierto en esta sesión · almacenamiento no disponible', notes_ready:'notas preparadas. Abre un PDF y activa el micrófono.', start_install:'Instala Compás desde el menú de Chrome: «Añadir a pantalla de inicio».'
    },
    en: {
      page_title:'Compás — keep the music flowing', install:'Install on tablet', nav_scores:'My scores', nav_library:'Library', nav_contribute:'Contribute', eyebrow:'YOUR DIGITAL MUSIC STAND', hero_title:'Keep playing.', hero_em:'Compás turns the page.', hero_desc:'Open your score, turn on the microphone and let the music set the pace. Made for hands-free playing.', hero_open:'Open my scores', how_link:'How it works', privacy:'Audio is analyzed on your device; it is not recorded or uploaded.', art_listening:'Listening to your performance', your_scores:'YOUR REPERTOIRE', reader_title:'A music stand for your scores', local_files:'Your files stay on this device', open_pdf:'Open PDF score', link_xml:'Link MusicXML', no_score:'No score open', choose_pdf:'Choose a PDF to begin', listen_mode:'Listening mode', link_xml_help:'Link this piece’s MusicXML so Compás can follow the notes.', activate_mic:'Turn on microphone', waiting_score:'Waiting for score', progress:'Estimated progress', previous_page:'Previous page', next_page:'Next page', auto_turn:'Turn pages automatically', while_playing:'As the music progresses', reader_note:'Recognition works best with a clear melody and the instrument near the tablet. Pair PDFs with the MusicXML from the same edition.', empty_title:'Your next page starts here', empty_desc:'Open a PDF from your tablet. Link its MusicXML to enable note following and automatic page turns.', choose_score:'Choose a score', open_repertoire:'OPEN REPERTOIRE', free_scores:'Free scores to explore', external_catalogs:'External catalogs with their own licenses and terms', open_license:'PUBLIC DOMAIN · CREATIVE COMMONS', mutopia_desc:'Downloadable classical music editions. Download, print, perform and share according to each edition’s license.', explore_mutopia:'Explore Mutopia', score_library:'SHEET MUSIC LIBRARY', imslp_desc:'A large score library. Copyright status varies by work, edition and country; check each listing before downloading or sharing.', search_imslp:'Search IMSLP', choral_repertoire:'CHORAL REPERTOIRE', cpdl_desc:'Choral and vocal scores with author and license details on each work’s page.', explore_cpdl:'Explore CPDL', license_note:'Compás links to these catalogs; it does not download or republish their files. Free access does not always mean an edition can be redistributed.', community:'COMPÁS COMMUNITY', share_score:'Would you share a score?', community_desc:'Help grow the open repertoire. Only submit works you can legally share: public domain or a license that allows redistribution.', review_title:'Every submission is reviewed', review_desc:'We check attribution, source and license before adding a work to the shared catalog.', work_title:'Work title', composer:'Composer', source_link:'Source or link', edition_license:'Edition license', select_license:'Choose a license', public_domain:'Public domain verified in Spain', other_license:'Other open license (specify in source)', pdf_file:'PDF file', select_pdf_size:'Choose a PDF up to 15 MB', title_placeholder:'E.g. Prelude in C major', composer_placeholder:'Composer name', rights_confirm:'I confirm I have the right to share this edition and agree it may be published for free after review.', send_proposal:'Submit score', draft_notice:'Submissions are reviewed; only approved scores appear in the shared catalog.', simple:'SIMPLE BY DESIGN', steps_title:'From the first note to the final page', step1_title:'Open your PDF', step1_desc:'Use a score you already have. The file opens locally on your tablet.', step2_title:'Link MusicXML', step2_desc:'This lets Compás compare written notes with the notes detected by the microphone.', step3_title:'Play. Compás follows', step3_desc:'Turn on listening and the page advances as the melody progresses.', footer:'Made so the music never has to stop.', catalogs_licenses:'Catalogs and licenses', pdf_saved:'PDF · saved on this tablet', linked_musicxml:'MusicXML linked', mic_off:'Microphone stopped', listening:'Listening', stop_listening:'Stop listening', play_written:'Play the melody in the linked MusicXML.', mic_permission:'Allow microphone access in your browser settings.', mic_error:'Could not start the microphone. Check permissions and try again.', invalid_pdf:'Choose a valid PDF file.', file_too_large:'The file is over the 15 MB limit.', draft_saved:'Draft saved on this tablet. It has not been sent to the shared catalog.', draft_error:'Could not save the draft in this browser.', pdf_error:'Could not open this PDF. Try another file.', pdf_online:'Connect the tablet to the internet and reload Compás to display PDFs.', xml_error:'This does not appear to be a valid MusicXML file.', no_notes:'No readable notes were found in this MusicXML file.', xml_ready:'notes ready. Turn on the microphone and play the main melody.', xml_open_pdf:'MusicXML loaded. Now open the PDF from the same edition.', finale:'End of the piece! You can start again from the beginning.', select_pdf:'Choose a PDF up to 15 MB', session_only:'Open in this session · storage unavailable', notes_ready:'notes ready. Open a PDF and turn on the microphone.', start_install:'Install Compás from Chrome’s menu: “Add to Home screen”.'
    },
    fr: {
      page_title:'Compás — laissez la musique continuer', install:'Installer sur la tablette', nav_scores:'Mes partitions', nav_library:'Bibliothèque', nav_contribute:'Contribuer', eyebrow:'VOTRE PUPITRE NUMÉRIQUE', hero_title:'Continuez à jouer.', hero_em:'Compás tourne la page.', hero_desc:'Ouvrez votre partition, activez le micro et laissez la musique donner le rythme. Conçu pour jouer les mains libres.', hero_open:'Ouvrir mes partitions', how_link:'Comment ça marche', privacy:'L’audio est analysé sur votre appareil ; il n’est ni enregistré ni envoyé.', art_listening:'Écoute de votre interprétation', your_scores:'VOTRE RÉPERTOIRE', reader_title:'Un pupitre pour vos partitions', local_files:'Vos fichiers restent sur cet appareil', open_pdf:'Ouvrir une partition PDF', link_xml:'Associer un MusicXML', no_score:'Aucune partition ouverte', choose_pdf:'Choisissez un PDF pour commencer', listen_mode:'Mode écoute', link_xml_help:'Associez le MusicXML de cette œuvre pour que Compás suive les notes.', activate_mic:'Activer le microphone', waiting_score:'En attente d’une partition', progress:'Progression estimée', previous_page:'Page précédente', next_page:'Page suivante', auto_turn:'Tourner les pages automatiquement', while_playing:'Au fil de la musique', reader_note:'La reconnaissance fonctionne mieux avec une mélodie claire et l’instrument près de la tablette. Associez le PDF au MusicXML de la même édition.', empty_title:'Votre prochaine page commence ici', empty_desc:'Ouvrez un PDF depuis la tablette. Associez son MusicXML pour suivre les notes et tourner les pages automatiquement.', choose_score:'Choisir une partition', open_repertoire:'RÉPERTOIRE OUVERT', free_scores:'Partitions gratuites à découvrir', external_catalogs:'Catalogues externes avec leurs propres licences et conditions', open_license:'DOMAINE PUBLIC · CREATIVE COMMONS', mutopia_desc:'Éditions de musique classique à télécharger. Téléchargez, imprimez, jouez et partagez selon la licence de chaque édition.', explore_mutopia:'Explorer Mutopia', score_library:'BIBLIOTHÈQUE DE PARTITIONS', imslp_desc:'Grande bibliothèque de partitions. Les droits varient selon l’œuvre, l’édition et le pays ; vérifiez chaque notice avant le téléchargement ou le partage.', search_imslp:'Rechercher sur IMSLP', choral_repertoire:'RÉPERTOIRE CHORAL', cpdl_desc:'Partitions chorales et vocales avec les informations d’auteur et de licence sur chaque page.', explore_cpdl:'Explorer CPDL', license_note:'Compás renvoie vers ces catalogues et ne télécharge ni ne republie leurs fichiers. L’accès gratuit ne signifie pas toujours qu’une édition peut être redistribuée.', community:'COMMUNAUTÉ COMPÁS', share_score:'Vous partagez une partition ?', community_desc:'Aidez à enrichir le répertoire ouvert. Proposez uniquement des œuvres partageables légalement : domaine public ou licence autorisant la redistribution.', review_title:'Chaque proposition est vérifiée', review_desc:'Nous vérifions l’attribution, la source et la licence avant l’ajout au catalogue commun.', work_title:'Titre de l’œuvre', composer:'Compositeur·rice', source_link:'Source ou lien', edition_license:'Licence de l’édition', select_license:'Choisir une licence', public_domain:'Domaine public vérifié en Espagne', other_license:'Autre licence libre (préciser la source)', pdf_file:'Fichier PDF', select_pdf_size:'Choisissez un PDF de 15 Mo maximum', title_placeholder:'Ex. Prélude en do majeur', composer_placeholder:'Nom du compositeur', rights_confirm:'Je confirme avoir le droit de partager cette édition et j’accepte sa publication gratuite après vérification.', send_proposal:'Envoyer la proposition', draft_notice:'Les propositions sont vérifiées ; seules les partitions approuvées apparaissent dans le catalogue commun.', simple:'SIMPLE, TOUT SIMPLEMENT', steps_title:'De la première note à la dernière page', step1_title:'Ouvrez votre PDF', step1_desc:'Utilisez une partition que vous possédez déjà. Le fichier s’ouvre sur la tablette.', step2_title:'Associez le MusicXML', step2_desc:'Compás peut comparer les notes écrites à celles détectées par le microphone.', step3_title:'Jouez. Compás vous suit', step3_desc:'Activez l’écoute ; la page avance avec la mélodie.', footer:'Pour que la musique ne s’arrête jamais.', catalogs_licenses:'Catalogues et licences', pdf_saved:'PDF · enregistré sur cette tablette', linked_musicxml:'MusicXML associé', mic_off:'Microphone arrêté', listening:'Écoute en cours', stop_listening:'Arrêter l’écoute', play_written:'Jouez la mélodie du MusicXML associé.', mic_permission:'Autorisez le microphone dans les paramètres du navigateur.', mic_error:'Impossible d’activer le microphone. Vérifiez les autorisations et réessayez.', invalid_pdf:'Choisissez un fichier PDF valide.', file_too_large:'Le fichier dépasse la limite de 15 Mo.', draft_saved:'Brouillon enregistré sur cette tablette. Il n’a pas été envoyé au catalogue commun.', draft_error:'Impossible d’enregistrer le brouillon dans ce navigateur.', pdf_error:'Impossible d’ouvrir ce PDF. Essayez un autre fichier.', pdf_online:'Connectez la tablette à Internet et rechargez Compás pour afficher les PDF.', xml_error:'Ce fichier ne semble pas être un MusicXML valide.', no_notes:'Aucune note lisible dans ce fichier MusicXML.', xml_ready:'notes prêtes. Activez le micro et jouez la mélodie principale.', xml_open_pdf:'MusicXML chargé. Ouvrez maintenant le PDF de la même édition.', finale:'Fin de l’œuvre ! Vous pouvez reprendre depuis le début.', select_pdf:'Choisissez un PDF de 15 Mo maximum', session_only:'Ouvert dans cette session · stockage indisponible', notes_ready:'notes prêtes. Ouvrez un PDF et activez le micro.', start_install:'Dans le menu de Chrome, choisissez « Ajouter à l’écran d’accueil ». '
    },
    de: {
      page_title:'Compás — Musik ohne Unterbrechung', install:'Auf dem Tablet installieren', nav_scores:'Meine Noten', nav_library:'Bibliothek', nav_contribute:'Mitwirken', eyebrow:'IHR DIGITALER NOTENSTÄNDER', hero_title:'Spielen Sie weiter.', hero_em:'Compás blättert um.', hero_desc:'Öffnen Sie Ihre Noten, aktivieren Sie das Mikrofon und lassen Sie die Musik das Tempo vorgeben. Für freihändiges Spielen.', hero_open:'Meine Noten öffnen', how_link:'So funktioniert es', privacy:'Der Ton wird auf Ihrem Gerät analysiert, nicht aufgenommen oder hochgeladen.', art_listening:'Ihre Interpretation wird erkannt', your_scores:'IHR REPERTOIRE', reader_title:'Ein Notenständer für Ihre Partituren', local_files:'Ihre Dateien bleiben auf diesem Gerät', open_pdf:'PDF-Partitur öffnen', link_xml:'MusicXML verknüpfen', no_score:'Keine Partitur geöffnet', choose_pdf:'Wählen Sie ein PDF aus', listen_mode:'Mithörmodus', link_xml_help:'Verknüpfen Sie das MusicXML dieser Ausgabe, damit Compás den Noten folgen kann.', activate_mic:'Mikrofon aktivieren', waiting_score:'Warte auf eine Partitur', progress:'Geschätzter Fortschritt', previous_page:'Vorherige Seite', next_page:'Nächste Seite', auto_turn:'Seiten automatisch umblättern', while_playing:'Während des Spielens', reader_note:'Die Erkennung funktioniert am besten mit einer klaren Melodie und dem Instrument in Tablet-Nähe. Verknüpfen Sie das PDF mit dem MusicXML derselben Ausgabe.', empty_title:'Hier beginnt Ihre nächste Seite', empty_desc:'Öffnen Sie ein PDF auf dem Tablet. Verknüpfen Sie das MusicXML, um Notenverfolgung und automatisches Umblättern zu aktivieren.', choose_score:'Partitur auswählen', open_repertoire:'FREIES REPERTOIRE', free_scores:'Kostenlose Noten entdecken', external_catalogs:'Externe Kataloge mit eigenen Lizenzen und Bedingungen', open_license:'GEMEINFREI · CREATIVE COMMONS', mutopia_desc:'Klassische Notenausgaben zum Herunterladen. Nutzung, Druck, Aufführung und Weitergabe richten sich nach der Lizenz der jeweiligen Ausgabe.', explore_mutopia:'Mutopia entdecken', score_library:'NOTENBIBLIOTHEK', imslp_desc:'Große Notenbibliothek. Der Urheberrechtsstatus hängt von Werk, Ausgabe und Land ab. Prüfen Sie jeden Eintrag vor dem Herunterladen oder Teilen.', search_imslp:'IMSLP durchsuchen', choral_repertoire:'CHORREPERTOIRE', cpdl_desc:'Chor- und Vokalnoten mit Angaben zu Urhebern und Lizenzen auf den jeweiligen Werkseiten.', explore_cpdl:'CPDL entdecken', license_note:'Compás verlinkt auf diese Kataloge und lädt ihre Dateien nicht herunter oder erneut hoch. Kostenloser Zugriff bedeutet nicht immer, dass eine Ausgabe weiterverbreitet werden darf.', community:'COMPÁS-GEMEINSCHAFT', share_score:'Möchten Sie Noten teilen?', community_desc:'Erweitern Sie das offene Repertoire. Reichen Sie nur Werke ein, die Sie rechtmäßig teilen dürfen: gemeinfrei oder mit einer Weitergabe erlaubenden Lizenz.', review_title:'Jeder Vorschlag wird geprüft', review_desc:'Vor der Aufnahme prüfen wir Quellenangabe, Herkunft und Lizenz.', work_title:'Titel des Werks', composer:'Komponist/in', source_link:'Quelle oder Link', edition_license:'Lizenz der Ausgabe', select_license:'Lizenz auswählen', public_domain:'Gemeinfreiheit in Spanien geprüft', other_license:'Andere freie Lizenz (Quelle angeben)', pdf_file:'PDF-Datei', select_pdf_size:'PDF bis zu 15 MB auswählen', title_placeholder:'Z. B. Präludium in C-Dur', composer_placeholder:'Name des Komponisten', rights_confirm:'Ich bestätige, dass ich diese Ausgabe teilen darf und stimme einer kostenlosen Veröffentlichung nach der Prüfung zu.', send_proposal:'Vorschlag senden', draft_notice:'Vorschläge werden geprüft; nur genehmigte Noten erscheinen im gemeinsamen Katalog.', simple:'EINFACH GEMACHT', steps_title:'Von der ersten Note bis zur letzten Seite', step1_title:'PDF öffnen', step1_desc:'Verwenden Sie eine vorhandene Partitur. Die Datei wird lokal auf dem Tablet geöffnet.', step2_title:'MusicXML verknüpfen', step2_desc:'So kann Compás geschriebene Noten mit den vom Mikrofon erkannten Noten vergleichen.', step3_title:'Spielen. Compás folgt', step3_desc:'Aktivieren Sie das Mithören; die Seite blättert mit der Melodie weiter.', footer:'Damit die Musik nie aufhören muss.', catalogs_licenses:'Kataloge und Lizenzen', pdf_saved:'PDF · auf diesem Tablet gespeichert', linked_musicxml:'MusicXML verknüpft', mic_off:'Mikrofon ausgeschaltet', listening:'Hört zu', stop_listening:'Mithören beenden', play_written:'Spielen Sie die Melodie im verknüpften MusicXML.', mic_permission:'Erlauben Sie den Mikrofonzugriff in den Browsereinstellungen.', mic_error:'Mikrofon konnte nicht aktiviert werden. Prüfen Sie die Berechtigungen und versuchen Sie es erneut.', invalid_pdf:'Wählen Sie eine gültige PDF-Datei aus.', file_too_large:'Die Datei überschreitet die Grenze von 15 MB.', draft_saved:'Entwurf auf diesem Tablet gespeichert. Noch nicht an den gemeinsamen Katalog gesendet.', draft_error:'Entwurf konnte in diesem Browser nicht gespeichert werden.', pdf_error:'Dieses PDF konnte nicht geöffnet werden. Versuchen Sie eine andere Datei.', pdf_online:'Verbinden Sie das Tablet mit dem Internet und laden Sie Compás neu, um PDFs anzuzeigen.', xml_error:'Diese MusicXML-Datei scheint ungültig zu sein.', no_notes:'Keine lesbaren Noten in dieser MusicXML-Datei gefunden.', xml_ready:'Noten bereit. Aktivieren Sie das Mikrofon und spielen Sie die Hauptmelodie.', xml_open_pdf:'MusicXML geladen. Öffnen Sie nun das PDF derselben Ausgabe.', finale:'Ende des Stücks! Sie können von vorn beginnen.', select_pdf:'PDF bis zu 15 MB auswählen', session_only:'In dieser Sitzung geöffnet · Speicher nicht verfügbar', notes_ready:'Noten bereit. Öffnen Sie ein PDF und aktivieren Sie das Mikrofon.', start_install:'Wählen Sie im Chrome-Menü „Zum Startbildschirm hinzufügen“. '
    }
  };
  for (const [code, strings] of Object.entries({"es":{"account_eyebrow":"ANTES DE EMPEZAR","account_title":"Crea tu cuenta para colaborar","account_requirement":"Compás es gratis. Para desbloquear el atril tendrás que enviar dos partituras que puedas compartir y esperar a que se aprueben.","account_step1":"Crea tu cuenta e inicia sesión.","account_step2":"Envía dos partituras PDF desde «Colaborar».","account_step3":"Cuando se aprueben, podrás abrir tus partituras y usar el atril.","account_legend":"Tu cuenta Compás","email_label":"Correo electrónico","password_label":"Contraseña","display_name_label":"Nombre visible (opcional)","sign_in":"Iniciar sesión","create_account":"Crear cuenta","sign_out":"Cerrar sesión","account_login_prompt":"Crea una cuenta o inicia sesión para enviar partituras.","go_contribute":"Ir a Colaborar para enviar los PDF →"},"en":{"account_eyebrow":"BEFORE YOU START","account_title":"Create an account to contribute","account_requirement":"Compás is free. To unlock the music stand, submit two scores you are allowed to share and wait for approval.","account_step1":"Create an account and sign in.","account_step2":"Submit two PDF scores using “Contribute”.","account_step3":"Once approved, you can open your scores and use the music stand.","account_legend":"Your Compás account","email_label":"Email address","password_label":"Password","display_name_label":"Display name (optional)","sign_in":"Sign in","create_account":"Create account","sign_out":"Sign out","account_login_prompt":"Create an account or sign in to submit scores.","go_contribute":"Go to Contribute to submit PDFs →"},"fr":{"account_eyebrow":"AVANT DE COMMENCER","account_title":"Créez un compte pour contribuer","account_requirement":"Compás est gratuit. Pour débloquer le pupitre, envoyez deux partitions que vous avez le droit de partager et attendez leur approbation.","account_step1":"Créez un compte et connectez-vous.","account_step2":"Envoyez deux partitions PDF depuis « Contribuer ».","account_step3":"Après approbation, vous pourrez ouvrir vos partitions et utiliser le pupitre.","account_legend":"Votre compte Compás","email_label":"Adresse e-mail","password_label":"Mot de passe","display_name_label":"Nom affiché (facultatif)","sign_in":"Se connecter","create_account":"Créer un compte","sign_out":"Se déconnecter","account_login_prompt":"Créez un compte ou connectez-vous pour envoyer des partitions.","go_contribute":"Aller à Contribuer pour envoyer les PDF →"},"de":{"account_eyebrow":"BEVOR SIE BEGINNEN","account_title":"Erstellen Sie ein Konto und teilen Sie Noten","account_requirement":"Compás ist kostenlos. Zum Freischalten des Notenständers reichen Sie zwei Noten ein, die Sie teilen dürfen, und warten Sie auf die Genehmigung.","account_step1":"Erstellen Sie ein Konto und melden Sie sich an.","account_step2":"Reichen Sie zwei PDF-Partituren unter „Mitwirken“ ein.","account_step3":"Nach der Genehmigung können Sie Ihre Noten öffnen und den Notenständer nutzen.","account_legend":"Ihr Compás-Konto","email_label":"E-Mail-Adresse","password_label":"Passwort","display_name_label":"Anzeigename (optional)","sign_in":"Anmelden","create_account":"Konto erstellen","sign_out":"Abmelden","account_login_prompt":"Erstellen Sie ein Konto oder melden Sie sich an, um Noten einzureichen.","go_contribute":"Zu Mitwirken gehen und PDFs einreichen →"}})) Object.assign(translations[code], strings);
  let language = localStorage.getItem('compas-language') || 'es';
  const tr = key => translations[language]?.[key] || translations.es[key] || key;
  function applyLanguage(code) {
    language = translations[code] ? code : 'es';
    localStorage.setItem('compas-language', language);
    document.documentElement.lang = ({es:'es-ES',en:'en',fr:'fr',de:'de'})[language];
    document.title = tr('page_title');
    document.querySelectorAll('[data-i18n]').forEach(el => { const key=el.dataset.i18n; if (tr(key)) el.textContent=tr(key); });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => { el.placeholder=tr(el.dataset.i18nPlaceholder); });
    document.querySelectorAll('[data-i18n-aria]').forEach(el => { el.setAttribute('aria-label',tr(el.dataset.i18nAria)); });
    $('languageSelect').value = language;
    $('languageSelect').setAttribute('aria-label', ({es:'Idioma',en:'Language',fr:'Langue',de:'Sprache'})[language]);
    $('contribFileLabel').textContent = tr('select_pdf');
    $('installBtn').textContent = ({es:'Instalar app',en:'Install app',fr:'Installer l’app',de:'App installieren'})[language];
    if (listening) { $('listenBtn').textContent=tr('stop_listening'); $('listenStatus').textContent=tr('listening'); $('listenHelp').textContent=tr('play_written'); }
  }
  $('languageSelect').addEventListener('change',e=>applyLanguage(e.target.value));
  const pdfInput = $('pdfInput'), xmlInput = $('xmlInput');
  let pdfDoc = null, page = 1, pageCount = 0, pdfBlob = null, pdfUrl = null;
  let expected = [], cursor = 0, audioCtx = null, analyser = null, micStream = null, listening = false;
  let lastMidi = null, samePitchCount = 0, lastAcceptedAt = 0, lastMicTick = 0, renderToken = 0;
  const noteNames = ['Do','Do♯','Re','Re♯','Mi','Fa','Fa♯','Sol','Sol♯','La','La♯','Si'];
  applyLanguage(language);

  if (window.pdfjsLib) {
    pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
  }

  const openPdf = async (blob, name, save = true) => {
    if (!window.pdfjsLib) return showPdfError(tr('pdf_online'));
    pdfBlob = blob;
    if (pdfUrl) URL.revokeObjectURL(pdfUrl);
    pdfUrl = URL.createObjectURL(blob);
    $('emptyState').hidden = true;
    $('pdfCanvas').hidden = false;
    $('pdfLoading').hidden = false;
    $('scoreTitle').textContent = name;
    $('scoreMeta').textContent = tr('pdf_saved');
    try {
      pdfDoc = await pdfjsLib.getDocument({ url: pdfUrl }).promise;
      pageCount = pdfDoc.numPages;
      page = 1;
      $('pageTotal').textContent = pageCount;
      $('listenBtn').disabled = expected.length === 0;
      $('listenHelp').textContent = expected.length ? tr('play_written') : tr('link_xml_help');
      $('pdfLoading').hidden = true;
      await renderPage();
      if (save) await persist('pdf', { blob, name });
      updateProgressUI();
    } catch (err) {
      console.error(err);
      showPdfError(tr('pdf_error'));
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
      if (!parsed.length) throw new Error(tr('no_notes'));
      expected = parsed;
      cursor = 0; lastMidi = null; updateProgressUI();
      $('listenBtn').disabled = !pdfDoc;
      $('listenHelp').textContent = pdfDoc ? `${expected.length} ${tr('xml_ready')}` : tr('xml_open_pdf');
      $('scoreMeta').textContent = `${file.name} · ${tr('linked_musicxml')}`;
      await persist('xml', { xml, name: file.name });
    } catch (err) { alert(err.message || tr('xml_error')); }
    xmlInput.value = '';
  });

  const contributionFile = $('contribPdf');
  contributionFile.addEventListener('change', () => {
    const file = contributionFile.files?.[0];
    $('contribFileLabel').textContent = file ? `${file.name} · ${(file.size / 1048576).toFixed(1)} MB` : tr('select_pdf');
  });
  function parseMusicXml(xml) {
    const doc = new DOMParser().parseFromString(xml, 'application/xml');
    if (doc.querySelector('parsererror')) throw new Error(tr('xml_error'));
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
  $('autoToggle').addEventListener('change', () => { if (!expected.length) $('listenHelp').textContent = tr('link_xml_help'); });

  $('listenBtn').addEventListener('click', async () => {
    if (listening) return stopListening();
    try {
      micStream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false } });
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      const source = audioCtx.createMediaStreamSource(micStream);
      analyser = audioCtx.createAnalyser(); analyser.fftSize = 4096; analyser.smoothingTimeConstant = .15;
      source.connect(analyser); listening = true;
      $('listenBtn').textContent = tr('stop_listening'); $('listenBtn').classList.add('active'); $('listenLed').classList.add('active');
      $('listenStatus').textContent = tr('listening'); $('listenHelp').textContent = tr('play_written');
      listenLoop();
    } catch (err) {
      $('listenHelp').textContent = err.name === 'NotAllowedError' ? tr('mic_permission') : tr('mic_error');
    }
  });
  function stopListening() {
    listening = false;
    micStream?.getTracks().forEach(t => t.stop()); micStream = null;
    audioCtx?.close(); audioCtx = null; analyser = null;
    $('listenBtn').textContent = tr('activate_mic'); $('listenBtn').classList.remove('active'); $('listenLed').classList.remove('active');
    $('listenStatus').textContent = tr('listen_mode'); $('pitchHz').textContent = tr('mic_off');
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
    if (cursor >= expected.length) $('listenHelp').textContent = tr('finale');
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
    catch { $('scoreMeta').textContent = tr('session_only'); }
  }
  async function restore() {
    try {
      const db = await dbPromise;
      const get = key => new Promise((resolve, reject) => { const req=db.transaction('files').objectStore('files').get(key); req.onsuccess=()=>resolve(req.result); req.onerror=()=>reject(req.error); });
      const [savedPdf, savedXml] = await Promise.all([get('pdf'),get('xml')]);
      if (savedXml?.xml) { expected = parseMusicXml(savedXml.xml); $('listenHelp').textContent = `${expected.length} ${tr('notes_ready')}`; }
      if (savedPdf?.blob) await openPdf(savedPdf.blob, savedPdf.name || 'Mi partitura', false);
    } catch { /* Primera visita o almacenamiento local bloqueado. */ }
  }
  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) navigator.serviceWorker.register('sw.js').catch(()=>{});
  restore();

  Object.assign(translations.es, {install:'Instalar app', install_help_ios:'En Safari: toca Compartir y elige “Añadir a pantalla de inicio”. Después toca Añadir.', install_help_android:'En Chrome: toca ⋮ y elige “Instalar aplicación” o “Añadir a pantalla de inicio”.', install_help_other:'Abre Compás en Safari (iPhone) o Chrome (Android) y usa el menú Compartir o ⋮ para añadirla a la pantalla de inicio.'});
  Object.assign(translations.en, {install:'Install app', install_help_ios:'In Safari, tap Share, choose “Add to Home Screen”, then tap Add.', install_help_android:'In Chrome, tap ⋮ and choose “Install app” or “Add to Home screen”.', install_help_other:'Open Compás in Safari on iPhone or Chrome on Android, then use Share or ⋮ to add it to your home screen.'});
  Object.assign(translations.fr, {install:'Installer l’app', install_help_ios:'Dans Safari, touchez Partager, choisissez « Sur l’écran d’accueil », puis touchez Ajouter.', install_help_android:'Dans Chrome, touchez ⋮ puis « Installer l’application » ou « Ajouter à l’écran d’accueil ».', install_help_other:'Ouvrez Compás dans Safari sur iPhone ou Chrome sur Android, puis utilisez Partager ou ⋮.'});
  Object.assign(translations.de, {install:'App installieren', install_help_ios:'Tippe in Safari auf Teilen, wähle „Zum Home-Bildschirm“ und tippe auf Hinzufügen.', install_help_android:'Tippe in Chrome auf ⋮ und wähle „App installieren“ oder „Zum Startbildschirm hinzufügen“.', install_help_other:'Öffne Compás in Safari auf dem iPhone oder Chrome auf Android und nutze Teilen oder ⋮.'});
  let installEvent;
  const standalone = () => window.matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
  if (standalone()) $('installBtn').hidden = true; else $('installBtn').hidden = false;
  window.addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); installEvent = e; });
  window.addEventListener('appinstalled', () => { $('installBtn').hidden = true; installEvent = null; });
  $('installBtn').addEventListener('click', async () => {
    if (standalone()) return;
    if (installEvent) { installEvent.prompt(); await installEvent.userChoice; installEvent = null; return; }
    const os = /iphone|ipad|ipod/i.test(navigator.userAgent) ? 'ios' : /android/i.test(navigator.userAgent) ? 'android' : 'other';
    alert(tr('install_help_' + os));
  });
})();
