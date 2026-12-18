const signs = [
  {name:'Хонь', symbol:'♈', image:'assets/zodiac/aries.png', dates:'03.21 — 04.19', element:'Гал', quality:'Кардинал', traits:['Идэвхтэй','Нээлттэй','Өөдрөг'], behavior:['Зорилгод шуурхай хөдлөнө','Шинэ санааг түргэн туршина','Шийдвэрээ өөрөө гаргахад дуртай'], summary:'Хонь шинэлэг санаа, шуурхай үйлдэл, удирдлагын эрчийг өгдөг. Түүний өөдрөг байдал бусдад хөдөлгөөний түлхэц өгч, нээлттэй сорилтыг хүлээн авдаг.'},
  {name:'Үхэр', symbol:'♉', image:'assets/zodiac/taurus.png', dates:'04.20 — 05.20', element:'Дэлхий', quality:'Тогтвор', traits:['Тууштай','Практик','Итгэлтэй'], behavior:['Аажмаар боловч төгс мөрддөг','Аюулгүй орчныг эрхэмлэнэ','Тогтвортойгоор бүтээнэ'], summary:'Үхэр практик сэтгэлгээ, урт хугацааны бүтээл, аюулгүй байдлыг эрхэмлэдэг. Тууштай үйлдэл нь хүлээгдэж буй үр дүнг бодит байдалд хүргэнэ.'},
  {name:'Ихрүүд', symbol:'♊', image:'assets/zodiac/gemini.png', dates:'05.21 — 06.20', element:'Агаар', quality:'Хувилбар', traits:['Сониуч','Уян','Харилцааны'], behavior:['Хэлээр холболт үүсгэнэ','Шинэ мэдээллийг хурдан нэгтгэнэ','Олон үйлдлийг зэрэг барьна'], summary:'Ихрүүд ойлголт, мэдээлэл, харилцааны эрчимтэй орчинг олдог. Олон өнцгийг харж, өөрийнхөө хэв маягаар хурдан тохируулна.'},
  {name:'Мэлхий', symbol:'♋', image:'assets/zodiac/cancer.png', dates:'06.21 — 07.22', element:'Ус', quality:'Кардинал', traits:['Эмзэг сэтгэлгээ','Сэтгэлээт','Хамгаалдаг'], behavior:['Гэр бүлд дотно хандана','Сэтгэл хөдлөлийн зүг оролддог','Итгэсэн хүмүүстээ үнэнч байдаг'], summary:'Мэлхий гэр бүл, дотно орчин, харилцааны аюулгүй байдлыг эрхэмлэдэг. Дотны харилцаанд мэдрэмжээ илэн далангүй илэрхийлж, хайрлаж, хамгаалдаг.'},
  {name:'Арслан', symbol:'♌', image:'assets/zodiac/leo.png', dates:'07.23 — 08.22', element:'Гал', quality:'Тогтвор', traits:['Өргөн сэтгэлтэй','Чиглүүлэгч','Бүтээлч'], behavior:['Удирдаж, урам өгдөг','Бат итгэлээр урагшилна','Бусдыг бүтээлдээ хамтааруулна'], summary:'Арслан бүтээлч чадвар, үзэмж, удирдах үйлдлийг илэрхийлдэг. Өөрийн үнэнийг мэдэж, бусдыг урамшуулж, хамтын дотно байдал үүсгэдэг.'},
  {name:'Охин', symbol:'♍', image:'assets/zodiac/virgo.png', dates:'08.23 — 09.22', element:'Дэлхий', quality:'Хувилбар', traits:['Нарийвчлалтай','Системтэй','Шүүмжтэй'], behavior:['Дэлгэрэнгүйг анзаарна','Алдааг сайжруулах санаа өгдөг','Ажилдаа дэг журам баримтална'], summary:'Охин чанар, үр ашиг, нарийвчлалын ач холбогдлыг ойлгодог. Зорилгодоо системтэй ойртож, практик бөгөөд бодитой шийдвэр гаргадаг.'},
  {name:'Жинлүүр', symbol:'♎', image:'assets/zodiac/libra.png', dates:'09.23 — 10.22', element:'Агаар', quality:'Кардинал', traits:['Тэнцвэртэй','Зохицдог','Харилцааны'], behavior:['Харилцагчийн үзлийг сонсдог','Тайван харилцан тохиролцоно','Урлаг, гоо зүйд дөхөмтэй'], summary:'Жинлүүр харилцаа, тэнцвэр, уялдаа холбоог эрхэмлэдэг. Тэрээр тодорхой дүгнэлтээс өмнө янз бүрийн талыг харж, зөв нөхөрлөл үүсгэдэг.'},
  {name:'Хилэнц', symbol:'♏', image:'assets/zodiac/scorpio.png', dates:'10.23 — 11.21', element:'Ус', quality:'Тогтвор', traits:['Гүнзгий','Тэвчээртэй','Шинэлэг'], behavior:['Нууц сэдвийг илрүүлнэ','Итгэлдээ үнэнч хандана','Сайжралын боломжийг эрэлхийлнэ'], summary:'Хилэнц гүн сэтгэлгээ, өөрчлөлт, итгэлцлийг илэрхийлдэг. Гаднах үзэмжээс илүү дотоод үнэнийг ойлгож, эсрэг нөлөөг даван туулдаг.'},
  {name:'Нум', symbol:'♐', image:'assets/zodiac/sagittarius.png', dates:'11.22 — 12.21', element:'Гал', quality:'Хувилбар', traits:['Олон үзэлт','Аян замын','Эрх чөлөөт'], behavior:['Том зорилгыг эрхэмлэнэ','Шинэ танилцлага хайна','Бусдыг нээлттэй бодлоор урамшуулна'], summary:'Нум мэдлэг, аялал, үнэний эрх чөлөөний эрчийг илэрхийлдэг. Том орон, шинэ туршлага нь түүнд өөрийгөө илүү нээлттэй мэдэх боломж өгдөг.'},
  {name:'Матар', symbol:'♑', image:'assets/zodiac/capricorn.png', dates:'12.22 — 01.19', element:'Дэлхий', quality:'Кардинал', traits:['Зорилготой','Хариуцлагатай','Тууштай'], behavior:['Урт хугацааны төлөвлөгөө гаргана','Ажлаа системтэй гүйцэтгэнэ','Тэвчээртэй амжилт хүргэнэ'], summary:'Матар байгуулалт, хариуцлага, тууштай байдлаар ирээдүйг бүтээнэ. Урт хугацааны зорилгонд төвлөрч, алхмаа аажмаар чанартай гүйцэтгэнэ.'},
  {name:'Хумх', symbol:'♒', image:'assets/zodiac/aquarius.png', dates:'01.20 — 02.18', element:'Агаар', quality:'Тогтвор', traits:['Шинэлэг','Нээлттэй','Бүлэг хандлагатай'], behavior:['Ирээдүйн санааг бүтээнэ','Бүлэгт хариуцлага хуваарилна','Өөр өөр үзлийг хүлээн авна'], summary:'Хумх шинэ сүлжээ, нийгмийн бүтээл, ирээдүйн санааг илэрхийлдэг. Тусдаа өөрийн чанар, ойлголт нь хамтын өөрчлөлтөд хүргэдэг.'},
  {name:'Загас', symbol:'♓', image:'assets/zodiac/pisces.png', dates:'02.19 — 03.20', element:'Ус', quality:'Хувилбар', traits:['Төсөөлөлтэй','Зөн совингүй','Тэвчээртэй'], behavior:['Уран, бүтээлч санааг нээнэ','Бусдад эмпатитай хандана','Тухайн нөхцөлд уян дасан зохицно'], summary:'Загас уран сэтгэлгээ, зөн совин, бусдад туслах гүн сэтгэл хөдлөлийг илэрхийлдэг. Биеийн болон сэтгэцийн хязгаар, амралт чухал бөгөөд бүтээлч орчинд хөгжинө.'}
];

const elementBase = {"Гал":74, "Дэлхий":70, "Агаар":76, "Ус":72};
const $ = id => document.getElementById(id);
let language = localStorage.getItem('odon-language') || 'mn';

const translations = {
  mn: {
    title: 'Astroluna — Ордуудын координат',
    description: 'Ордуудын зохицол, зан төлөвийн хэв маяг',
    brandCaption: 'ОДНЫ ЗУРАЙ', logoLabel: 'Astroluna одны тэмдэг', chartStamp: 'ASTROLUNA · ОДНЫ ЗУРАЙ',
    navLabel: 'Үндсэн цэс', navChart: 'Зурхай', navInsights: 'Тайлбар',
    navMatch: 'Зохицол', languageLabel: 'Хэл сонгох', themeLabel: 'Гэрэлгийн горим солих',
    heroEyebrow: 'ТӨРСӨН ӨДРИЙН БҮЛЭГЛЭЛ', heroTitle: 'Таны орд,',
    heroEmphasis: 'таны дотоод орчлон.', heroIntro: 'Нарны ордыг тодорхойлж, таны шинж чанар, зан төлөв, бусадтай зохицлыг илрүүлнэ.',
    yourName: 'Таны нэр', birthDate: 'Төрсөн огноо', generateChart: 'Зурхай гаргах',
    chartLabel: 'Ордын координатын дүрслэл', insightsEyebrow: 'ТАНЫ ОРДНЫ ТАЙЛБАР',
    insightsTitle: 'Таны дотоод хэв маяг', cardSign: 'Үндсэн орд', cardTraits: 'Шинж чанар',
    cardBehavior: 'Зан төлөвийн чиглэл', cardElements: 'Орчны холилцоо',
    elementEnergy: 'Элементийн эрч', quality: 'Хөдөлгөөний төлөв',
    matchEyebrow: 'ОРДУУДЫН ХООРОНДЫН ЗОХИЦОЛ',
    matchHeading: 'Харилцааны оддын зургийг тайлбарлая', partnerName: 'Харилцагчийн нэр',
    calculateMatch: 'Зохицол тооцох', scoreLabel: 'Зохицлын хувь',
    allSignsTitle: 'Бүх ордтой харьцах хувь', footerTagline: 'Хувийн орчны координат',
    disclaimer: 'Энэхүү тайлан нь сонирхлын зорилготой; шинжлэх ухааны оношлогоо биш.',
    excellent: 'Маш сайн зохицол', strong: 'Бат зохицол', balanced: 'Анхааралтай тэнцэл',
    matchTitles: ['Эрч хүчээ нэгтгэх харилцаа', 'Идэвх, урам хоорондын тэнцэл', 'Урт хугацааны итгэл, хамтын ажиллагаа', 'Харилцан ойлголтыг бэхжүүлэх харилцаа'],
    sameElement: (element) => `Хоёулаа ${element} элементийн эрчийг агуулдаг тул бие биеийнхээ хандлагыг ойлгоход дөхөм.`,
    differentElements: (first, second) => `${first} ба ${second} элементүүд өөр өөрийн хүчээрээ бие биеэ нөхөж, шинэ өнцөг нээдэг.`,
    matchDescription: (first, firstTrait, second, secondTrait) => `${first} ордын ${firstTrait} чанар ${second} ордын ${secondTrait} чанартай сайхан зохицно. Итгэлцлийг бэхжүүлэхийн тулд зорилго, харилцах хэмнэлээ эртнээс ярилцаарай.`,
    fallbackYou: 'Таны', fallbackPartner: 'Харилцагч', chartFallback: 'ОДОН'
  },
  en: {
    title: 'Astroluna — Your Zodiac, Mapped',
    description: 'Explore zodiac signs, personality patterns, and compatibility.',
    brandCaption: 'YOUR CELESTIAL MAP', logoLabel: 'Astroluna star emblem', chartStamp: 'ASTROLUNA · SKY MAP',
    navLabel: 'Main navigation', navChart: 'Your chart', navInsights: 'Insights',
    navMatch: 'Compatibility', languageLabel: 'Choose language', themeLabel: 'Toggle color theme',
    heroEyebrow: 'A PORTRAIT WRITTEN IN THE STARS', heroTitle: 'Your sign,',
    heroEmphasis: 'your inner universe.', heroIntro: 'Discover your sun sign, explore your personality, and see how your stars align with others.',
    yourName: 'Your name', birthDate: 'Date of birth', generateChart: 'Reveal my chart',
    chartLabel: 'Zodiac chart illustration', insightsEyebrow: 'YOUR SIGN, DECODED',
    insightsTitle: 'A map of your inner world', cardSign: 'Your sun sign', cardTraits: 'Personality',
    cardBehavior: 'How you move through life', cardElements: 'Your cosmic elements',
    elementEnergy: 'Element', quality: 'Modality',
    matchEyebrow: 'WHEN TWO WORLDS MEET',
    matchHeading: 'Explore your celestial connection', partnerName: 'Their name',
    calculateMatch: 'Explore compatibility', scoreLabel: 'Compatibility score',
    allSignsTitle: 'Your connection with every sign', footerTagline: 'A personal map of the stars',
    disclaimer: 'For entertainment and self-reflection; not a scientific assessment.',
    excellent: 'A luminous connection', strong: 'Strong potential', balanced: 'Room to find your rhythm',
    matchTitles: ['A meeting of kindred energy', 'A spark that keeps you moving', 'Trust built to last', 'A bond that grows through understanding'],
    sameElement: (element) => `You share the ${element} element, making it easier to understand each other's natural rhythm.`,
    differentElements: (first, second) => `${first} and ${second} bring different strengths, creating space for balance and fresh perspectives.`,
    matchDescription: (first, firstTrait, second, secondTrait) => `${first}'s ${firstTrait.toLowerCase()} nature can complement ${second}'s ${secondTrait.toLowerCase()} outlook. Talk openly about what matters and find a pace that feels right for both of you.`,
    fallbackYou: 'You', fallbackPartner: 'Your person', chartFallback: 'ASTROLUNA'
  }
};

const englishSigns = [
  {name:'Aries', element:'Fire', quality:'Cardinal', traits:['Energetic','Open-minded','Optimistic'], behavior:['Moves quickly toward a goal','Eagerly tests new ideas','Likes making their own decisions'], summary:'Aries brings fresh ideas, decisive action, and a natural spark of leadership. Their optimism inspires momentum, and they tend to welcome a good challenge.'},
  {name:'Taurus', element:'Earth', quality:'Fixed', traits:['Steadfast','Practical','Dependable'], behavior:['Takes a patient, considered approach','Values a secure environment','Builds things to last'], summary:'Taurus values practical thinking, lasting work, and a sense of security. Steady effort helps turn the results they hope for into something real.'},
  {name:'Gemini', element:'Air', quality:'Mutable', traits:['Curious','Adaptable','Communicative'], behavior:['Connects with others through conversation','Quickly takes in new information','Enjoys juggling different interests'], summary:'Gemini thrives on ideas, information, and lively conversation. They see multiple points of view and adapt quickly as things change.'},
  {name:'Cancer', element:'Water', quality:'Cardinal', traits:['Sensitive','Caring','Protective'], behavior:['Feels close to home and family','Pays attention to emotional undercurrents','Stays loyal to those they trust'], summary:'Cancer values family, closeness, and emotional security. With people they trust, they express their feelings openly and offer care and protection.'},
  {name:'Leo', element:'Fire', quality:'Fixed', traits:['Warm-hearted','Confident','Creative'], behavior:['Leads and encourages others','Moves forward with conviction','Brings people into creative projects'], summary:'Leo represents creativity, self-expression, and generous leadership. They know what matters to them and have a gift for inspiring others.'},
  {name:'Virgo', element:'Earth', quality:'Mutable', traits:['Observant','Methodical','Thoughtful'], behavior:['Notices the little details','Looks for practical ways to improve things','Brings order to their work'], summary:'Virgo understands the value of care, efficiency, and precision. They approach goals methodically and tend to make practical, considered choices.'},
  {name:'Libra', element:'Air', quality:'Cardinal', traits:['Balanced','Diplomatic','Sociable'], behavior:['Listens to other points of view','Looks for calm, fair agreements','Appreciates art and beauty'], summary:'Libra values connection, balance, and harmony. They consider different sides before deciding and are often skilled at bringing people together.'},
  {name:'Scorpio', element:'Water', quality:'Fixed', traits:['Perceptive','Patient','Transformative'], behavior:['Looks beneath the surface','Is deeply loyal once trust is earned','Seeks opportunities for meaningful change'], summary:'Scorpio is associated with depth, transformation, and trust. They look beyond appearances, seek the truth, and can meet difficult moments with resilience.'},
  {name:'Sagittarius', element:'Fire', quality:'Mutable', traits:['Open-minded','Adventurous','Independent'], behavior:['Sets their sights on big goals','Looks for new places and people','Encourages others to stay curious'], summary:'Sagittarius brings curiosity, exploration, and a love of learning. New experiences give them room to grow and see the world from a wider angle.'},
  {name:'Capricorn', element:'Earth', quality:'Cardinal', traits:['Ambitious','Responsible','Persistent'], behavior:['Makes plans for the long term','Works in a thoughtful, organized way','Reaches goals through patience'], summary:'Capricorn builds toward the future with commitment and responsibility. They focus on long-term goals and take steady, considered steps to reach them.'},
  {name:'Aquarius', element:'Air', quality:'Fixed', traits:['Inventive','Open-minded','Community-minded'], behavior:['Imagines what the future could be','Shares responsibility with a group','Makes room for different perspectives'], summary:'Aquarius is drawn to fresh ideas, community, and possibilities for the future. Their individuality can help a group imagine meaningful change.'},
  {name:'Pisces', element:'Water', quality:'Mutable', traits:['Imaginative','Intuitive','Compassionate'], behavior:['Finds inspiration in creative ideas','Meets others with empathy','Adapts gently to changing circumstances'], summary:'Pisces brings imagination, intuition, and compassion. Rest and healthy boundaries matter, while creative spaces can help them flourish.'}
];

const englishDates = ['Mar 21 — Apr 19','Apr 20 — May 20','May 21 — Jun 20','Jun 21 — Jul 22','Jul 23 — Aug 22','Aug 23 — Sep 22','Sep 23 — Oct 22','Oct 23 — Nov 21','Nov 22 — Dec 21','Dec 22 — Jan 19','Jan 20 — Feb 18','Feb 19 — Mar 20'];

function getSign(index) {
  return language === 'en'
    ? {...signs[index], ...englishSigns[index], dates: englishDates[index]}
    : signs[index];
}

function setLanguage(nextLanguage) {
  language = nextLanguage;
  localStorage.setItem('odon-language', language);
  const copy = translations[language];
  document.documentElement.lang = language;
  document.title = copy.title;
  document.querySelector('meta[name="description"]').content = copy.description;
  document.querySelectorAll('[data-i18n]').forEach(node => {
    node.textContent = copy[node.dataset.i18n];
  });
  document.querySelectorAll('[data-i18n-aria]').forEach(node => {
    node.setAttribute('aria-label', copy[node.dataset.i18nAria]);
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach(node => {
    node.placeholder = copy[node.dataset.i18nPlaceholder];
  });
  document.querySelectorAll('[data-language]').forEach(button => {
    button.setAttribute('aria-pressed', String(button.dataset.language === language));
  });
  renderPerson();
}

function zodiac(dateString) {
  if (!dateString) return 0;
  const d = new Date(dateString + 'T12:00:00');
  const month = d.getMonth() + 1, day = d.getDate();
  if ((month === 3 && day >= 21) || (month === 4 && day <= 19)) return 0;
  if ((month === 4 && day >= 20) || (month === 5 && day <= 20)) return 1;
  if ((month === 5 && day >= 21) || (month === 6 && day <= 20)) return 2;
  if ((month === 6 && day >= 21) || (month === 7 && day <= 22)) return 3;
  if ((month === 7 && day >= 23) || (month === 8 && day <= 22)) return 4;
  if ((month === 8 && day >= 23) || (month === 9 && day <= 22)) return 5;
  if ((month === 9 && day >= 23) || (month === 10 && day <= 22)) return 6;
  if ((month === 10 && day >= 23) || (month === 11 && day <= 21)) return 7;
  if ((month === 11 && day >= 22) || (month === 12 && day <= 21)) return 8;
  if ((month === 12 && day >= 22) || (month === 1 && day <= 19)) return 9;
  if ((month === 1 && day >= 20) || (month === 2 && day <= 18)) return 10;
  return 11;
}

function score(a, b) {
  const diff = (b - a + 12) % 12;
  let value;
  if (a === b) value = 92;
  else if (diff === 6) value = 86;
  else if (diff === 4 || diff === 8) value = 88;
  else if (diff === 3 || diff === 9) value = 82;
  else if (diff === 5 || diff === 7) value = 79;
  else if (diff === 2 || diff === 10) value = 74;
  else value = 71;

  const sa = signs[a], sb = signs[b];
  if (sa.element === sb.element) value += 3;
  else if ((sa.element === 'Гал' && sb.element === 'Агаар') || (sa.element === 'Агаар' && sb.element === 'Гал')) value += 2;
  else if ((sa.element === 'Дэлхий' && sb.element === 'Ус') || (sa.element === 'Ус' && sb.element === 'Дэлхий')) value += 2;
  return Math.min(94, value);
}

function renderPerson() {
  const index = zodiac($('date1').value);
  const sign = getSign(index);
  $('chartName').textContent = ($('name1').value || translations[language].chartFallback).toUpperCase();
  $('chartSign').textContent = `${sign.name.toUpperCase()} · ${$('date1').value.slice(0,4)}`;
  $('chartSignArt').src = sign.image;
  $('mainSymbol').src = sign.image;
  $('mainName').textContent = sign.name;
  $('mainDates').textContent = sign.dates;
  $('mainSummary').textContent = sign.summary;
  $('elementName').textContent = sign.element;
  $('qualityName').textContent = sign.quality;
  $('elementMeter').style.width = elementBase[signs[index].element] + '%';
  $('traitList').innerHTML = sign.traits.map(t => `<li>—${t}</li>`).join('');
  $('behaviorList').innerHTML = sign.behavior.map((t,i) => `<div><b>0${i+1}</b><p>${t}</p></div>`).join('');
  const labels = $('houseLabels');
  labels.innerHTML = signs.map((s,i) => `<span style="--i:${i}"><img src="${s.image}" alt=""><small>${i+1}</small></span>`).join('');
  renderCompatibility();
}

function renderCompatibility() {
  const a = zodiac($('date1').value);
  const b = zodiac($('date2').value);
  const sa = getSign(a), sb = getSign(b);
  const copy = translations[language];
  const value = score(a,b);
  $('scoreValue').textContent = value + '%';
  $('scoreRing').style.strokeDashoffset = 327 - (327 * value / 100);
  $('scoreLabel').textContent = value >= 85 ? copy.excellent : value >= 75 ? copy.strong : copy.balanced;
  const name1 = ($('name1').value || copy.fallbackYou).trim();
  const name2 = ($('name2').value || copy.fallbackPartner).trim();
  const pair = $('matchPair');
  pair.replaceChildren();
  for (const [name, sign] of [[name1, sa], [name2, sb]]) {
    if (pair.childNodes.length) {
      const separator = document.createElement('span');
      separator.className = 'match-separator';
      separator.textContent = '×';
      pair.append(separator);
    }
    const person = document.createElement('span');
    person.className = 'match-person';
    const image = document.createElement('img');
    image.src = sign.image;
    image.alt = '';
    image.setAttribute('aria-hidden', 'true');
    const label = document.createElement('span');
    label.textContent = `${name} · ${sign.name}`;
    person.append(image, label);
    pair.append(person);
  }
  $('matchTitle').textContent = copy.matchTitles[value >= 85 ? 0 : value >= 78 ? 1 : value >= 72 ? 2 : 3];
  const elementText = sa.element === sb.element
    ? copy.sameElement(sa.element)
    : copy.differentElements(sa.element, sb.element);
  const description = copy.matchDescription(sa.name, sa.traits[0], sb.name, sb.traits[1]);
  $('matchText').textContent = `${elementText} ${description}`;
  $('baseSignLabel').textContent = `${sa.symbol} ${sa.name}`;
  $('houseGrid').innerHTML = signs.map((sign,i) => {
    const s = score(a,i);
    const localized = getSign(i);
    return `<button class="house-card ${i === b ? 'active' : ''}" type="button" data-sign="${i}" aria-pressed="${i === b}"><img src="${sign.image}" alt="" aria-hidden="true"><b>${localized.name}</b><strong>${s}%</strong><small>${localized.element} · ${localized.quality}</small></button>`;
  }).join('');
  document.querySelectorAll('.house-card').forEach(card => card.addEventListener('click', () => {
    const i = Number(card.dataset.sign);
    $('date2').value = ['2011-03-25','2011-04-25','2011-06-01','2011-06-30','2011-08-01','2011-09-01','2011-10-01','2011-11-01','2011-12-01','2011-12-30','2011-01-25','2011-03-01'][i];
    renderCompatibility();
  }));
}

$('birthForm').addEventListener('submit', e => {e.preventDefault(); renderPerson(); document.querySelector('#insights').scrollIntoView({behavior:'smooth'});});
$('partnerForm').addEventListener('submit', e => {e.preventDefault(); renderCompatibility(); document.querySelector('.match-panel').scrollIntoView({behavior:'smooth', block:'center'});});
$('themeToggle').addEventListener('click', () => document.body.classList.toggle('dark'));
document.querySelectorAll('[data-language]').forEach(button => {
  button.addEventListener('click', () => setLanguage(button.dataset.language));
});
setLanguage(language);
