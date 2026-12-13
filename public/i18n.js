/* Hati Padi · live Bali clock + language switcher (prototype translations of key UI text) */
(()=>{
const K=['Stay','Experiences','Offers','Eat','Swim','Unwind',
'Escape to the |paddies|','“Hati padi” means |the heart of the rice.|',
'Seven antique Indonesian wooden bungalows in the rice fields of Kelusa, about twenty minutes north of central Ubud.',
'Three ways to stay in the fields',
'Each bungalow is an antique wooden house with its own terrace. Rates depend on your dates, so we answer every request personally.',
'View room','Ask for dates',
'Antique houses among the paddies','Our kitchen, at your table or terrace','An infinity pool over the fields','Golden hour, massage, a good book',
'Check availability','See the bungalows','Book your stay','See offers','Find us','Plan your stay','Read reviews',
'Special invitations and offers',
'Stay a little longer, book a little more directly. Offers for guests who come straight to us.',
'Proposed offers, for the owner to confirm','View offer',
'What our guests say','274 reviews on','Golden hour, then dinner.',
'Quiet fields, close to everything','Open in Google Maps','Follow along on Instagram','Follow on Instagram',
'Ask us about your dates','Fill this in and WhatsApp opens with your message ready to send.',
'Check-in','Check-out','Guests','Room','Your name','Anything else','Send on WhatsApp',
'Good to know','Check-in and check-out','Airport transfer','Is it good for children?','Parking and WiFi','Breakfast','Payment','Pets',
'Contact','Come |stay|','Bookings','Visit','Explore','Location','Book direct','Chat on WhatsApp',
'Ask about your dates','No payment here. WhatsApp opens with your message ready, and we reply personally.',
'Add an experience','Your stay includes','Not included','The offer includes','Terms','Also at Hati Padi','The other rooms','Other offers',
'Size','Beds','Bed','View','Minimum stay','Valid','Name'];
const T={
id:['Menginap','Pengalaman','Penawaran','Makan','Berenang','Bersantai',
'Menepi ke |sawah|','“Hati padi” artinya |jantungnya padi.|',
'Tujuh bungalow kayu antik Indonesia di tengah sawah Kelusa, sekitar dua puluh menit di utara pusat Ubud.',
'Tiga cara menginap di tengah sawah',
'Setiap bungalow adalah rumah kayu antik dengan teras pribadi. Harga tergantung tanggal menginap, jadi setiap permintaan kami jawab secara personal.',
'Lihat kamar','Tanya tanggal',
'Rumah antik di antara sawah','Masakan dapur kami, di meja atau teras Anda','Kolam infinity di atas sawah','Senja, pijat, dan buku yang bagus',
'Cek ketersediaan','Lihat bungalow','Pesan sekarang','Lihat penawaran','Temukan kami','Rencanakan liburan','Baca ulasan',
'Undangan dan penawaran spesial',
'Menginap sedikit lebih lama, pesan langsung ke kami. Penawaran khusus untuk tamu yang memesan langsung.',
'Usulan penawaran, menunggu konfirmasi pemilik','Lihat penawaran',
'Kata tamu kami','274 ulasan di','Senja, lalu makan malam.',
'Sawah yang tenang, dekat ke mana saja','Buka di Google Maps','Ikuti kami di Instagram','Ikuti di Instagram',
'Tanyakan tanggal menginap Anda','Isi formulir ini dan WhatsApp akan terbuka dengan pesan yang siap dikirim.',
'Check-in','Check-out','Tamu','Kamar','Nama Anda','Catatan lain','Kirim via WhatsApp',
'Info penting','Check-in dan check-out','Transfer bandara','Cocok untuk anak-anak?','Parkir dan WiFi','Sarapan','Pembayaran','Hewan peliharaan',
'Kontak','Ayo |menginap|','Reservasi','Alamat','Jelajahi','Lokasi','Pesan langsung','Chat di WhatsApp',
'Tanyakan tanggal Anda','Tanpa pembayaran di sini. WhatsApp terbuka dengan pesan siap kirim, dan kami membalas secara personal.',
'Tambah pengalaman','Termasuk dalam menginap','Tidak termasuk','Termasuk dalam penawaran','Syarat','Juga di Hati Padi','Kamar lainnya','Penawaran lainnya',
'Luas','Kasur','Kasur','Pemandangan','Minimal menginap','Berlaku','Nama'],
fr:['Séjour','Expériences','Offres','Manger','Nager','Se détendre',
'S’évader dans les |rizières|','« Hati padi » signifie |le cœur du riz.|',
'Sept bungalows indonésiens anciens en bois, au milieu des rizières de Kelusa, à une vingtaine de minutes au nord du centre d’Ubud.',
'Trois façons de séjourner dans les rizières',
'Chaque bungalow est une maison ancienne en bois avec sa propre terrasse. Les tarifs dépendent de vos dates, nous répondons donc personnellement à chaque demande.',
'Voir la chambre','Demander vos dates',
'Des maisons anciennes parmi les rizières','Notre cuisine, à votre table ou sur la terrasse','Une piscine à débordement face aux rizières','Lumière dorée, massage et un bon livre',
'Vérifier les disponibilités','Voir les bungalows','Réserver votre séjour','Voir les offres','Nous trouver','Préparer votre séjour','Lire les avis',
'Invitations et offres spéciales',
'Restez un peu plus longtemps, réservez en direct. Des offres pour les hôtes qui viennent directement à nous.',
'Offres proposées, à confirmer par le propriétaire','Voir l’offre',
'Ce que disent nos hôtes','274 avis sur','Lumière dorée, puis dîner.',
'Des rizières paisibles, près de tout','Ouvrir dans Google Maps','Suivez-nous sur Instagram','Suivre sur Instagram',
'Demandez-nous vos dates','Remplissez ce formulaire et WhatsApp s’ouvre avec votre message prêt à envoyer.',
'Arrivée','Départ','Voyageurs','Chambre','Votre nom','Autre chose','Envoyer sur WhatsApp',
'Bon à savoir','Arrivée et départ','Transfert aéroport','Adapté aux enfants ?','Parking et WiFi','Petit-déjeuner','Paiement','Animaux',
'Contact','Venez |séjourner|','Réservations','Adresse','Explorer','Accès','Réserver en direct','Discuter sur WhatsApp',
'Demandez vos dates','Aucun paiement ici. WhatsApp s’ouvre avec votre message prêt, et nous répondons personnellement.',
'Ajouter une expérience','Votre séjour comprend','Non inclus','L’offre comprend','Conditions','Aussi à Hati Padi','Les autres chambres','Autres offres',
'Surface','Lits','Lit','Vue','Séjour minimum','Validité','Nom'],
es:['Alojamiento','Experiencias','Ofertas','Comer','Nadar','Relajarse',
'Escápate a los |arrozales|','“Hati padi” significa |el corazón del arroz.|',
'Siete bungalós antiguos de madera indonesia entre los arrozales de Kelusa, a unos veinte minutos al norte del centro de Ubud.',
'Tres formas de alojarse entre arrozales',
'Cada bungaló es una casa antigua de madera con su propia terraza. Las tarifas dependen de tus fechas, así que respondemos cada solicitud personalmente.',
'Ver habitación','Consultar fechas',
'Casas antiguas entre los arrozales','Nuestra cocina, en tu mesa o en tu terraza','Una piscina infinita sobre los arrozales','Hora dorada, masaje y un buen libro',
'Ver disponibilidad','Ver los bungalós','Reserva tu estancia','Ver ofertas','Cómo llegar','Planea tu estancia','Leer reseñas',
'Invitaciones y ofertas especiales',
'Quédate un poco más, reserva directamente. Ofertas para quienes reservan directamente con nosotros.',
'Ofertas propuestas, pendientes de confirmar por el propietario','Ver oferta',
'Lo que dicen nuestros huéspedes','274 reseñas en','Hora dorada, y luego la cena.',
'Arrozales tranquilos, cerca de todo','Abrir en Google Maps','Síguenos en Instagram','Seguir en Instagram',
'Consúltanos tus fechas','Rellena esto y WhatsApp se abrirá con tu mensaje listo para enviar.',
'Llegada','Salida','Huéspedes','Habitación','Tu nombre','Algo más','Enviar por WhatsApp',
'Información útil','Entrada y salida','Traslado al aeropuerto','¿Es apto para niños?','Aparcamiento y WiFi','Desayuno','Pago','Mascotas',
'Contacto','Ven a |quedarte|','Reservas','Visítanos','Explorar','Ubicación','Reservar directo','Chatear por WhatsApp',
'Consulta tus fechas','Aquí no se paga nada. WhatsApp se abre con tu mensaje listo y respondemos personalmente.',
'Añadir una experiencia','Tu estancia incluye','No incluido','La oferta incluye','Condiciones','También en Hati Padi','Las otras habitaciones','Otras ofertas',
'Tamaño','Camas','Cama','Vista','Estancia mínima','Validez','Nombre'],
de:['Wohnen','Erlebnisse','Angebote','Essen','Schwimmen','Entspannen',
'Auszeit in den |Reisfeldern|','„Hati padi“ bedeutet |das Herz des Reises.|',
'Sieben antike indonesische Holzbungalows in den Reisfeldern von Kelusa, etwa zwanzig Minuten nördlich vom Zentrum Ubuds.',
'Drei Arten, in den Reisfeldern zu wohnen',
'Jeder Bungalow ist ein antikes Holzhaus mit eigener Terrasse. Die Preise hängen von Ihren Reisedaten ab, deshalb beantworten wir jede Anfrage persönlich.',
'Zimmer ansehen','Daten anfragen',
'Antike Häuser zwischen den Reisfeldern','Unsere Küche, an Ihrem Tisch oder auf der Terrasse','Ein Infinity-Pool über den Feldern','Goldene Stunde, Massage, ein gutes Buch',
'Verfügbarkeit prüfen','Bungalows ansehen','Aufenthalt buchen','Angebote ansehen','Anfahrt','Aufenthalt planen','Bewertungen lesen',
'Besondere Einladungen und Angebote',
'Etwas länger bleiben, direkt buchen. Angebote für Gäste, die direkt bei uns buchen.',
'Vorgeschlagene Angebote, Bestätigung durch den Inhaber ausstehend','Angebot ansehen',
'Was unsere Gäste sagen','274 Bewertungen auf','Goldene Stunde, dann Abendessen.',
'Ruhige Felder, nah an allem','In Google Maps öffnen','Folgen Sie uns auf Instagram','Auf Instagram folgen',
'Fragen Sie uns nach Ihren Daten','Ausfüllen, und WhatsApp öffnet sich mit Ihrer fertigen Nachricht.',
'Anreise','Abreise','Gäste','Zimmer','Ihr Name','Sonstiges','Per WhatsApp senden',
'Gut zu wissen','An- und Abreise','Flughafentransfer','Für Kinder geeignet?','Parken und WLAN','Frühstück','Zahlung','Haustiere',
'Kontakt','Kommen Sie |vorbei|','Buchungen','Adresse','Entdecken','Lage','Direkt buchen','Per WhatsApp chatten',
'Fragen Sie nach Ihren Daten','Hier wird nichts bezahlt. WhatsApp öffnet sich mit Ihrer Nachricht, und wir antworten persönlich.',
'Erlebnis hinzufügen','Ihr Aufenthalt beinhaltet','Nicht inbegriffen','Das Angebot beinhaltet','Bedingungen','Außerdem bei Hati Padi','Die anderen Zimmer','Weitere Angebote',
'Größe','Betten','Bett','Aussicht','Mindestaufenthalt','Gültig','Name'],
ru:['Проживание','Впечатления','Предложения','Еда','Бассейн','Отдых',
'Сбегите к |рисовым полям|','«Хати пади» означает |сердце риса.|',
'Семь старинных индонезийских деревянных бунгало среди рисовых полей Келусы, примерно в двадцати минутах к северу от центра Убуда.',
'Три способа остановиться среди полей',
'Каждое бунгало — старинный деревянный дом с собственной террасой. Цены зависят от дат, поэтому мы отвечаем на каждый запрос лично.',
'Смотреть номер','Узнать о датах',
'Старинные дома среди рисовых полей','Наша кухня — за вашим столом или на террасе','Инфинити-бассейн над полями','Золотой час, массаж, хорошая книга',
'Проверить наличие','Смотреть бунгало','Забронировать','Смотреть предложения','Как добраться','Спланировать отдых','Читать отзывы',
'Особые приглашения и предложения',
'Оставайтесь подольше, бронируйте напрямую. Предложения для гостей, которые бронируют у нас напрямую.',
'Предлагаемые акции, ожидают подтверждения владельца','Смотреть предложение',
'Что говорят гости','274 отзыва в','Золотой час, затем ужин.',
'Тихие поля рядом со всем','Открыть в Google Maps','Следите за нами в Instagram','Подписаться в Instagram',
'Спросите нас о датах','Заполните форму, и WhatsApp откроется с готовым сообщением.',
'Заезд','Выезд','Гости','Номер','Ваше имя','Что-то ещё','Отправить в WhatsApp',
'Полезно знать','Заезд и выезд','Трансфер из аэропорта','Подходит ли для детей?','Парковка и Wi-Fi','Завтрак','Оплата','Животные',
'Контакты','Приезжайте |к нам|','Бронирование','Адрес','Обзор','Расположение','Бронировать напрямую','Написать в WhatsApp',
'Спросите о датах','Здесь ничего не нужно оплачивать. WhatsApp откроется с готовым сообщением, и мы ответим лично.',
'Добавить впечатление','В проживание входит','Не включено','В предложение входит','Условия','Также в Hati Padi','Другие номера','Другие предложения',
'Площадь','Кровати','Кровать','Вид','Минимальный срок','Действует','Имя'],
ja:['客室','体験','特典','食事','プール','くつろぎ',
'|田んぼ|へ、静かな逃避行','「ハティ・パディ」とは|“稲の心”|という意味です。',
'クルサの田園に佇む、インドネシアのアンティーク木造バンガロー7棟。ウブド中心部から北へ車で約20分。',
'田園に泊まる、3つのスタイル',
'各バンガローは専用テラス付きのアンティーク木造家屋です。料金はご希望の日程によって異なるため、一件ずつ丁寧にお返事いたします。',
'客室を見る','空室を問い合わせる',
'田園に佇むアンティークの家','自家製の料理を、テーブルでもテラスでも','田園を望むインフィニティプール','夕暮れ、マッサージ、そして一冊の本',
'空室を確認','バンガローを見る','予約する','特典を見る','アクセス','滞在を計画','口コミを読む',
'特別なご招待と特典',
'少し長めの滞在を、直接予約で。直接ご予約いただいたお客様への特典です。',
'特典案（オーナー確認待ち）','特典を見る',
'ゲストの声','274件のレビュー','夕暮れ、そしてディナー。',
'静かな田園、どこへも近く','Google マップで開く','Instagramをフォロー','Instagramでフォロー',
'ご希望の日程をお聞かせください','入力するとWhatsAppが開き、メッセージをそのまま送信できます。',
'チェックイン','チェックアウト','人数','客室','お名前','その他のご要望','WhatsAppで送信',
'ご案内','チェックイン・チェックアウト','空港送迎','子ども連れでも大丈夫？','駐車場とWi-Fi','朝食','お支払い','ペット',
'お問い合わせ','|ご予約|はこちら','ご予約','所在地','見どころ','ロケーション','直接予約','WhatsAppでチャット',
'日程を問い合わせる','ここでのお支払いはありません。WhatsAppがメッセージ入力済みで開き、スタッフが個別にお返事します。',
'体験を追加','ご宿泊に含まれるもの','含まれないもの','特典に含まれるもの','条件','Hati Padiのその他','ほかの客室','ほかの特典',
'広さ','ベッド','ベッド','眺望','最低宿泊数','有効期間','お名前'],
ko:['객실','경험','혜택','다이닝','수영','휴식',
'|논|으로 떠나는 휴식','“하티 파디”는 |‘벼의 마음’|이라는 뜻입니다.',
'클루사의 논 한가운데 자리한 인도네시아 앤틱 목조 방갈로 7채. 우붓 중심에서 북쪽으로 약 20분 거리입니다.',
'논 속에서 머무는 세 가지 방법',
'모든 방갈로는 전용 테라스가 있는 앤틱 목조 주택입니다. 요금은 날짜에 따라 달라지므로 모든 문의에 직접 답변드립니다.',
'객실 보기','날짜 문의',
'논 사이의 앤틱 하우스','테이블이나 테라스에서 즐기는 저희 주방 요리','논 위로 펼쳐진 인피니티 풀','골든 아워, 마사지, 좋은 책 한 권',
'예약 가능 여부 확인','방갈로 보기','예약하기','혜택 보기','오시는 길','여행 계획하기','리뷰 읽기',
'특별한 초대와 혜택',
'조금 더 오래 머물고, 직접 예약하세요. 직접 예약하는 고객을 위한 혜택입니다.',
'제안 혜택 (소유주 확인 예정)','혜택 보기',
'게스트 후기','리뷰 274개 ·','골든 아워, 그리고 저녁 식사.',
'조용한 논, 어디든 가까운 곳','Google 지도에서 열기','인스타그램에서 만나요','인스타그램 팔로우',
'원하시는 날짜를 문의하세요','작성하시면 메시지가 준비된 상태로 WhatsApp이 열립니다.',
'체크인','체크아웃','인원','객실','성함','기타 요청','WhatsApp으로 보내기',
'알아두세요','체크인 및 체크아웃','공항 픽업','아이와 함께해도 괜찮나요?','주차 및 Wi-Fi','조식','결제','반려동물',
'연락처','|머물러| 오세요','예약','주소','둘러보기','위치','직접 예약','WhatsApp 채팅',
'날짜 문의하기','여기서는 결제가 없습니다. 메시지가 준비된 WhatsApp이 열리고, 직접 답변드립니다.',
'경험 추가','숙박 포함 사항','불포함 사항','혜택 포함 사항','이용 조건','Hati Padi의 다른 공간','다른 객실','다른 혜택',
'면적','침대','침대','전망','최소 숙박','유효 기간','성함'],
zh:['住宿','体验','优惠','美食','泳池','放松',
'逃往|稻田|','“Hati padi”的意思是|稻之心。|',
'七栋古老的印尼木屋，坐落在克鲁萨的稻田之中，距乌布市中心以北约二十分钟车程。',
'在稻田间入住的三种方式',
'每栋木屋都是带私人露台的古董木屋。价格取决于您的入住日期，因此我们会亲自回复每一份咨询。',
'查看客房','询问日期',
'稻田间的古董木屋','我们的厨房，送到您的餐桌或露台','俯瞰稻田的无边泳池','黄昏、按摩与一本好书',
'查询空房','查看木屋','预订住宿','查看优惠','如何到达','规划行程','阅读评价',
'特别邀请与优惠',
'多住几晚，直接预订。专为直接向我们预订的客人提供的优惠。',
'优惠方案（待业主确认）','查看优惠',
'客人怎么说','274 条评价 ·','黄昏，然后晚餐。',
'宁静稻田，交通便利','在 Google 地图中打开','在 Instagram 关注我们','关注 Instagram',
'咨询您的入住日期','填写后，WhatsApp 将打开并附上已写好的消息。',
'入住','退房','人数','房型','您的姓名','其他需求','通过 WhatsApp 发送',
'须知','入住与退房','机场接送','适合带孩子吗？','停车与 WiFi','早餐','付款','宠物',
'联系我们','来|小住|吧','预订','地址','探索','位置','直接预订','WhatsApp 聊天',
'咨询日期','此处无需付款。WhatsApp 会打开并附上消息，我们将亲自回复。',
'添加体验','住宿包含','不包含','优惠包含','条款','Hati Padi 的其他选择','其他客房','其他优惠',
'面积','床型','床型','景观','最少入住','有效期','姓名']};
const K2=['Seven antique wooden bungalows, each with its own terrace over the rice.','Meals cooked to order in the restaurant, or brought to your bungalow.','Swim to the edge and look straight out across the terraces.','Balinese massage on the property, a quiet library, and the fields turning amber at five.'];
const T2={
id:['Tujuh bungalow kayu antik, masing-masing dengan teras menghadap sawah.','Masakan dimasak sesuai pesanan di restoran, atau diantar ke bungalow Anda.','Berenang sampai ke tepi dan pandang lurus ke hamparan terasering.','Pijat Bali di properti, perpustakaan yang tenang, dan sawah yang berubah keemasan pukul lima sore.'],
fr:['Sept bungalows anciens en bois, chacun avec sa terrasse sur les rizières.','Des plats cuisinés à la demande au restaurant, ou servis dans votre bungalow.','Nagez jusqu’au bord et regardez droit vers les terrasses.','Massage balinais sur place, une bibliothèque calme, et les rizières qui virent à l’ambre vers cinq heures.'],
es:['Siete bungalós antiguos de madera, cada uno con su terraza sobre el arrozal.','Platos cocinados al momento en el restaurante o servidos en tu bungaló.','Nada hasta el borde y mira directamente hacia las terrazas.','Masaje balinés en el alojamiento, una biblioteca tranquila y los arrozales tornándose ámbar a las cinco.'],
de:['Sieben antike Holzbungalows, jeder mit eigener Terrasse über den Reisfeldern.','Frisch zubereitete Gerichte im Restaurant oder direkt an Ihren Bungalow gebracht.','Schwimmen Sie bis zum Rand und blicken Sie direkt über die Terrassen.','Balinesische Massage im Haus, eine ruhige Bibliothek und Felder, die sich um fünf bernsteinfarben färben.'],
ru:['Семь старинных деревянных бунгало, у каждого своя терраса с видом на рисовые поля.','Блюда готовят на заказ в ресторане или приносят прямо в ваше бунгало.','Доплывите до края и смотрите прямо на террасы.','Балийский массаж на территории, тихая библиотека и поля, которые к пяти часам становятся янтарными.'],
ja:['アンティーク木造バンガロー7棟、それぞれに田んぼを望むテラス付き。','レストランで注文ごとに調理した料理を、バンガローへお届けすることも。','プールの縁まで泳げば、目の前に棚田が広がります。','敷地内でのバリニーズマッサージ、静かなライブラリー、そして夕方5時に琥珀色に染まる田園。'],
ko:['앤틱 목조 방갈로 7채, 모두 논을 바라보는 전용 테라스가 있습니다.','레스토랑에서 주문 즉시 조리하거나 방갈로로 가져다 드립니다.','풀 끝까지 헤엄쳐 계단식 논을 정면으로 바라보세요.','숙소 내 발리 마사지, 조용한 도서관, 그리고 다섯 시면 호박색으로 물드는 논.'],
zh:['七栋古董木屋，每栋都有俯瞰稻田的露台。','餐厅现点现做，也可送到您的木屋。','游到泳池边缘，眼前就是层层梯田。','园内的巴厘岛按摩、安静的图书室，以及傍晚五点染成琥珀色的稻田。']};
K.push(...K2);for(const l in T)T[l].push(...T2[l]);
const LANGS=[['en','English','EN'],['id','Bahasa Indonesia','ID'],['fr','Français','FR'],['es','Español','ES'],['de','Deutsch','DE'],['ru','Русский','RU'],['ja','日本語','JA'],['ko','한국어','KO'],['zh','中文（简体）','中文']];
const norm=s=>s.replace(/\s+/g,' ').trim();
const IDX=new Map(K.map((k,i)=>[k,i]));
let lang='en';try{lang=new URLSearchParams(location.search).get('lang')||localStorage.getItem('hplang')||'en'}catch(_){}
if(!LANGS.some(l=>l[0]===lang))lang='en';
const put=(n,v)=>{if(n.textContent!==v)n.textContent=v};
const tr=key=>{const i=IDX.get(key);return lang==='en'||i===undefined?null:T[lang][i]};
const SKIP='script,style,svg,textarea,.preview,.rc,#svmap,.tb,option,.gscore';
let busy=false;
function apply(root){busy=true;
 // elements with <em>: "before|em|after"
 root.querySelectorAll('.tagl,h2,.ftbig').forEach(el=>{const em=el.querySelector(':scope>em');if(!em)return;
  if(!el._en){let b='',a='',seen=false;el.childNodes.forEach(n=>{if(n===em)seen=true;else if(n.nodeType===3)seen?a+=n.textContent:b+=n.textContent});
   const key=norm(b+'|'+em.textContent+'|'+a);if(!IDX.has(key))return;
   el._en={key,b:[...el.childNodes].filter(n=>n.nodeType===3&&n.compareDocumentPosition(em)&4),a:[...el.childNodes].filter(n=>n.nodeType===3&&n.compareDocumentPosition(em)&2),em,ob:b,oe:em.textContent,oa:a}}
  const o=el._en,t=tr(o.key);const [b,e,a]=t?t.split('|'):[o.ob,o.oe,o.oa];
  o.b.forEach((n,i)=>put(n,i?'':b));if(!o.b.length&&b)el.insertBefore(o.b[0]=document.createTextNode(b),em);
  put(o.em,e);o.a.forEach((n,i)=>put(n,i?'':a));if(!o.a.length&&a){const n=document.createTextNode(a);em.after(n);o.a.push(n)}
  el._done=1});
 const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let n;
 while(n=w.nextNode()){const p=n.parentElement;if(!p||p.closest(SKIP))continue;if(p.closest('.tagl,h2,.ftbig')&&p.closest('.tagl,h2,.ftbig')._done)continue;
  if(n._en===undefined){const k=norm(n.textContent);if(!IDX.has(k))continue;n._en=n.textContent;n._k=k}
  const t=tr(n._k);const v=t?n._en.replace(n._k,t):n._en;if(n.textContent!==v)n.textContent=v}
 root.querySelectorAll('[placeholder]').forEach(el=>{if(el._ph===undefined)el._ph=el.placeholder;const t=tr(norm(el._ph));el.placeholder=t||el._ph});
 busy=false}
function setLang(l){lang=l;try{localStorage.setItem('hplang',l)}catch(_){}
 document.documentElement.lang=l==='zh'?'zh-Hans':l;apply(document.body);
 const cur=LANGS.find(x=>x[0]===l);btn.querySelector('b').textContent=cur[2];
 menu.querySelectorAll('li').forEach(li=>li.setAttribute('aria-selected',li.dataset.l===l))}
// ---- UI ----
const css=document.createElement('style');css.textContent=`
.tb{position:fixed;top:16px;right:16px;z-index:41;display:flex;align-items:center;gap:0;height:var(--tbh,52px);padding:0 6px 0 16px;border-radius:16px;background:rgba(255,255,255,.62);-webkit-backdrop-filter:blur(16px) saturate(1.4);backdrop-filter:blur(16px) saturate(1.4);border:1px solid rgba(255,255,255,.55);box-shadow:0 6px 28px rgba(20,20,20,.10);font-family:"Instrument Sans",system-ui,sans-serif;color:var(--ink,#3A2C20)}
.tb .clk{display:flex;align-items:baseline;gap:8px;padding-right:14px;white-space:nowrap}
.tb .clk small{font-size:10.5px;letter-spacing:.2em;text-transform:uppercase;color:var(--mute,#6E5A47)}
.tb .clk time{font-size:15px;font-variant-numeric:tabular-nums}
.tb .clk time i{font-style:normal;animation:tbb 2s steps(1) infinite}
@keyframes tbb{50%{opacity:.25}}
.tb .sep{width:1px;height:22px;background:rgba(58,44,32,.16)}
.tb .lb{display:flex;align-items:center;gap:7px;height:40px;padding:0 10px 0 12px;margin-left:4px;border:0;border-radius:11px;background:transparent;color:inherit;font:500 13px "Instrument Sans",system-ui,sans-serif;letter-spacing:.08em;cursor:pointer;transition:background .25s}
.tb .lb:hover,.tb.open .lb{background:rgba(255,255,255,.7)}
.tb .lb svg{width:16px;height:16px;opacity:.75}.tb .lb .cv{width:10px;height:10px;transition:transform .3s}.tb.open .lb .cv{transform:rotate(180deg)}
.tb ul{position:absolute;top:calc(100% + 8px);right:0;min-width:210px;margin:0;padding:8px;list-style:none;background:rgba(255,255,255,.96);-webkit-backdrop-filter:blur(16px);backdrop-filter:blur(16px);border-radius:14px;box-shadow:0 18px 50px rgba(20,20,20,.16);opacity:0;transform:translateY(-6px);pointer-events:none;transition:opacity .25s,transform .25s}
.tb.open ul{opacity:1;transform:none;pointer-events:auto}
.tb li{display:flex;justify-content:space-between;align-items:center;gap:16px;padding:10px 12px;border-radius:9px;font-size:14.5px;cursor:pointer;color:var(--ink,#3A2C20)}
.tb li:hover{background:#F5F3EF}.tb li small{font-size:11px;letter-spacing:.14em;color:var(--mute,#6E5A47)}
.tb li[aria-selected=true]{color:var(--olive,#4F5528)}.tb li[aria-selected=true] small::before{content:"";display:inline-block;width:5px;height:5px;border-radius:50%;background:var(--olive,#4F5528);margin-right:8px;vertical-align:middle}
@media(max-width:1180px){.tb .clk small.lbl{display:none}}
@media(max-width:1000px){.tb{top:auto;bottom:22px;left:16px;right:auto;height:46px}.tb ul{top:auto;bottom:calc(100% + 8px);left:0;right:auto}}
@media(max-width:420px){.tb .clk small.gmt{display:none}}
html:is([lang=ja],[lang=ko],[lang=zh-Hans]) :is(.tagl,.ftbig,h2) em{font-style:normal}
html:is([lang=ja],[lang=ko],[lang=zh-Hans]) :is(h1,h2,h3,.tagl,.ftbig){letter-spacing:0;font-family:Marcellus,"Hiragino Mincho ProN","Yu Mincho","Noto Serif CJK JP","Songti SC","Noto Serif KR",serif}
`;document.head.appendChild(css);
const tb=document.createElement('div');tb.className='tb';
tb.innerHTML=`<div class="clk" title="Local time in Bali (WITA, GMT+8)"><small class="lbl">Bali</small><time id="tbt">--:--</time><small class="gmt">GMT+8</small></div><span class="sep"></span>
<button class="lb" type="button" aria-haspopup="listbox" aria-expanded="false" aria-label="Language"><svg viewBox="0 0 20 20" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="1.3"><circle cx="10" cy="10" r="7.5"/><path d="M2.5 10h15M10 2.5c2.2 2.3 2.2 12.7 0 15M10 2.5c-2.2 2.3-2.2 12.7 0 15"/></g></svg><b>EN</b><svg class="cv" viewBox="0 0 10 10" aria-hidden="true"><path d="M2 3.5 5 6.5 8 3.5" fill="none" stroke="currentColor" stroke-width="1.3"/></svg></button>
<ul role="listbox" aria-label="Language">${LANGS.map(l=>`<li role="option" data-l="${l[0]}" lang="${l[0]}">${l[1]}<small>${l[2]}</small></li>`).join('')}</ul>`;
document.body.appendChild(tb);
const btn=tb.querySelector('.lb'),menu=tb.querySelector('ul');
const nav=document.getElementById('nav');if(nav)tb.style.setProperty('--tbh',nav.offsetHeight+'px');
btn.onclick=e=>{e.stopPropagation();const o=tb.classList.toggle('open');btn.setAttribute('aria-expanded',o)};
menu.onclick=e=>{const li=e.target.closest('li');if(!li)return;setLang(li.dataset.l);tb.classList.remove('open');btn.setAttribute('aria-expanded',false)};
document.addEventListener('click',e=>{if(!tb.contains(e.target)){tb.classList.remove('open');btn.setAttribute('aria-expanded',false)}});
document.addEventListener('keydown',e=>{if(e.key==='Escape')tb.classList.remove('open')});
// clock (Bali = Asia/Makassar, WITA, UTC+8)
const fmt=new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Makassar',hour:'2-digit',minute:'2-digit',hour12:false});
const tick=()=>{const [h,m]=fmt.format(new Date()).split(':');document.getElementById('tbt').innerHTML=`${h}<i>:</i>${m}`};tick();setInterval(tick,10000);
// translate + keep translating content that sliders change later
setLang(lang);
new MutationObserver(ms=>{if(busy||lang==='en')return;const set=new Set();ms.forEach(m=>{const t=m.target.nodeType===3?m.target.parentElement:m.target;if(t&&!t.closest('.tb'))set.add(t)});set.forEach(t=>apply(t))}).observe(document.body,{childList:true,subtree:true,characterData:true});
})();
