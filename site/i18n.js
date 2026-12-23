// Mapped Out translations: English, German, French, Italian, Japanese.
// The app is written in English. Every piece of text on screen (and on the map and share picture) is looked up
// here by its English wording: first as an exact phrase, then by pattern (for text with names, times and numbers in it).
// Lift, run, village and hut names stay as the resort writes them.
(function () {
  const LANGS = ['en', 'de', 'fr', 'it', 'ja'];
  const LOCALE = { en: 'en-US', de: 'de-DE', fr: 'fr-FR', it: 'it-IT', ja: 'ja-JP' };
  const IX = { de: 0, fr: 1, it: 2, ja: 3 };
  let lang = (() => { let v = null; try { v = localStorage.getItem('lang'); } catch (e) {}
    if (!v) { const n = (navigator.language || 'en').slice(0, 2).toLowerCase(); v = LANGS.includes(n) ? n : 'en'; }
    return LANGS.includes(v) ? v : 'en'; })();

  // ---------- exact phrases: English | Deutsch | Français | Italiano | 日本語 ----------
  const X = [
    // tabs and screens
    ['Plan', 'Plan', 'Plan', 'Piano', 'プラン'],
    ['Your day', 'Dein Tag', 'Ma journée', 'Giornata', '1日の予定'],
    ['Directions', 'Navigation', 'Itinéraire', 'Indicazioni', '道案内'],
    ['Map', 'Karte', 'Carte', 'Mappa', 'マップ'],
    ['Conditions', 'Schnee', 'Conditions', 'Condizioni', '雪・天気'],
    ['Settings', 'Einstellungen', 'Réglages', 'Impostazioni', '設定'],
    ['Screens', 'Bildschirme', 'Écrans', 'Schermate', '画面'],
    ['Back', 'Zurück', 'Retour', 'Indietro', '戻る'],
    ['Next', 'Weiter', 'Suivant', 'Avanti', '次へ'],
    ['Continue', 'Weiter', 'Continuer', 'Continua', '次へ'],
    ['Done', 'Fertig', 'OK', 'Fatto', '完了'],
    ['Build my day', 'Meinen Tag planen', 'Créer ma journée', 'Crea la mia giornata', '1日を作成'],
    ['Start over', 'Neu beginnen', 'Recommencer', 'Ricomincia', '最初からやり直す'],
    ['Starting a new day', 'Ein neuer Tag beginnt', 'Nouvelle journée', 'Nuova giornata', '新しい1日を始めます'],
    // welcome and settings
    ['Welcome to', 'Willkommen bei', 'Bienvenue sur', 'Benvenuto su', 'ようこそ'],
    ['Get started', 'Los geht’s', 'Commencer', 'Inizia', 'はじめる'],
    ['Ski more. Wander less.', 'Mehr fahren. Weniger suchen.', 'Skiez plus. Cherchez moins.', 'Più sci. Meno giri a vuoto.', 'もっと滑ろう。迷わずに。'],
    ['Language', 'Sprache', 'Langue', 'Lingua', '言語'],
    ['Units', 'Einheiten', 'Unités', 'Unità', '単位'],
    ['Imperial', 'Imperial', 'Impérial', 'Imperiale', 'フィート'],
    ['Metric', 'Metrisch', 'Métrique', 'Metrico', 'メートル'],
    ['°F · inches · feet', '°F · Zoll · Fuß', '°F · pouces · pieds', '°F · pollici · piedi', '°F・in・ft'],
    ['°C · cm · metres', '°C · cm · Meter', '°C · cm · mètres', '°C · cm · metri', '°C・cm・m'],
    ['Clock', 'Uhrzeit', 'Heure', 'Orario', '時刻表示'],
    ['12-hour', '12 Std.', '12 h', '12 ore', '12時間制'],
    ['24-hour', '24 Std.', '24 h', '24 ore', '24時間制'],
    ['Soon', 'Bald', 'Bientôt', 'Presto', '近日'],
    // resort step
    ['Where are you skiing?', 'Wo fährst du Ski?', 'Où skiez-vous ?', 'Dove scii?', 'どこで滑りますか？'],
    ['Resort or village', 'Skigebiet oder Ort', 'Station ou village', 'Comprensorio o paese', 'スキー場または村'],
    ['Search resorts or villages', 'Skigebiete oder Orte suchen', 'Chercher une station ou un village', 'Cerca comprensori o paesi', 'スキー場や村を検索'],
    ['Resort', 'Skigebiet', 'Station', 'Comprensorio', 'スキー場'],
    ['Resorts', 'Skigebiete', 'Stations', 'Comprensori', 'スキー場'],
    ['Recent', 'Zuletzt', 'Récentes', 'Recenti', '最近'],
    ['No resort matches. More are on the way.', 'Kein Skigebiet gefunden. Weitere kommen bald.', 'Aucune station trouvée. D’autres arrivent bientôt.', 'Nessun comprensorio trovato. Altri in arrivo.', '該当するスキー場がありません。今後追加されます。'],
    ['More resorts are on the way.', 'Weitere Skigebiete kommen bald.', 'D’autres stations arrivent bientôt.', 'Altri comprensori in arrivo.', 'スキー場は今後も追加されます。'],
    ['More', 'Weitere', 'Autres', 'Altri', 'その他'],
    ['Austria', 'Österreich', 'Autriche', 'Austria', 'オーストリア'],
    ['France', 'Frankreich', 'France', 'Francia', 'フランス'],
    ['Switzerland', 'Schweiz', 'Suisse', 'Svizzera', 'スイス'],
    ['Italy', 'Italien', 'Italie', 'Italia', 'イタリア'],
    ['Canada', 'Kanada', 'Canada', 'Canada', 'カナダ'],
    ['United States', 'USA', 'États-Unis', 'Stati Uniti', 'アメリカ'],
    ['Japan', 'Japan', 'Japon', 'Giappone', '日本'],
    ['Germany', 'Deutschland', 'Allemagne', 'Germania', 'ドイツ'],
    // choose step
    ['What would you like to do?', 'Was möchtest du tun?', 'Que voulez-vous faire ?', 'Cosa vuoi fare?', '何をしますか？'],
    ['Plan my day', 'Meinen Tag planen', 'Planifier ma journée', 'Pianifica la giornata', '1日のプランを作る'],
    ['A full itinerary: lifts, runs, lunch, back on time', 'Ein ganzer Tagesplan: Lifte, Pisten, Mittagessen, pünktlich zurück', 'Un programme complet : remontées, pistes, déjeuner, retour à l’heure', 'Un itinerario completo: impianti, piste, pranzo, rientro puntuale', 'リフト、コース、ランチ、時間どおりの帰着まで1日のプラン'],
    ['Get directions', 'Weg finden', 'Trouver mon chemin', 'Indicazioni', '道案内'],
    ['The way from where you are to any lift, run or village', 'Der Weg von hier zu jedem Lift, jeder Piste oder jedem Ort', 'Le chemin d’ici vers une remontée, une piste ou un village', 'La strada da dove sei a qualsiasi impianto, pista o paese', '現在地から好きなリフト、コース、村までのルート'],
    ['To any lift, run or village', 'Zu jedem Lift, jeder Piste oder jedem Ort', 'Vers une remontée, une piste ou un village', 'Verso un impianto, una pista o un paese', 'リフト、コース、村へ'],
    // route step
    ['Plan your route', 'Plane deine Route', 'Votre parcours', 'Pianifica il percorso', 'ルートを決める'],
    ['Ski buses', 'Skibusse', 'Navettes ski', 'Skibus', 'スキーバス'],
    ['Use', 'Nutzen', 'Oui', 'Usa', '使う'],
    ["Don't use", 'Nicht nutzen', 'Non', 'Non usare', '使わない'],
    ['Start', 'Start', 'Départ', 'Partenza', 'スタート'],
    ['Finish', 'Ziel', 'Arrivée', 'Arrivo', 'ゴール'],
    ['Stop on the way', 'Zwischenstopp', 'Étape', 'Tappa', '途中の立ち寄り'],
    ['Add a stop', 'Stopp hinzufügen', 'Ajouter une étape', 'Aggiungi una tappa', '立ち寄りを追加'],
    ['Optional', 'Optional', 'Facultatif', 'Facoltativo', '任意'],
    ['Where you started', 'Wo du gestartet bist', 'Votre point de départ', 'Dove sei partito', 'スタート地点'],
    ['Lunch there', 'Mittagessen dort', 'Déjeuner sur place', 'Pranzo lì', 'そこでランチ'],
    ['Around midday', 'Gegen Mittag', 'Vers midi', 'Verso mezzogiorno', 'お昼ごろ'],
    ['Finish at the bottom of', 'Ziel an der Talstation von', 'Arrivée au bas de', 'Arrivo alla partenza di', 'ゴールは次の山麓駅'],
    ['bottom station', 'Talstation', 'gare de départ', 'stazione a valle', '山麓駅'],
    ['Village', 'Ort', 'Village', 'Paese', '村'],
    ['On the mountain', 'Am Berg', 'Sur la montagne', 'In montagna', '山の上'],
    ['Where do you start?', 'Wo startest du?', 'Où commencez-vous ?', 'Da dove parti?', 'どこから始めますか？'],
    ['Add a stop on the way', 'Zwischenstopp hinzufügen', 'Ajouter une étape', 'Aggiungi una tappa', '途中の立ち寄りを追加'],
    ['Where do you finish?', 'Wo hörst du auf?', 'Où finissez-vous ?', 'Dove finisci?', 'どこで終わりますか？'],
    ['Where are you?', 'Wo bist du?', 'Où êtes-vous ?', 'Dove sei?', '現在地は？'],
    ['Where to?', 'Wohin?', 'Où allez-vous ?', 'Dove vai?', '行き先は？'],
    ['Where for lunch?', 'Wo zu Mittag essen?', 'Où déjeuner ?', 'Dove pranzi?', 'ランチはどこで？'],
    ['Search huts and villages', 'Hütten und Orte suchen', 'Chercher refuges et villages', 'Cerca rifugi e paesi', 'ヒュッテや村を検索'],
    ['Search villages, huts, lifts', 'Orte, Hütten, Lifte suchen', 'Chercher villages, refuges, remontées', 'Cerca paesi, rifugi, impianti', '村、ヒュッテ、リフトを検索'],
    ['All', 'Alle', 'Tout', 'Tutti', 'すべて'],
    ['Villages', 'Orte', 'Villages', 'Paesi', '村'],
    ['Après-ski', 'Après-Ski', 'Après-ski', 'Après-ski', 'アフタースキー'],
    ['Huts', 'Hütten', 'Refuges', 'Rifugi', 'ヒュッテ'],
    ['Lifts', 'Lifte', 'Remontées', 'Impianti', 'リフト'],
    ['Best hut on my route', 'Beste Hütte auf meiner Route', 'Le meilleur refuge sur mon parcours', 'Il miglior rifugio sul percorso', 'ルート上のおすすめヒュッテ'],
    ['We pick one near you at lunchtime', 'Wir wählen mittags eine in deiner Nähe', 'Nous en choisissons un près de vous à midi', 'Ne scegliamo uno vicino a te a pranzo', 'お昼に近くのヒュッテを選びます'],
    ['At my midday stop', 'An meinem Mittagsstopp', 'À mon étape de midi', 'Alla mia tappa di mezzogiorno', 'お昼の立ち寄り先で'],
    ['Back where I started', 'Zurück zum Start', 'Retour au point de départ', 'Ritorno al punto di partenza', 'スタート地点に戻る'],
    ['No stop', 'Kein Stopp', 'Pas d’étape', 'Nessuna tappa', '立ち寄りなし'],
    ['Just ski, then head back', 'Einfach fahren, dann zurück', 'Skier, puis rentrer', 'Scia e poi torna', '滑って戻るだけ'],
    ['My location', 'Mein Standort', 'Ma position', 'La mia posizione', '現在地'],
    ['Find me on the map', 'Finde mich auf der Karte', 'Me localiser sur la carte', 'Trovami sulla mappa', 'マップで現在地を探す'],
    ['Bottom', 'Tal', 'Bas', 'Valle', '山麓'],
    ['Top', 'Berg', 'Haut', 'Monte', '山頂'],
    ['Lifts: pick the bottom or the top', 'Lifte: Tal- oder Bergstation wählen', 'Remontées : choisissez le bas ou le haut', 'Impianti: scegli valle o monte', 'リフト：山麓か山頂を選択'],
    ['Nothing matches. Try a lift or hut name.', 'Nichts gefunden. Versuch es mit einem Lift- oder Hüttennamen.', 'Aucun résultat. Essayez un nom de remontée ou de refuge.', 'Nessun risultato. Prova con il nome di un impianto o rifugio.', '見つかりません。リフト名やヒュッテ名で検索してください。'],
    // level step
    ['Pick your skill level', 'Wähle dein Können', 'Votre niveau', 'Scegli il tuo livello', 'レベルを選んでください'],
    ['Beginner', 'Anfänger', 'Débutant', 'Principiante', '初級'],
    ['Intermediate', 'Fortgeschritten', 'Intermédiaire', 'Intermedio', '中級'],
    ['Advanced', 'Sehr gut', 'Confirmé', 'Avanzato', '上級'],
    ['Expert', 'Experte', 'Expert', 'Esperto', 'エキスパート'],
    ['Gentle blue runs only', 'Nur sanfte blaue Pisten', 'Pistes bleues faciles uniquement', 'Solo piste blu facili', 'ゆるやかな青コースのみ'],
    ['Mostly blue, some red', 'Meist blau, etwas rot', 'Surtout du bleu, un peu de rouge', 'Soprattutto blu, qualche rossa', '主に青、ときどき赤'],
    ['Reds, with a few blacks', 'Rote, dazu ein paar schwarze', 'Des rouges et quelques noires', 'Rosse, con qualche nera', '赤中心、ときどき黒'],
    ['Blacks and the steepest reds', 'Schwarze und die steilsten roten', 'Des noires et les rouges les plus raides', 'Nere e le rosse più ripide', '黒と急な赤'],
    ['Runs to include', 'Diese Pisten einplanen', 'Pistes à inclure', 'Piste da includere', '含めるコース'],
    ['Level', 'Können', 'Niveau', 'Livello', 'レベル'],
    // colors
    ['Green', 'Grün', 'Vert', 'Verde', '緑'],
    ['Blue', 'Blau', 'Bleu', 'Blu', '青'],
    ['Red', 'Rot', 'Rouge', 'Rosso', '赤'],
    ['Black', 'Schwarz', 'Noir', 'Nero', '黒'],
    ['Ski route', 'Skiroute', 'Itinéraire hors-piste', 'Itinerario sciistico', 'スキールート'],
    ['ski route', 'Skiroute', 'itinéraire hors-piste', 'itinerario sciistico', 'スキールート'],
    ['Green run', 'Grüne Piste', 'Piste verte', 'Pista verde', '緑コース'],
    ['Blue run', 'Blaue Piste', 'Piste bleue', 'Pista blu', '青コース'],
    ['Red run', 'Rote Piste', 'Piste rouge', 'Pista rossa', '赤コース'],
    ['Black run', 'Schwarze Piste', 'Piste noire', 'Pista nera', '黒コース'],
    ['Lift', 'Lift', 'Remontée', 'Impianto', 'リフト'],
    ['Green circle', 'Grüner Kreis', 'Cercle vert', 'Cerchio verde', '緑の丸'],
    ['Blue square', 'Blaues Quadrat', 'Carré bleu', 'Quadrato blu', '青の四角'],
    ['Black diamond', 'Schwarzer Diamant', 'Losange noir', 'Diamante nero', '黒のダイヤ'],
    ['Double black diamond', 'Doppelter schwarzer Diamant', 'Double losange noir', 'Doppio diamante nero', 'ダブルブラックダイヤ'],
    ['Double black', 'Doppelschwarz', 'Double noir', 'Doppio nero', 'ダブルブラック'],
    ['Green and easy blue runs', 'Grüne und leichte blaue Pisten', 'Pistes vertes et bleues faciles', 'Piste verdi e blu facili', '緑と易しい青コース'],
    ['Green circles and easy blue squares', 'Grüne Kreise und leichte blaue Quadrate', 'Cercles verts et carrés bleus faciles', 'Cerchi verdi e quadrati blu facili', '緑の丸と易しい青の四角'],
    ['Blue squares, some greens', 'Blaue Quadrate, ein paar grüne', 'Carrés bleus, quelques verts', 'Quadrati blu, qualche verde', '青の四角中心、ときどき緑'],
    ['Black diamonds and blue squares', 'Schwarze Diamanten und blaue Quadrate', 'Losanges noirs et carrés bleus', 'Diamanti neri e quadrati blu', '黒のダイヤと青の四角'],
    ['Double blacks and black diamonds', 'Doppelschwarze und schwarze Diamanten', 'Doubles noirs et losanges noirs', 'Doppi neri e diamanti neri', 'ダブルブラックと黒のダイヤ'],
    ['Green runs only', 'Nur grüne Pisten', 'Pistes vertes uniquement', 'Solo piste verdi', '緑コースのみ'],
    ['Green and red runs', 'Grüne und rote Pisten', 'Pistes vertes et rouges', 'Piste verdi e rosse', '緑と赤コース'],
    // hours step
    ['When are you on the hill?', 'Wann bist du auf der Piste?', 'Quand skiez-vous ?', 'Quando sei sulle piste?', 'いつ滑りますか？'],
    ['Day', 'Tag', 'Jour', 'Giorno', '日付'],
    ['Day before', 'Tag davor', 'Jour précédent', 'Giorno prima', '前の日'],
    ['Day after', 'Tag danach', 'Jour suivant', 'Giorno dopo', '次の日'],
    ['First chair', 'Erster Lift', 'Première remontée', 'Primo impianto', '始発リフト'],
    ['Back at base', 'Zurück im Tal', 'Retour en bas', 'Rientro a valle', 'ベースに戻る時刻'],
    // lunch step
    ['Lunch or a break?', 'Mittagessen oder Pause?', 'Déjeuner ou pause ?', 'Pranzo o pausa?', 'ランチか休憩か？'],
    ['Lunch on the hill', 'Mittagessen am Berg', 'Déjeuner sur les pistes', 'Pranzo in quota', 'ゲレンデでランチ'],
    ['An hour at a hut', 'Eine Stunde in einer Hütte', 'Une heure dans un refuge', 'Un’ora in un rifugio', 'ヒュッテで1時間'],
    ['Take a break', 'Pause machen', 'Faire une pause', 'Fai una pausa', '休憩する'],
    ['Off the mountain', 'Runter vom Berg', 'En bas de la montagne', 'Giù dalla montagna', '山を下りて'],
    ['Keep skiing', 'Weiterfahren', 'Continuer à skier', 'Continua a sciare', '滑り続ける'],
    ['More runs, no stop', 'Mehr Abfahrten, kein Stopp', 'Plus de pistes, sans arrêt', 'Più piste, nessuna sosta', '休まずもっと滑る'],
    ['Lunch at', 'Mittagessen um', 'Déjeuner à', 'Pranzo alle', 'ランチの時刻'],
    ['Where', 'Wo', 'Où', 'Dove', '場所'],
    ['Head down at', 'Abfahrt ins Tal um', 'Descendre à', 'Scendi alle', '下山する時刻'],
    ['How long', 'Wie lange', 'Durée', 'Quanto dura', '時間'],
    ['Shorter', 'Kürzer', 'Plus court', 'Più breve', '短く'],
    ['Longer', 'Länger', 'Plus long', 'Più lunga', '長く'],
    ['Come down to the bottom of', 'Runter zur Talstation von', 'Descendre au bas de', 'Scendi alla partenza di', '下りる山麓駅'],
    ['Get back on at the bottom of', 'Wieder einsteigen an der Talstation von', 'Repartir du bas de', 'Riparti dalla partenza di', '再開する山麓駅'],
    ['1 hour', '1 Std.', '1 h', '1 ora', '1時間'],
    // summary
    ['Your day is set', 'Dein Tag steht', 'Votre journée est prête', 'La tua giornata è pronta', '1日のプランができました'],
    ['Tap anything to change it. Your day updates as you go.', 'Tippe auf etwas, um es zu ändern. Dein Tag passt sich sofort an.', 'Touchez un élément pour le modifier. Votre journée se met à jour.', 'Tocca una voce per cambiarla. La giornata si aggiorna subito.', 'タップして変更できます。プランはすぐに更新されます。'],
    ['Route', 'Route', 'Parcours', 'Percorso', 'ルート'],
    ['Day and hours', 'Tag und Uhrzeit', 'Jour et horaires', 'Giorno e orari', '日付と時間'],
    ['Midday', 'Mittag', 'Midi', 'Mezzogiorno', 'お昼'],
    ['No lunch stop', 'Kein Mittagsstopp', 'Pas de pause déjeuner', 'Nessuna sosta pranzo', 'ランチ休憩なし'],
    ['More options', 'Weitere Optionen', 'Plus d’options', 'Altre opzioni', 'その他のオプション'],
    ['Repeat runs', 'Pisten wiederholen', 'Refaire des pistes', 'Ripeti le piste', '同じコースを繰り返す'],
    ['Ungroomed ski routes', 'Ungepistete Skirouten', 'Itinéraires non damés', 'Itinerari non battuti', '非圧雪のスキールート'],
    ['See my day', 'Meinen Tag ansehen', 'Voir ma journée', 'Vedi la mia giornata', 'プランを見る'],
    // your day
    ['Nothing planned yet', 'Noch nichts geplant', 'Rien de prévu', 'Niente in programma', 'まだプランがありません'],
    ['Pick your resort and a few details on the Plan tab, and your day shows up here.', 'Wähle im Tab „Plan“ dein Skigebiet und ein paar Details, dann erscheint hier dein Tag.', 'Choisissez votre station et quelques détails dans l’onglet Plan : votre journée s’affichera ici.', 'Scegli il comprensorio e qualche dettaglio nella scheda Piano: la tua giornata apparirà qui.', 'プランタブでスキー場などを選ぶと、ここに1日の予定が表示されます。'],
    ['No route fits', 'Keine Route passt', 'Aucun parcours possible', 'Nessun percorso possibile', '条件に合うルートがありません'],
    ['Nothing matches these settings yet.', 'Mit diesen Einstellungen passt noch nichts.', 'Rien ne correspond à ces réglages.', 'Nulla corrisponde a queste impostazioni.', 'この設定に合うものがありません。'],
    ['Turn on ski buses in your route and it works.', 'Schalte in deiner Route die Skibusse ein, dann klappt es.', 'Activez les navettes ski dans votre parcours et ça marche.', 'Attiva gli skibus nel percorso e funziona.', 'ルートでスキーバスをオンにすると行けます。'],
    ['Try another run color on the Plan tab.', 'Probier im Tab „Plan“ eine andere Pistenfarbe.', 'Essayez une autre couleur de piste dans l’onglet Plan.', 'Prova un altro colore di pista nella scheda Piano.', 'プランタブで別のコースの色を試してください。'],
    ['Some runs are closed that day. Try another run color on the Plan tab.', 'An diesem Tag sind einige Pisten gesperrt. Probier im Tab „Plan“ eine andere Pistenfarbe.', 'Certaines pistes sont fermées ce jour-là. Essayez une autre couleur de piste dans l’onglet Plan.', 'Alcune piste sono chiuse quel giorno. Prova un altro colore di pista nella scheda Piano.', 'その日は一部のコースが閉鎖中です。プランタブで別のコースの色を試してください。'],
    ['run', 'Piste', 'piste', 'pista', 'コース'],
    ['runs', 'Pisten', 'pistes', 'piste', 'コース'],
    ['lift', 'Lift', 'remontée', 'impianto', 'リフト'],
    ['lifts', 'Lifte', 'remontées', 'impianti', 'リフト'],
    ['ft down', 'ft Abfahrt', 'ft de descente', 'ft di discesa', 'ft 滑降'],
    ['m down', 'm Abfahrt', 'm de descente', 'm di discesa', 'm 滑降'],
    ['downhill', 'Abfahrt', 'de descente', 'di discesa', '滑降'],
    ['min in lines', 'Min. warten', 'min d’attente', 'min di coda', '分 待ち時間'],
    ['New route', 'Neue Route', 'Nouveau parcours', 'Nuovo percorso', '別のルート'],
    ['Share my day', 'Meinen Tag teilen', 'Partager ma journée', 'Condividi la giornata', 'プランを共有'],
    ['Show me a different route', 'Zeig mir eine andere Route', 'Montrez-moi un autre parcours', 'Mostrami un altro percorso', '別のルートを見る'],
    ['Here is another route', 'Hier ist eine andere Route', 'Voici un autre parcours', 'Ecco un altro percorso', '別のルートです'],
    ['Your midday stop', 'Dein Mittagsstopp', 'Votre étape de midi', 'La tua tappa di mezzogiorno', 'お昼の立ち寄り先'],
    ['again', 'nochmal', 'encore', 'di nuovo', 'もう一度'],
    ['Follow these trail signs in order, no lift in between', 'Folge diesen Pistenschildern der Reihe nach, ohne Lift dazwischen', 'Suivez ces panneaux dans l’ordre, sans remontée entre les deux', 'Segui questi cartelli in ordine, senza impianti in mezzo', '途中リフトなしで、この順に標識に従ってください'],
    ['paid', 'kostenpflichtig', 'payant', 'a pagamento', '有料'],
    ['Link run', 'Verbindungspiste', 'Liaison', 'Collegamento', '連絡コース'],
    ['This plan uses a ski route: marked but not groomed or patrolled.', 'Dieser Plan nutzt eine Skiroute: markiert, aber nicht präpariert oder kontrolliert.', 'Ce plan passe par un itinéraire : balisé, mais ni damé ni sécurisé.', 'Questo piano usa un itinerario: segnalato ma non battuto né controllato.', 'このプランにはスキールートが含まれます（標識ありですが、圧雪・パトロールはありません）。'],
    ['No lunch spot is reachable with these settings.', 'Mit diesen Einstellungen ist kein Lokal fürs Mittagessen erreichbar.', 'Aucun lieu de déjeuner n’est accessible avec ces réglages.', 'Nessun posto per pranzo è raggiungibile con queste impostazioni.', 'この設定ではランチの場所に行けません。'],
    ['No runs of the colors you picked can be reached from here.', 'Von hier ist keine Piste in den gewählten Farben erreichbar.', 'Aucune piste des couleurs choisies n’est accessible d’ici.', 'Da qui non si raggiunge nessuna pista dei colori scelti.', 'ここから選んだ色のコースに行けません。'],
    // share
    ['Send it to the group', 'An die Gruppe schicken', 'Envoyez-la au groupe', 'Mandala al gruppo', 'グループに送る'],
    ['They get a picture of the day and a short message with a link to the full plan.', 'Sie bekommen ein Bild vom Tag und eine kurze Nachricht mit Link zum ganzen Plan.', 'Ils reçoivent une image de la journée et un court message avec le lien vers le plan complet.', 'Riceveranno un’immagine della giornata e un breve messaggio con il link al piano completo.', '1日の画像と、プラン全体へのリンク付きの短いメッセージが届きます。'],
    ['Picture of the day\'s itinerary', 'Bild des Tagesplans', 'Image du programme de la journée', 'Immagine dell’itinerario del giorno', '1日の行程の画像'],
    ['Message that goes with it', 'Nachricht dazu', 'Message joint', 'Messaggio allegato', '一緒に送るメッセージ'],
    ['Text it', 'Per SMS senden', 'Envoyer par SMS', 'Invia SMS', 'メッセージで送る'],
    ['Email it', 'Per E-Mail', 'Par e-mail', 'Via e-mail', 'メールで送る'],
    ['Copy picture', 'Bild kopieren', 'Copier l’image', 'Copia immagine', '画像をコピー'],
    ['Picture copied', 'Bild kopiert', 'Image copiée', 'Immagine copiata', '画像をコピーしました'],
    ['Copying is blocked here', 'Kopieren ist hier gesperrt', 'La copie est bloquée ici', 'Qui la copia è bloccata', 'ここではコピーできません'],
    ['OFF', 'PAUSE', 'PAUSE', 'PAUSA', '休憩'],
    ['EAT', 'ESSEN', 'REPAS', 'PRANZO', '昼食'],
    ['END', 'ZIEL', 'FIN', 'FINE', '終了'],
    ['Check lift status on the day', 'Liftstatus am Tag prüfen', 'Vérifiez l’état des remontées le jour même', 'Controlla lo stato degli impianti quel giorno', '当日のリフト運行状況を確認してください'],
    ['Map data © OpenStreetMap contributors', 'Kartendaten © OpenStreetMap-Mitwirkende', 'Données © contributeurs OpenStreetMap', 'Dati mappa © collaboratori di OpenStreetMap', '地図データ © OpenStreetMap 寄稿者'],
    ['Map data © OpenStreetMap contributors. Terrain: Mapzen / AWS Terrain Tiles.', 'Kartendaten © OpenStreetMap-Mitwirkende. Gelände: Mapzen / AWS Terrain Tiles.', 'Données © contributeurs OpenStreetMap. Relief : Mapzen / AWS Terrain Tiles.', 'Dati mappa © collaboratori di OpenStreetMap. Terreno: Mapzen / AWS Terrain Tiles.', '地図データ © OpenStreetMap 寄稿者。地形：Mapzen / AWS Terrain Tiles。'],
    // map
    ['3D map of your route', '3D-Karte deiner Route', 'Carte 3D de votre parcours', 'Mappa 3D del percorso', 'ルートの3Dマップ'],
    ['Zoom in', 'Vergrößern', 'Zoom avant', 'Ingrandisci', '拡大'],
    ['Zoom out', 'Verkleinern', 'Zoom arrière', 'Riduci', '縮小'],
    ['Turn left', 'Nach links drehen', 'Tourner à gauche', 'Ruota a sinistra', '左に回転'],
    ['Turn right', 'Nach rechts drehen', 'Tourner à droite', 'Ruota a destra', '右に回転'],
    ['Show where I am', 'Meinen Standort zeigen', 'Afficher ma position', 'Mostra dove sono', '現在地を表示'],
    ['Show whole route', 'Ganze Route zeigen', 'Voir tout le parcours', 'Mostra tutto il percorso', 'ルート全体を表示'],
    ['You', 'Du', 'Vous', 'Tu', '現在地'],
    ['Start ›', 'Start ›', 'Départ ›', 'Inizia ›', 'スタート ›'],
    ['Take the bus or taxi', 'Nimm Bus oder Taxi', 'Prenez le bus ou un taxi', 'Prendi il bus o un taxi', 'バスかタクシーに乗る'],
    ['Take the ski bus', 'Nimm den Skibus', 'Prenez la navette ski', 'Prendi lo skibus', 'スキーバスに乗る'],
    ['Plan your day and your route shows up here.', 'Plane deinen Tag, dann erscheint hier deine Route.', 'Planifiez votre journée et votre parcours s’affichera ici.', 'Pianifica la giornata e qui apparirà il percorso.', '1日のプランを作ると、ここにルートが表示されます。'],
    ['Turn on Location to see where you are', 'Schalte die Ortung ein, um deinen Standort zu sehen', 'Activez la localisation pour voir où vous êtes', 'Attiva la posizione per vedere dove sei', '現在地を見るには位置情報をオンにしてください'],
    ["Location isn't available on this device", 'Ortung ist auf diesem Gerät nicht verfügbar', 'La localisation n’est pas disponible sur cet appareil', 'La posizione non è disponibile su questo dispositivo', 'この端末では位置情報を使えません'],
    ['Down', 'Abfahrt', 'Descente', 'Discesa', '滑走'],
    ['Ride down', 'Talfahrt', 'Descente en remontée', 'Discesa in impianto', '下りで乗車'],
    ['Bus', 'Bus', 'Bus', 'Bus', 'バス'],
    // conditions
    ['Today', 'Heute', 'Aujourd’hui', 'Oggi', '今日'],
    ['Live', 'Live', 'En direct', 'In diretta', 'ライブ'],
    ['Units', 'Einheiten', 'Unités', 'Unità', '単位'],
    ['None', 'Keiner', 'Aucune', 'Nessuna', 'なし'],
    ['none', 'keiner', 'aucune', 'nessuna', 'なし'],
    ['Time', 'Zeit', 'Heure', 'Ora', '時間帯'],
    ['Hour', 'Stunde', 'Heure', 'Ora', '時刻'],
    ['Snow', 'Schnee', 'Neige', 'Neve', '雪'],
    ['Temp', 'Temp.', 'Temp.', 'Temp.', '気温'],
    ['Wind', 'Wind', 'Vent', 'Vento', '風'],
    ['Sunny', 'Sonnig', 'Ensoleillé', 'Sereno', '晴れ'],
    ['Cloudy', 'Bewölkt', 'Nuageux', 'Nuvoloso', 'くもり'],
    ['cloudy', 'bewölkt', 'nuageux', 'nuvoloso', 'くもり'],
    ['Some snow', 'Etwas Schnee', 'Un peu de neige', 'Un po’ di neve', '少し雪'],
    ['Heavy snow', 'Starker Schneefall', 'Fortes chutes de neige', 'Neve abbondante', '大雪'],
    ['Flurries', 'Schneeschauer', 'Averses de neige', 'Spruzzate di neve', 'にわか雪'],
    ['lifts open', 'Lifte offen', 'remontées ouvertes', 'impianti aperti', '運行中のリフト'],
    ['runs open', 'Pisten offen', 'pistes ouvertes', 'piste aperte', '滑走可能なコース'],
    ['run open', 'Piste offen', 'piste ouverte', 'pista aperta', '滑走可能なコース'],
    ['No forecast for this resort yet.', 'Für dieses Skigebiet gibt es noch keine Vorhersage.', 'Pas encore de prévisions pour cette station.', 'Ancora nessuna previsione per questo comprensorio.', 'このスキー場の予報はまだありません。'],
    ['Base, upper slopes', 'Schneehöhe Berg', 'Neige en haut', 'Neve in quota', '積雪（上部）'],
    ['Base, lower slopes', 'Schneehöhe Tal', 'Neige en bas', 'Neve a valle', '積雪（下部）'],
    ['New snow today:', 'Neuschnee heute:', 'Neige fraîche aujourd’hui :', 'Neve fresca oggi:', '今日の新雪：'],
    ['Last snowfall:', 'Letzter Schneefall:', 'Dernière chute de neige :', 'Ultima nevicata:', '最後の降雪：'],
    ['Forecast', 'Vorhersage', 'Prévisions', 'Previsioni', '予報'],
    ['New snow', 'Neuschnee', 'Neige fraîche', 'Neve fresca', '新雪'],
    ['High · low', 'Max. · Min.', 'Max · min', 'Max · min', '最高・最低'],
    ['Powder day', 'Powder-Tag', 'Jour de poudreuse', 'Giornata di powder', 'パウダーデー'],
    ['Your ski day', 'Dein Skitag', 'Votre jour de ski', 'Il tuo giorno di sci', 'あなたのスキー日'],
    ['This forecast is out of date.', 'Diese Vorhersage ist veraltet.', 'Ces prévisions ne sont plus à jour.', 'Queste previsioni non sono aggiornate.', 'この予報は古くなっています。'],
    ['Sources · Forecast:', 'Quellen · Vorhersage:', 'Sources · Prévisions :', 'Fonti · Previsioni:', '出典・予報：'],
    ['Lifts and runs:', 'Lifte und Pisten:', 'Remontées et pistes :', 'Impianti e piste:', 'リフトとコース：'],
    ['LiftRadar (liftradar.eu), from the resort', 'LiftRadar (liftradar.eu), vom Skigebiet', 'LiftRadar (liftradar.eu), d’après la station', 'LiftRadar (liftradar.eu), dal comprensorio', 'LiftRadar（liftradar.eu）、スキー場発表'],
    // directions
    ['Say where you are and where you\'re going. We\'ll show you the lifts and runs to take.', 'Sag, wo du bist und wohin du willst. Wir zeigen dir die Lifte und Pisten dorthin.', 'Dites où vous êtes et où vous allez. Nous vous indiquons les remontées et les pistes à prendre.', 'Di’ dove sei e dove vai. Ti mostriamo impianti e piste da prendere.', '現在地と行き先を選ぶと、乗るリフトと滑るコースを案内します。'],
    ['From', 'Von', 'De', 'Da', '出発'],
    ['To', 'Nach', 'Vers', 'A', '行き先'],
    ['Use my location or pick a place', 'Meinen Standort nutzen oder einen Ort wählen', 'Utiliser ma position ou choisir un lieu', 'Usa la mia posizione o scegli un luogo', '現在地を使うか場所を選択'],
    ['Where you are', 'Dein Standort', 'Votre position', 'Dove sei', '現在地'],
    ['Show me the way', 'Zeig mir den Weg', 'Montrez-moi le chemin', 'Mostrami la strada', 'ルートを表示'],
    ["You're already there.", 'Du bist schon da.', 'Vous y êtes déjà.', 'Sei già lì.', 'すでに到着しています。'],
    ['Pick one of these:', 'Wähle eine dieser Möglichkeiten:', 'Choisissez une de ces options :', 'Scegli una di queste:', '次から選んでください：'],
    ['Some lifts on the way may be closed right now.', 'Einige Lifte auf dem Weg sind vielleicht gerade geschlossen.', 'Certaines remontées sur le chemin sont peut-être fermées.', 'Alcuni impianti lungo la strada potrebbero essere chiusi ora.', '途中のリフトが現在運休している可能性があります。'],
    ['Use the ski bus', 'Skibus nehmen', 'Prendre la navette ski', 'Usa lo skibus', 'スキーバスを使う'],
    ['Take the bus or a taxi', 'Bus oder Taxi nehmen', 'Prendre le bus ou un taxi', 'Prendi il bus o un taxi', 'バスかタクシーを使う'],
    ['Free with your pass', 'Mit dem Skipass gratis', 'Gratuit avec votre forfait', 'Gratis con lo skipass', 'リフト券で無料'],
    ['By road, paid', 'Auf der Straße, kostenpflichtig', 'Par la route, payant', 'Su strada, a pagamento', '道路経由・有料'],
    ['This trip uses the free ski bus.', 'Diese Strecke nutzt den kostenlosen Skibus.', 'Ce trajet utilise la navette ski gratuite.', 'Questo percorso usa lo skibus gratuito.', 'このルートは無料のスキーバスを使います。'],
    ["This trip goes by road. The regional bus between the villages costs extra (it isn't part of the ski pass), or take a taxi. Times by road are estimates.", 'Diese Strecke führt über die Straße. Der Regionalbus zwischen den Orten kostet extra (nicht im Skipass enthalten), oder nimm ein Taxi. Fahrzeiten auf der Straße sind geschätzt.', 'Ce trajet se fait par la route. Le bus régional entre les villages est payant (non inclus dans le forfait), ou prenez un taxi. Les temps par la route sont estimés.', 'Questo percorso è su strada. Il bus regionale tra i paesi si paga a parte (non è incluso nello skipass), oppure prendi un taxi. I tempi su strada sono stime.', 'このルートは道路を使います。村の間の路線バスはリフト券に含まれず別料金です（タクシーも可）。道路の所要時間は目安です。'],
    ["We couldn't find you. Tap From and pick where you are.", 'Wir konnten dich nicht finden. Tippe auf „Von“ und wähle, wo du bist.', 'Impossible de vous localiser. Touchez « De » et choisissez où vous êtes.', 'Non ti abbiamo trovato. Tocca «Da» e scegli dove sei.', '現在地が見つかりません。「出発」をタップして場所を選んでください。'],
    ['Finding you…', 'Suche deinen Standort…', 'Localisation…', 'Ti sto cercando…', '現在地を探しています…'],
    ['their colors', 'ihren Farben', 'leurs couleurs', 'i loro colori', 'それぞれの色'],
    // engine words
    ['Very busy', 'Sehr voll', 'Très fréquenté', 'Molto affollato', '非常に混雑'],
    ['Busy', 'Voll', 'Fréquenté', 'Affollato', '混雑'],
    ['Normal', 'Normal', 'Normal', 'Normale', '普通'],
    ['Quiet', 'Ruhig', 'Calme', 'Tranquillo', '空いている'],
    ['the resort (via Liftie)', 'das Skigebiet (über Liftie)', 'la station (via Liftie)', 'il comprensorio (via Liftie)', 'スキー場（Liftie経由）'],
    ['Data from MET Norway', 'Daten von MET Norway', 'Données de MET Norway', 'Dati di MET Norway', 'データ：MET Norway']
  ];
  // color words inside sentences: [plural adjective, singular adjective] per language
  const COL = {
    green: { de: ['grüne', 'Grüne', 'Grün'], fr: ['vertes', 'verte', 'vert'], it: ['verdi', 'verde', 'verde'], ja: ['緑', '緑', '緑'] },
    blue: { de: ['blaue', 'Blaue', 'Blau'], fr: ['bleues', 'bleue', 'bleu'], it: ['blu', 'blu', 'blu'], ja: ['青', '青', '青'] },
    red: { de: ['rote', 'Rote', 'Rot'], fr: ['rouges', 'rouge', 'rouge'], it: ['rosse', 'rossa', 'rosso'], ja: ['赤', '赤', '赤'] },
    black: { de: ['schwarze', 'Schwarze', 'Schwarz'], fr: ['noires', 'noire', 'noir'], it: ['nere', 'nera', 'nero'], ja: ['黒', '黒', '黒'] },
    'green circle': { de: ['grüne', 'Grüne', 'Grüner Kreis'], fr: ['vertes', 'verte', 'cercle vert'], it: ['verdi', 'verde', 'cerchio verde'], ja: ['緑の丸', '緑の丸', '緑の丸'] },
    'blue square': { de: ['blaue', 'Blaue', 'Blaues Quadrat'], fr: ['bleues', 'bleue', 'carré bleu'], it: ['blu', 'blu', 'quadrato blu'], ja: ['青の四角', '青の四角', '青の四角'] },
    'black diamond': { de: ['schwarze', 'Schwarze', 'Schwarzer Diamant'], fr: ['noires', 'noire', 'losange noir'], it: ['nere', 'nera', 'diamante nero'], ja: ['黒のダイヤ', '黒のダイヤ', '黒のダイヤ'] },
    'double black diamond': { de: ['doppelschwarze', 'Doppelschwarze', 'Doppelschwarz'], fr: ['double noir', 'double noir', 'double noir'], it: ['doppio nero', 'doppio nero', 'doppio nero'], ja: ['ダブルブラック', 'ダブルブラック', 'ダブルブラック'] },
    'ski route': { de: ['Skirouten-', 'Skiroute', 'Skiroute'], fr: ['hors-piste', 'hors-piste', 'hors-piste'], it: ['fuoripista', 'fuoripista', 'fuoripista'], ja: ['スキールート', 'スキールート', 'スキールート'] }
  };
  const AND = { de: ' und ', fr: ' et ', it: ' e ', ja: '・' };
  const colList = (s, k) => { const cs = s.split(/, | and |\//); return cs.map(c => (COL[c] || {})[lang] ? COL[c][lang][k || 0] : c).reduce((a, c, i, A) => i === 0 ? c : a + (i === A.length - 1 ? AND[lang] : (lang === 'ja' ? '・' : ', ')) + c, ''); };
  const cap = t => t.charAt(0).toUpperCase() + t.slice(1);
  const C3 = '(?:green circle|blue square|black diamond|double black diamond|green|blue|red|black)';

  // ---------- patterns ----------
  // Each: English regex, then Deutsch, Français, Italiano, 日本語. In a string, $1 is the text as is, {1} is translated too.
  const T = '(\\d{1,2}:\\d{2}(?: ?[AP]M)?)';
  const re = s => new RegExp('^' + s.replace(/@T/g, T) + '$');
  const P = [
    [re('On the slope, (.+)'), 'An der Piste, oberhalb {1}', 'Sur les pistes, au-dessus de {1}', 'Sulle piste, sopra {1}', 'ゲレンデ上（{1}の上）'],
    // colors in sentences
    [re(`(${C3}(?:(?:, | and |/)${C3})*)`), m => colList(m[1]), m => colList(m[1]), m => colList(m[1]), m => colList(m[1])],
    // numbers
    [re('(\\d+) runs?'), m => m[1] + (m[1] === '1' ? ' Piste' : ' Pisten'), m => m[1] + (m[1] === '1' ? ' piste' : ' pistes'), m => m[1] + (m[1] === '1' ? ' pista' : ' piste'), '$1 コース'],
    [re('(\\d+) lifts?'), m => m[1] + (m[1] === '1' ? ' Lift' : ' Lifte'), m => m[1] + (m[1] === '1' ? ' remontée' : ' remontées'), m => m[1] + (m[1] === '1' ? ' impianto' : ' impianti'), '$1 リフト'],
    [re('(\\d+) steps'), '$1 Schritte', '$1 étapes', '$1 tappe', '$1 ステップ'],
    [re('(\\d+) min'), '$1 Min.', '$1 min', '$1 min', '$1分'],
    [re('~(\\d+) min line'), '~$1 Min. Wartezeit', '~$1 min d’attente', '~$1 min di coda', '待ち約$1分'],
    [re('~(\\d+) min line, (\\d+) min ride'), '~$1 Min. Wartezeit, $2 Min. Fahrt', '~$1 min d’attente, $2 min de trajet', '~$1 min di coda, $2 min di risalita', '待ち約$1分、乗車$2分'],
    [re('(\\d+) min ride'), '$1 Min. Fahrt', '$1 min de trajet', '$1 min di risalita', '乗車$1分'],
    [re('(\\d+) hours'), '$1 Std.', '$1 h', '$1 ore', '$1時間'],
    [re('(\\d+) h (\\d+) min'), '$1 Std. $2 Min.', '$1 h $2', '$1 h $2 min', '$1時間$2分'],
    [re('(\\d+) min break'), '$1 Min. Pause', '$1 min de pause', '$1 min di pausa', '$1分の休憩'],
    [re('(.+) wind'), 'Wind $1', 'Vent $1', 'Vento $1', '風 $1'],
    // resort list
    [re('(\\d+) resorts so far\\. Type to find any of them\\.'), 'Bisher $1 Skigebiete. Tippe, um eines zu finden.', '$1 stations pour l’instant. Tapez pour en trouver une.', '$1 comprensori finora. Scrivi per trovarne uno.', '現在$1か所のスキー場。入力して検索できます。'],
    [re('No resort matches “(.+)”\\. More are on the way\\.'), 'Kein Skigebiet passt zu „$1“. Weitere kommen bald.', 'Aucune station ne correspond à « $1 ». D’autres arrivent bientôt.', 'Nessun comprensorio per «$1». Altri in arrivo.', '「$1」に該当するスキー場はありません。今後追加されます。'],
    // steppers
    [re('Lifts open @T'), 'Lifte öffnen um $1', 'Ouverture à $1', 'Apertura alle $1', 'リフト運行開始 $1'],
    [re('Last lifts @T'), 'Letzte Lifte um $1', 'Dernières remontées à $1', 'Ultime risalite alle $1', '最終リフト $1'],
    [re('(.+) earlier'), '{1}: früher', '{1} : plus tôt', '{1}: prima', '{1}を早める'],
    [re('(.+) later'), '{1}: später', '{1} : plus tard', '{1}: dopo', '{1}を遅らせる'],
    // route step
    [re('First lift from (.+)'), 'Erster Lift ab {1}', 'Première remontée depuis {1}', 'Primo impianto da {1}', '{1}からの最初のリフト'],
    [re('Your first lift from (.+)'), 'Dein erster Lift ab {1}', 'Votre première remontée depuis {1}', 'Il tuo primo impianto da {1}', '{1}からの最初のリフト'],
    [re('Which lift in (.+)\\?'), 'Welcher Lift in {1}?', 'Quelle remontée à {1} ?', 'Quale impianto a {1}?', '{1}のどのリフト？'],
    [re('Stop on the way · (.+)'), 'Zwischenstopp · {1}', 'Étape · {1}', 'Tappa · {1}', '途中の立ち寄り・{1}'],
    [re('Back to (.+)'), 'Zurück nach {1}', 'Retour à {1}', 'Ritorno a {1}', '{1}に戻る'],
    [re('At my midday stop, (.+)'), 'An meinem Mittagsstopp, {1}', 'À mon étape de midi, {1}', 'Alla tappa di mezzogiorno, {1}', 'お昼の立ち寄り先（{1}）'],
    [re('Break in (.+?), @T, (.+)'), 'Pause in {1}, $2, {3}', 'Pause à {1}, $2, {3}', 'Pausa a {1}, $2, {3}', '{1}で休憩、$2、{3}'],
    [re('(.+), @T to @T'), '{1}, $2 bis $3', '{1}, de $2 à $3', '{1}, dalle $2 alle $3', '{1}、$2〜$3'],
    [re('(.+), @T'), '{1}, $2', '{1}, $2', '{1}, $2', '{1}、$2'],
    [re('(.+), by (.+)'), '{1}, mit $2', '{1}, par $2', '{1}, con $2', '{1}（$2経由）'],
    [re('to (.+)'), 'zu {1}', 'vers {1}', 'per {1}', '{1}へ'],
    // timeline
    [re("You're in (.+)"), 'Du bist in {1}', 'Vous êtes à {1}', 'Sei a {1}', '{1}に到着'],
    [re('Break · off at (.+) · Bottom of (.+)'), 'Pause · Ausstieg in {1} · $2 Talstation', 'Pause · arrêt à {1} · $2 (bas)', 'Pausa · scendi a {1} · $2 (valle)', '休憩・{1}で下山・$2 山麓駅'],
    [re('Break · off at (.+)'), 'Pause · Ausstieg in {1}', 'Pause · arrêt à {1}', 'Pausa · scendi a {1}', '休憩・{1}で下山'],
    [re('Off the mountain for (.+?) · back on at Bottom of (.+?), @T'), '{1} unten im Tal · zurück an der $2 Talstation um $3', '{1} hors des pistes · retour au bas de $2 à $3', '{1} giù dalla montagna · si riparte da $2 (valle) alle $3', '{1}山を下りて休憩・$3に$2 山麓駅から再開'],
    [re('Off the mountain for (.+?) · back on at @T'), '{1} unten im Tal · zurück um $2', '{1} hors des pistes · retour à $2', '{1} giù dalla montagna · si riparte alle $2', '{1}山を下りて休憩・$2に再開'],
    [re('Lunch at (.+)'), 'Mittagessen: {1}', 'Déjeuner : {1}', 'Pranzo: {1}', '{1}でランチ'],
    [re('Break in (.+)'), 'Pause in {1}', 'Pause à {1}', 'Pausa a {1}', '{1}で休憩'],
    [re('Off the mountain, (\\d+) min'), 'Unten im Tal, $1 Min.', 'Hors des pistes, $1 min', 'Giù dalla montagna, $1 min', '下山して休憩 $1分'],
    [re('Ski down to (.+)'), 'Abfahrt bis {1}', 'Descendre jusqu’à {1}', 'Scendi fino a {1}', '{1}まで滑る'],
    [re('(\\d+) min to (.+)'), '$1 Min. bis {2}', '$1 min jusqu’à {2}', '$1 min fino a {2}', '{2}まで$1分'],
    [re('(\\d+) min up to (.+)'), '$1 Min. hoch zu {2}', '$1 min de montée vers {2}', '$1 min di salita a {2}', '{2}まで上り$1分'],
    [re('(\\d+) min down to (.+)'), '$1 Min. runter zu {2}', '$1 min de descente vers {2}', '$1 min di discesa a {2}', '{2}まで下り$1分'],
    [re('Bus to (.+)'), 'Bus nach {1}', 'Bus vers {1}', 'Bus per {1}', '{1}行きバス'],
    [re('By road to (.+)'), 'Auf der Straße nach {1}', 'Par la route vers {1}', 'Su strada per {1}', '道路で{1}へ'],
    [re('Back at @T, after your @T deadline: there is no faster way with these settings\\.'), 'Zurück um $1, nach deinem Limit von $2: Mit diesen Einstellungen gibt es keinen schnelleren Weg.', 'Retour à $1, après votre limite de $2 : pas de chemin plus rapide avec ces réglages.', 'Rientro alle $1, dopo il limite delle $2: con queste impostazioni non c’è una strada più veloce.', '帰着は$1で、予定の$2を過ぎます。この設定ではこれより速いルートはありません。'],
    [re('Back at (.+)'), 'Zurück in {1}', 'Retour à {1}', 'Ritorno a {1}', '{1}に戻る'],
    [re('Après-ski at (.+)'), 'Après-Ski im {1}', 'Après-ski au {1}', 'Après-ski al {1}', '{1}でアフタースキー'],
    [re("You're at (.+)"), 'Du bist in {1}', 'Vous êtes à {1}', 'Sei a {1}', '{1}に到着'],
    [re('Afterwards: (.+) down to (.+), about (\\d+) min\\.'), 'Danach: {1} hinunter nach {2}, etwa $3 Min.', 'Ensuite : {1} pour descendre à {2}, environ $3 min.', 'Poi: {1} giù fino a {2}, circa $3 min.', 'その後：{1}で{2}まで下ります（約$3分）。'],
    [re('(.+), then (.+)'), '{1}, dann {2}', '{1}, puis {2}', '{1}, poi {2}', '{1}、次に{2}'],
    [re('run (.+)'), 'Piste $1', 'piste $1', 'pista $1', '$1番コース'],
    [re('(Green circle|Blue square|Black diamond|Double black diamond|Double black) run'), 'Piste ({1})', 'Piste ({1})', 'Pista ({1})', '{1}コース'],
    [re('((?:Green|Blue|Red|Black|Green circle|Blue square|Black diamond|Double black diamond|Double black) run|Ski route) ([0-9A-Za-z][^·]*)'), '{1} $2', '{1} $2', '{1} $2', '{1} $2'],
    [re('Hardest run: (.+)'), 'Schwierigste Piste: {1}', 'Piste la plus difficile : {1}', 'Pista più difficile: {1}', '最難関コース：{1}'],
    // map
    [re('Ride (.+) up'), 'Mit {1} hochfahren', 'Monter avec {1}', 'Sali con {1}', '{1}で上る'],
    [re('Ride (.+) down'), 'Mit {1} runterfahren', 'Descendre avec {1}', 'Scendi con {1}', '{1}で下る'],
    [re('down to (.+)'), 'runter zu {1}', 'descente vers {1}', 'giù fino a {1}', '{1}まで滑る'],
    [re('up to (.+)'), 'hoch zu {1}', 'montée vers {1}', 'su fino a {1}', '{1}まで上る'],
    [re('~(\\d+) min line · (.+)'), '~$1 Min. Wartezeit · {2}', '~$1 min d’attente · {2}', '~$1 min di coda · {2}', '待ち約$1分・{2}'],
    [re('again, only way back'), 'nochmal, einziger Weg zurück', 'encore, seul chemin du retour', 'di nuovo, unica via di ritorno', 'もう一度（戻る唯一の道）'],
    [re('Your stop: (.+)'), 'Dein Stopp: {1}', 'Votre étape : {1}', 'La tua tappa: {1}', '立ち寄り先：{1}'],
    [re('Ski (ski route|green|blue|red|black) (.+)'), m => (COL[m[1]].de[1]) + ' Piste ' + m[2], m => 'Piste ' + COL[m[1]].fr[1] + ' ' + m[2], m => 'Pista ' + COL[m[1]].it[1] + ' ' + m[2], m => COL[m[1]].ja[1] + 'コース ' + m[2]],
    [re('Ski (ski route|green|blue|red|black)'), m => (COL[m[1]].de[1]) + ' Piste', m => 'Piste ' + COL[m[1]].fr[1], m => 'Pista ' + COL[m[1]].it[1], m => COL[m[1]].ja[1] + 'コース'],
    [re('Done at @T'), 'Fertig um $1', 'Fin à $1', 'Fine alle $1', '$1に終了'],
    [re('(Down|Lift|Ride down|Bus|Ski route) to (.+)'), '{1} → {2}', '{1} → {2}', '{1} → {2}', '{1} → {2}'],
    [re("You're not at (.+) right now"), 'Du bist gerade nicht in {1}', 'Vous n’êtes pas à {1} en ce moment', 'Al momento non sei a {1}', '現在{1}にいません'],
    [re('from (.+)'), 'ab {1}', 'depuis {1}', 'da {1}', '{1}から'],
    [re('→ (.+)'), '→ {1}', '→ {1}', '→ {1}', '→ {1}'],
    [re('· (.+)'), '· {1}', '· {1}', '· {1}', '・{1}'],
    // conditions
    [re('Next (\\d+) days?'), m => m[1] === '1' ? 'Nächster Tag' : 'Nächste ' + m[1] + ' Tage', m => m[1] === '1' ? 'Demain' : 'Les ' + m[1] + ' prochains jours', m => m[1] === '1' ? 'Domani' : 'Prossimi ' + m[1] + ' giorni', '今後$1日間'],
    [re('New snow, (\\d+) days'), 'Neuschnee, $1 Tage', 'Neige fraîche, $1 jours', 'Neve fresca, $1 giorni', '新雪（$1日間）'],
    [re('Last update (.+)'), 'Stand $1', 'Mise à jour $1', 'Aggiornato $1', '更新 $1'],
    [re('Used for plans on (.+)\\.'), 'Gilt für Pläne am $1.', 'Utilisé pour les plans du $1.', 'Usato per i piani del $1.', '$1のプランに使われます。'],
    [re("See what's closed \\((\\d+)\\)"), 'Was ist gesperrt? ($1)', 'Voir ce qui est fermé ($1)', 'Vedi cosa è chiuso ($1)', '閉鎖中を見る（$1）'],
    [re('No live status for (.+) yet, so every lift and run is planned as open\\.'), 'Für {1} gibt es noch keinen Live-Status, daher gelten alle Lifte und Pisten als offen.', 'Pas encore d’état en direct pour {1} : toutes les remontées et pistes sont considérées ouvertes.', 'Ancora nessuno stato in diretta per {1}: tutti gli impianti e le piste sono considerati aperti.', '{1}のライブ情報はまだないため、すべてのリフトとコースを運行中として計画します。'],
    [re('Local time in (.+)\\. This far out the forecast only comes in 6-hour blocks\\. Snow is new snow in that block, roughly\\.'), 'Ortszeit {1}. So weit voraus gibt es die Vorhersage nur in 6-Stunden-Blöcken. Schnee = ungefährer Neuschnee in diesem Block.', 'Heure locale à {1}. Aussi loin, les prévisions ne sont données que par tranches de 6 heures. Neige = neige fraîche approximative sur la tranche.', 'Ora locale a {1}. Così avanti le previsioni sono solo a blocchi di 6 ore. Neve = neve fresca indicativa nel blocco.', '{1}の現地時間。この先の予報は6時間ごとのみです。雪はその時間帯のおおよその新雪量です。'],
    [re('Local time in (.+)\\. Snow is new snow in that hour, roughly\\.'), 'Ortszeit {1}. Schnee = ungefährer Neuschnee in dieser Stunde.', 'Heure locale à {1}. Neige = neige fraîche approximative dans l’heure.', 'Ora locale a {1}. Neve = neve fresca indicativa nell’ora.', '{1}の現地時間。雪はその1時間のおおよその新雪量です。'],
    [re('(.*)Lifts and runs:'), '{1}Lifte und Pisten:', '{1}Remontées et pistes :', '{1}Impianti e piste:', '{1}リフトとコース：'],
    [re('(.*)Hourly:'), '{1}Stündlich:', '{1}Par heure :', '{1}Orarie:', '{1}1時間ごと：'],
    [re('Data from (.+)'), 'Daten von $1', 'Données de $1', 'Dati di $1', 'データ：$1'],
    // directions
    [re('Near (.+)'), 'Bei {1}', 'Près de {1}', 'Vicino a {1}', '{1}付近'],
    [re('Allow (.+) runs for this trip'), m => cap(colList(m[1])) + ' Pisten für diese Strecke erlauben', m => 'Autoriser les pistes ' + colList(m[1]) + ' pour ce trajet', m => 'Consenti piste ' + colList(m[1]) + ' per questo percorso', m => 'このルートで' + colList(m[1]) + 'コースを許可'],
    [re('(\\d+) (.+?) runs? on the way'), m => m[1] + ' ' + colList(m[2]) + ' Piste(n) unterwegs', m => m[1] + ' piste(s) ' + colList(m[2]) + ' en chemin', m => m[1] + ' pista/e ' + colList(m[2]) + ' lungo la strada', m => '途中に' + colList(m[2]) + 'コース' + m[1] + '本'],
    [re('arrive @T'), 'Ankunft $1', 'arrivée $1', 'arrivo $1', '$1着'],
    [re("There's no way there on (.+) runs\\."), m => 'Kein Weg dorthin, wenn nur ' + colList(m[1]) + ' Pisten erlaubt sind.', m => 'Aucun chemin par les pistes ' + colList(m[1]) + '.', m => 'Nessun percorso su piste ' + colList(m[1]) + '.', m => colList(m[1]) + 'コースだけでは行けません。'],
    [re('This trip uses (.+) runs, shown below in their colors\\.'), m => 'Diese Strecke nutzt ' + colList(m[1]) + ' Pisten, unten in ihren Farben.', m => 'Ce trajet emprunte des pistes ' + colList(m[1]) + ', en couleur ci-dessous.', m => 'Questo percorso usa piste ' + colList(m[1]) + ', mostrate sotto nei loro colori.', m => 'このルートは' + colList(m[1]) + 'コースを使います（下に色で表示）。'],
    [re(`This trip uses (.+) runs, shown below in (${C3})\\.`), m => 'Diese Strecke nutzt ' + colList(m[1]) + ' Pisten, unten farbig markiert.', m => 'Ce trajet emprunte des pistes ' + colList(m[1]) + ', en couleur ci-dessous.', m => 'Questo percorso usa piste ' + colList(m[1]) + ', evidenziate sotto.', m => 'このルートは' + colList(m[1]) + 'コースを使います（下に色で表示）。'],
    [re('Arrive at (.+?) · (\\d+) min(?: · (.+))?'), m => 'Ankunft in ' + tr(m[1]) + ' · ' + m[2] + ' Min.' + (m[3] ? ' · ' + tr(m[3]) : ''), m => 'Arrivée à ' + tr(m[1]) + ' · ' + m[2] + ' min' + (m[3] ? ' · ' + tr(m[3]) : ''), m => 'Arrivo a ' + tr(m[1]) + ' · ' + m[2] + ' min' + (m[3] ? ' · ' + tr(m[3]) : ''), m => tr(m[1]) + 'に到着・' + m[2] + '分' + (m[3] ? '・' + tr(m[3]) : '')],
    [re('Arrive at (.+)'), 'Ankunft in {1}', 'Arrivée à {1}', 'Arrivo a {1}', '{1}に到着'],
    [re('Go back to (.+) runs only'), m => 'Wieder nur ' + colList(m[1]) + ' Pisten', m => 'Revenir aux pistes ' + colList(m[1]) + ' seulement', m => 'Torna solo alle piste ' + colList(m[1]), m => colList(m[1]) + 'コースのみに戻す'],
    [re("You don't seem to be at (.+) right now\\. Tap From and pick where you are\\."), 'Du scheinst gerade nicht in {1} zu sein. Tippe auf „Von“ und wähle, wo du bist.', 'Vous ne semblez pas être à {1}. Touchez « De » et choisissez où vous êtes.', 'Sembra che tu non sia a {1}. Tocca «Da» e scegli dove sei.', '現在{1}にいないようです。「出発」をタップして場所を選んでください。'],
    // planner warnings
    [re('No run with these colors comes down to the (.+) bottom station, so the plan finishes anywhere in (.+)\\.'), 'Keine Piste in diesen Farben führt zur Talstation $1, daher endet der Plan irgendwo in {2}.', 'Aucune piste de ces couleurs ne descend à la gare de $1 : le plan se termine ailleurs à {2}.', 'Nessuna pista di questi colori scende alla stazione a valle di $1, quindi il piano finisce altrove a {2}.', 'この色のコースでは$1の山麓駅に下りられないため、{2}のどこかで終わります。'],
    [re('Lifts open at @T, so the day starts then\\.'), 'Die Lifte öffnen um $1, also beginnt der Tag dann.', 'Les remontées ouvrent à $1 : la journée commence à cette heure.', 'Gli impianti aprono alle $1, quindi la giornata inizia allora.', 'リフトは$1に運行開始なので、その時刻から始まります。'],
    [re('No open way back to (.+) from (.+) with these settings\\.'), 'Mit diesen Einstellungen gibt es keinen offenen Weg von {2} zurück nach {1}.', 'Aucun chemin ouvert de {2} vers {1} avec ces réglages.', 'Nessuna strada aperta da {2} a {1} con queste impostazioni.', 'この設定では{2}から{1}へ戻る道がありません。'],
    [re('Could not reach (.+) with these settings\\.'), '{1} ist mit diesen Einstellungen nicht erreichbar.', '{1} est inaccessible avec ces réglages.', '{1} non è raggiungibile con queste impostazioni.', 'この設定では{1}に行けません。'],
    [re("By @T you'll have skied every (.+) run you can reach, so the rest of the day repeats a few favorites\\."), m => 'Bis ' + m[1] + ' bist du alle erreichbaren Pisten (' + colList(m[2], 2) + ') gefahren, danach wiederholt der Tag ein paar Favoriten.', m => 'À ' + m[1] + ', vous aurez fait toutes les pistes ' + colList(m[2]) + ' accessibles : la suite reprend quelques favorites.', m => 'Entro le ' + m[1] + ' avrai fatto tutte le piste ' + colList(m[2]) + ' raggiungibili, poi si ripetono alcune preferite.', m => m[1] + 'までに行ける' + colList(m[2]) + 'コースはすべて滑り終えるため、残りはお気に入りを繰り返します。'],
    [re('Done early: nothing more fits before @T\\.'), 'Früh fertig: Vor $1 passt nichts mehr.', 'Fini tôt : rien d’autre ne tient avant $1.', 'Finito presto: nient’altro ci sta prima delle $1.', '早めに終了：$1までに入る行程がありません。'],
    [re('(.+) is needed at @T, after its last ride\\.'), '{1} wird um $2 gebraucht, nach der letzten Fahrt.', '{1} est nécessaire à $2, après sa dernière montée.', '{1} serve alle $2, dopo l’ultima corsa.', '{1}は$2に必要ですが、最終便の後です。'],
    [re('(.+) is the link home: last ride about @T\\.'), '{1} ist der Weg zurück: letzte Fahrt etwa um $2.', '{1} est la liaison du retour : dernière montée vers $2.', '{1} è il collegamento per il ritorno: ultima corsa verso le $2.', '{1}が帰りの連絡手段です：最終便は約$2。'],
    [re('Longest line: about (\\d+) min at (.+) \\(@T\\)\\.'), 'Längste Wartezeit: etwa $1 Min. an {2} ($3).', 'Plus longue attente : environ $1 min à {2} ($3).', 'Coda più lunga: circa $1 min a {2} ($3).', '最長の待ち時間：{2}で約$1分（$3）。'],
    [re('(.+?\\.) (Turn on ski buses in your route and it works\\.|(?:Some runs are closed that day\\. )?Try another run color on the Plan tab\\.)'), '{1} {2}', '{1} {2}', '{1} {2}', '{1} {2}'],
    // the text message
    [re('Our ski day at (.+)'), 'Unser Skitag in $1', 'Notre journée de ski à $1', 'La nostra giornata di sci a $1', '$1でのスキーの1日'],
    [re('Full plan, map and live closures: (.+)'), 'Ganzer Plan, Karte und aktuelle Sperrungen: $1', 'Plan complet, carte et fermetures en direct : $1', 'Piano completo, mappa e chiusure in tempo reale: $1', 'プラン全体、マップ、最新の閉鎖情報：$1'],
    [re('Ski day at (.+?): @T to @T from (.+?), (\\d+) runs, (.+?) runs( only)?(?:, (a break in|lunch at) (.+) @T)?\\.'), m => share(m), m => share(m), m => share(m), m => share(m)],
    // footer under the share screen
    [re('(.+?)\\. Map data © OpenStreetMap contributors \\(ODbL\\), via (.+?), (\\d{4}-\\d\\d-\\d\\d)\\. Run colors from OpenStreetMap difficulty; villages, huts and après bars from the hand-built map\\.'),
      '$1. Kartendaten © OpenStreetMap-Mitwirkende (ODbL), über $2, $3. Pistenfarben nach OpenStreetMap; Orte, Hütten und Après-Ski-Bars von Hand ergänzt.',
      '$1. Données © contributeurs OpenStreetMap (ODbL), via $2, $3. Couleurs des pistes d’après OpenStreetMap ; villages, refuges et bars après-ski ajoutés à la main.',
      '$1. Dati mappa © collaboratori di OpenStreetMap (ODbL), tramite $2, $3. Colori delle piste da OpenStreetMap; paesi, rifugi e bar après-ski aggiunti a mano.',
      '$1。地図データ © OpenStreetMap 寄稿者（ODbL）、$2 経由、$3。コースの色は OpenStreetMap の難易度、村・ヒュッテ・アフタースキーのバーは手作業で追加。'],
  ];
  // place names made by the map builder: tried last, on text that has no · , → in it
  const N = [
    // place names made by the map builder
    [re('Top of (.+)'), '$1 Bergstation', '$1 (haut)', '$1 (monte)', '$1 山頂駅'],
    [re('Bottom of (.+)'), '$1 Talstation', '$1 (bas)', '$1 (valle)', '$1 山麓駅'],
    [re('(.+) \\(ride down\\)'), '$1 (Talfahrt)', '$1 (descente)', '$1 (discesa)', '$1（下り）'],
    [re('(.+) village'), '$1 (Ort)', '$1 (village)', '$1 (paese)', '$1 村'],
    [re('Mountain restaurant at the top of (.+)'), 'Bergrestaurant, $1 Bergstation', 'Restaurant d’altitude, $1 (haut)', 'Ristorante in quota, $1 (monte)', '$1 山頂駅のレストラン'],
    [re('Restaurants at (.+)'), 'Restaurants bei $1', 'Restaurants à $1', 'Ristoranti a $1', '$1 のレストラン'],
    [re('Restaurant at (.+)'), 'Restaurant bei $1', 'Restaurant à $1', 'Ristorante a $1', '$1 のレストラン'],
    [re('Huts at (.+)'), 'Hütten bei $1', 'Refuges à $1', 'Rifugi a $1', '$1 のヒュッテ'],
    [re('(.+) restaurants'), 'Restaurants $1', 'Restaurants $1', 'Ristoranti $1', '$1 のレストラン'],
    [re('(.+) restaurant'), 'Restaurant $1', 'Restaurant $1', 'Ristorante $1', '$1 レストラン'],
    [re('(.+) huts'), 'Hütten $1', 'Refuges $1', 'Rifugi $1', '$1 のヒュッテ'],
    [re('(.+) hut'), '$1 Hütte', 'Refuge $1', 'Rifugio $1', '$1 ヒュッテ'],
    [re('(.+) \\((.+) top\\)'), '$1 ($2 Bergstation)', '$1 ($2, haut)', '$1 ($2, monte)', '$1（$2 山頂駅）'],
    [re('(.+) bottom'), '$1 Talstation', '$1 (bas)', '$1 (valle)', '$1 下'],
    [re('(.+) top'), '$1 Bergstation', '$1 (haut)', '$1 (monte)', '$1 上'],
    [re('On (.+ / .+|[^ ]+.*)'), 'Auf $1', 'Sur $1', 'Su $1', '$1 上'],
  ];
  function share(m) {
    const [, a, t1, t2, from, n, cols, only, kind, place, t3] = m, cl = colList(cols), pl = place ? tr(place) : '';
    const L = {
      de: `Skitag in ${a}: ${t1} bis ${t2} ab ${tr(from)}, ${n} Pisten, ${only ? 'nur ' : ''}${cl} Pisten${kind ? (kind === 'lunch at' ? ', Mittagessen: ' : ', Pause in ') + pl + ' ' + t3 : ''}.`,
      fr: `Journée de ski à ${a} : de ${t1} à ${t2} depuis ${tr(from)}, ${n} pistes, ${only ? 'uniquement des ' : ''}pistes ${cl}${kind ? (kind === 'lunch at' ? ', déjeuner : ' : ', pause à ') + pl + ' ' + t3 : ''}.`,
      it: `Giornata di sci a ${a}: dalle ${t1} alle ${t2} da ${tr(from)}, ${n} piste, ${only ? 'solo ' : ''}piste ${cl}${kind ? (kind === 'lunch at' ? ', pranzo: ' : ', pausa a ') + pl + ' ' + t3 : ''}.`,
      ja: `${a}でのスキー：${t1}〜${t2}、${tr(from)}から出発、${n}コース、${cl}コース${only ? 'のみ' : ''}${kind ? (kind === 'lunch at' ? '、ランチ：' : '、休憩：') + pl + ' ' + t3 : ''}。`
    };
    return L[lang];
  }

  const D = {}; for (const l of ['de', 'fr', 'it', 'ja']) { D[l] = new Map(); X.forEach(r => D[l].set(r[0], r[1 + IX[l]])); }
  const cache = new Map();
  function core(s, depth) {
    const d = D[lang]; if (d.has(s)) return d.get(s);
    if (depth > 6) return s;
    for (const row of P) { const m = row[0].exec(s); if (!m) continue;
      const t = row[1 + IX[lang]];
      if (typeof t === 'function') return t(m);
      return t.replace(/\{(\d)\}|\$(\d)/g, (_, a, b) => a ? (m[a] == null ? '' : core(m[a], depth + 1)) : (m[b] == null ? '' : m[b])); }
    for (const sep of ['\n', ' · ', ' → ', ', ']) if (s.includes(sep)) {
      const parts = s.split(sep), out = parts.map(p => core(p, depth + 1));
      if (out.some((o, i) => o !== parts[i])) return out.join(lang === 'ja' && sep === ', ' ? '、' : sep);
    }
    for (const row of N) { const m = row[0].exec(s); if (!m) continue;
      return row[1 + IX[lang]].replace(/\{(\d)\}|\$(\d)/g, (_, a, b) => a ? (m[a] == null ? '' : core(m[a], depth + 1)) : (m[b] == null ? '' : m[b])); }
    return s;
  }
  function tr(s) {
    if (lang === 'en' || s == null) return s;
    s = String(s); const m = /^(\s*)([\s\S]*?)(\s*)$/.exec(s); if (!m[2] || !/[A-Za-z]/.test(m[2])) return s;
    const k = lang + '|' + m[2]; let v = cache.get(k);
    if (v === undefined) { try { v = core(m[2], 0); } catch (e) { v = m[2]; } cache.set(k, v); }
    return m[1] + v + m[3];
  }

  // ---------- the page: text, labels, and canvas drawing ----------
  const EN = new WeakMap(), OUT = new WeakMap(), ATTRS = ['placeholder', 'aria-label', 'title', 'alt'];
  const skip = n => { const p = n.nodeType === 3 ? n.parentNode : n; return !p || (p.closest && p.closest('script,style,.notr')); };
  function doText(n) { if (skip(n)) return; const v = n.nodeValue;
    if (OUT.get(n) === v) return; EN.set(n, v); const t = tr(v); OUT.set(n, t); if (t !== v) n.nodeValue = t; }
  function doAttrs(el) { if (!el.getAttribute || skip(el)) return; for (const a of ATTRS) { const v = el.getAttribute(a); if (!v) continue;
    const key = '__i18n_' + a; if (el[key] && el[key][1] === v) continue; const t = tr(v); el[key] = [v, t]; if (t !== v) el.setAttribute(a, t); } }
  function walk(root) { if (lang === 'en' || !root) return;
    if (root.nodeType === 3) return doText(root);
    if (root.nodeType !== 1 && root.nodeType !== 9 && root.nodeType !== 11) return;
    if (root.nodeType === 1) doAttrs(root);
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT); let n;
    while ((n = w.nextNode())) n.nodeType === 3 ? doText(n) : doAttrs(n); }
  let mo = null;
  function watch() { if (mo || lang === 'en') return;
    mo = new MutationObserver(ms => { for (const m of ms) {
      if (m.type === 'characterData') doText(m.target);
      else if (m.type === 'attributes') doAttrs(m.target);
      else m.addedNodes.forEach(walk); } });
    mo.observe(document.documentElement, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ATTRS });
    walk(document.body); }
  // Canvas text (3D map labels, share picture) goes through the same lookup.
  const C2 = window.CanvasRenderingContext2D && CanvasRenderingContext2D.prototype;
  if (C2) { const f = C2.fillText, s = C2.strokeText, ms = C2.measureText;
    C2.fillText = function (t, ...a) { return f.call(this, tr(t), ...a); };
    C2.strokeText = function (t, ...a) { return s.call(this, tr(t), ...a); };
    C2.measureText = function (t) { return ms.call(this, tr(t)); }; }

  function setLang(l) { if (!LANGS.includes(l)) l = 'en'; const was = lang; lang = l;
    try { localStorage.setItem('lang', l); } catch (e) {}
    document.documentElement.lang = l;
    if (was === l) return;
    // put every translated text back to English, then translate again in the new language
    const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT); let n;
    while ((n = w.nextNode())) if (EN.has(n) && OUT.get(n) === n.nodeValue) { n.nodeValue = EN.get(n); OUT.delete(n); }
    document.querySelectorAll('*').forEach(el => { for (const a of ATTRS) { const k = '__i18n_' + a; if (el[k] && el.getAttribute(a) === el[k][1]) el.setAttribute(a, el[k][0]); delete el[k]; } });
    if (l === 'en') { if (mo) { mo.disconnect(); mo = null; } } else if (mo) walk(document.body); else watch();
  }
  const SHORT = { Today: { fr: 'Auj.', it: 'Oggi', de: 'Heute', ja: '今日' } };
  window.I18N = { short: t => lang !== 'en' && SHORT[t] && SHORT[t][lang] || tr(t), tr, set: setLang, get lang() { return lang; }, locale: () => LOCALE[lang] };
  window.LOC = () => LOCALE[lang];
  window.TR = tr;
  document.documentElement.lang = lang;
  if (document.body) watch(); else document.addEventListener('DOMContentLoaded', watch);
})();
