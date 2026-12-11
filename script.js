const signs = [
  {name:'Хонь', symbol:'♈', dates:'03.21 — 04.19', element:'Гал', quality:'Кардинал', traits:['Идэвхтэй','Нээлттэй','Өөдрөг'], behavior:['Зорилгод шуурхай хөдлөнө','Шинэ санааг түргэн туршина','Шийдвэрээ өөрөө гаргахад дуртай'], summary:'Хонь шинэлэг санаа, шуурхай үйлдэл, удирдлагын эрчийг өгдөг. Түүний өөдрөг байдал бусдад хөдөлгөөний түлхэц өгч, нээлттэй сорилтыг хүлээн авдаг.'},
  {name:'Үхэр', symbol:'♉', dates:'04.20 — 05.20', element:'Дэлхий', quality:'Тогтвор', traits:['Тууштай','Практик','Итгэлтэй'], behavior:['Аажмаар боловч төгс мөрддөг','Аюулгүй орчныг эрхэмлэнэ','Тогтвортойгоор бүтээнэ'], summary:'Үхэр практик сэтгэлгээ, урт хугацааны бүтээл, аюулгүй байдлыг эрхэмлэдэг. Тууштай үйлдэл нь хүлээгдэж буй үр дүнг бодит байдалд хүргэнэ.'},
  {name:'Ихрүүд', symbol:'♊', dates:'05.21 — 06.20', element:'Агаар', quality:'Хувилбар', traits:['Сониуч','Уян','Харилцааны'], behavior:['Хэлээр холболт үүсгэнэ','Шинэ мэдээллийг хурдан нэгтгэнэ','Олон үйлдлийг зэрэг барьна'], summary:'Ихрүүд ойлголт, мэдээлэл, харилцааны эрчимтэй орчинг олдог. Олон өнцгийг харж, өөрийнхөөрөө хурдан тохируулна.'},
  {name:'Мэлхий', symbol:'♋', dates:'06.21 — 07.22', element:'Ус', quality:'Кардинал', traits:['Эмзэг сэтгэлгээ','Сэтгэлээт','Хамгаалдаг'], behavior:['Гэр бүлд дотно хандана','Сэтгэл хөдлөлийн зүг оролддог','Итгэсэн хүмүүстээ үнэнч байдаг'], summary:'Хавч гэр бүл, дотно орчин, харилцааны аюулгүй байдлыг эрхэмлэдэг. Дотны харилцаанд мэдрэмжээ илэн далангүй илэрхийлж, хайрлаж, хамгаалдаг.'},
  {name:'Арслан', symbol:'♌', dates:'07.23 — 08.22', element:'Гал', quality:'Тогтвор', traits:['Өргөн сэтгэлтэй','Чиглүүлэгч','Бүтээлч'], behavior:['Удирдаж, урам өгдөг','Бат итгэлээр урагшилна','Бусдыг бүтээлдээ хамтааруулна'], summary:'Арслан бүтээлч чадвар, үзэмж, удирдах үйлдлийг илэрхийлдэг. Өөрийн үнэнийг мэдэж, бусдыг урамшуулж, хамтын дотно байдал үүсгэдэг.'},
  {name:'Охин', symbol:'♍', dates:'08.23 — 09.22', element:'Дэлхий', quality:'Хувилбар', traits:['Нарийвчлалтай','Системтэй','Шүүмжтэй'], behavior:['Дэлгэрэнгүйг анзаарна','Алдааг сайжруулах санаа өгдөг','Ажилдаа дэг журам баримтална'], summary:'Охин чанар, үр ашиг, нарийвчлалын ач холбогдлыг ойлгодог. Зорилгодоо системтэй ойртож, практик бөгөөд бодитой шийдвэр гаргадаг.'},
  {name:'Жинлүүр', symbol:'♎', dates:'09.23 — 10.22', element:'Агаар', quality:'Кардинал', traits:['Тэнцвэртэй','Зохицдог','Харилцааны'], behavior:['Харилцагчийн үзлийг сонсдог','Тайван харилцан тохиролцоно','Урлаг, гоо зүйд дөхөмтэй'], summary:'Жинлүүр харилцаа, тэнцвэр, уялдаа холбоог эрхэмлэдэг. Тэрээр тодорхой дүгнэлтээс өмнө янз бүрийн талыг харж, зөв нөхөрлөл үүсгэдэг.'},
  {name:'Хилэнц', symbol:'♏', dates:'10.23 — 11.21', element:'Ус', quality:'Тогтвор', traits:['Гүнзгий','Тэвчээртэй','Шинэлэг'], behavior:['Нууц сэдвийг илрүүлнэ','Итгэлдээ үнэнч хандана','Сайжралын боломжийг эрэлхийлнэ'], summary:'Хилэнц гүн сэтгэлгээ, өөрчлөлт, итгэлцлийг илэрхийлдэг. Гадна харгалзах аргаас илүү, дотоод үнэнийг ойлгох, эсрэг нөлөөг даван туулдаг.'},
  {name:'Нум', symbol:'♐', dates:'11.22 — 12.21', element:'Гал', quality:'Хувилбар', traits:['Олон үзэлт','Аян замын','Эрх чөлөөт'], behavior:['Том зорилгыг эрхэмлэнэ','Шинэ танилцлага хайна','Бусдыг нээлттэй бодлоор урамшуулна'], summary:'Нум мэдлэг, аялал, үнэний эрх чөлөөний эрчийг илэрхийлдэг. Том орон, шинэ туршлага нь түүнд өөрийгөө илүү нээлттэй мэдэх боломж өгдөг.'},
  {name:'Матар', symbol:'♑', dates:'12.22 — 01.19', element:'Дэлхий', quality:'Кардинал', traits:['Зорилготой','Хариуцлагатай','Тууштай'], behavior:['Урт хугацааны төлөвлөгөө гаргана','Ажлаа системтэй гүйцэтгэнэ','Тэвчээртэй амжилт хүргэнэ'], summary:'Матар байгуулалт, хариуцлага, тууштай байдлаар ирээдүйг бүтээнэ. Урт хугацааны зорилгонд төвлөрч, алхмаа аажмаар чанартай гүйцэтгэнэ.'},
  {name:'Хумх', symbol:'♒', dates:'01.20 — 02.18', element:'Агаар', quality:'Тогтвор', traits:['Шинэлэг','Нээлттэй','Бүлэг хандлагатай'], behavior:['Ирээдүйн санааг бүтээнэ','Бүлэгт хариуцлага хуваарилна','Өөр өөр үзлийг хүлээн авна'], summary:'Хумх шинэ сүлжээ, нийгмийн бүтээл, ирээдүйн санааг илэрхийлдэг. Тусдаа өөрийн чанар, ойлголт нь хамтын өөрчлөлтөд хүргэдэг.'},
  {name:'Загас', symbol:'♓', dates:'02.19 — 03.20', element:'Ус', quality:'Хувилбар', traits:['Төсөөлөлтэй','Зөн совингүй','Тэвчээртэй'], behavior:['Уран, бүтээлч санааг нээнэ','Бусдад эмпатитай хандана','Тухайн нөхцөлд уян дасан зохицно'], summary:'Загас уран сэтгэлгээ, зөн совин, бусдад туслах гүн сэтгэл хөдлөлийг илэрхийлдэг. Хязгаар, амралт чухал бөгөөд бүтээлч орчинд хөгжинө.'}
];

const elementBase = {"Гал":74, "Дэлхий":70, "Агаар":76, "Ус":72};
const $ = id => document.getElementById(id);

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
  if (a === b) return 92;
  if (diff === 6) return 68;
  if (diff === 4 || diff === 8) return 88;
  if (diff === 3 || diff === 9) return 82;
  if (diff === 5 || diff === 7) return 79;
  if (diff === 2 || diff === 10) return 74;
  if (diff === 1 || diff === 11) return 71;
  return 76;
}

function renderPerson() {
  const index = zodiac($('date1').value);
  const sign = signs[index];
  $('chartName').textContent = ($('name1').value || 'ОДОН').toUpperCase();
  $('chartSign').textContent = `${sign.symbol} ${sign.name.toUpperCase()} · ${$('date1').value.slice(0,4)}`;
  $('mainSymbol').textContent = sign.symbol;
  $('mainName').textContent = sign.name;
  $('mainDates').textContent = sign.dates;
  $('mainSummary').textContent = sign.summary;
  $('elementName').textContent = sign.element;
  $('qualityName').textContent = sign.quality;
  $('elementMeter').style.width = elementBase[sign.element] + '%';
  $('traitList').innerHTML = sign.traits.map(t => `<li>—${t}</li>`).join('');
  $('behaviorList').innerHTML = sign.behavior.map((t,i) => `<div><b>0${i+1}</b><p>${t}</p></div>`).join('');
  const labels = $('houseLabels');
  labels.innerHTML = signs.map((s,i) => `<span style="--i:${i}"><b>${s.symbol}</b><small>${i+1}</small></span>`).join('');
  renderCompatibility();
}

function renderCompatibility() {
  const a = zodiac($('date1').value);
  const b = zodiac($('date2').value);
  const sa = signs[a], sb = signs[b];
  const value = score(a,b);
  $('scoreValue').textContent = value + '%';
  $('scoreRing').style.strokeDashoffset = 327 - (327 * value / 100);
  $('scoreLabel').textContent = value >= 85 ? 'Маш сайн зохицол' : value >= 75 ? 'Бат зохицол' : 'Анхааралтай тэнцэл';
  const name1 = ($('name1').value || 'Таны').trim();
  const name2 = ($('name2').value || 'Харилцагч').trim();
  $('matchPair').textContent = `${name1} · ${sa.symbol} ${sa.name}  ×  ${name2} · ${sb.symbol} ${sb.name}`;
  const titles = ['Эрч хүчээ нэгтгэх харилцаа','Идэвх, урам хоорондын тэнцэл','Урт хугацааны итгэл, хамтын ажиллагаа','Харилцан ойлголтыг нураах харилцаа'];
  $('matchTitle').textContent = titles[value >= 85 ? 0 : value >= 78 ? 1 : value >= 72 ? 2 : 3];
  const elementText = sa.element === sb.element
    ? `Хоёулаа ${sa.element} элементийн эрчийг агуулдаг тул хандлагаа ойлгох нь хялбар.`
    : `${sa.element} ба ${sb.element} элементүүд өөрсдийн хүчээ нөхөж, харилцан шинэ өнцгөөр ажиллана.`;
  $('matchText').textContent = `${elementText} ${sa.name} ордын ${sa.traits[0].toLowerCase()} зан ${sb.name} ордын ${sb.traits[1].toLowerCase()} зангаараа өөр хоорондоо нөхөрлөл үүсгэж чадна. Итгэлцэл тогтоохын тулд зорилго, харилцах хэмнэлийг аль эрт тодорхойл.`;
  $('baseSignLabel').textContent = `${sa.symbol} ${sa.name}`;
  $('houseGrid').innerHTML = signs.map((sign,i) => {
    const s = score(a,i);
    return `<button class="house-card ${i === b ? 'active' : ''}" type="button" data-sign="${i}"><span>${sign.symbol}</span><b>${sign.name}</b><strong>${s}%</strong><small>${sign.element} · ${sign.quality}</small></button>`;
  }).join('');
  document.queryAll = undefined;
  document.querySelectorAll('.house-card').forEach(card => card.addEventListener('click', () => {
    const i = Number(card.dataset.sign);
    $('date2').value = ['2011-03-25','2011-04-25','2011-06-01','2011-06-30','2011-08-01','2011-09-01','2011-10-01','2011-11-01','2011-12-01','2011-12-30','2011-01-25','2011-03-01'][i];
    renderCompatibility();
  }));
}

$('birthForm').addEventListener('submit', e => {e.preventDefault(); renderPerson(); document.querySelector('#insights').scrollIntoView({behavior:'smooth'});});
$('partnerForm').addEventListener('submit', e => {e.preventDefault(); renderCompatibility(); document.querySelector('.match-panel').scrollIntoView({behavior:'smooth', block:'center'});});
$('themeToggle').addEventListener('click', () => document.body.classList.toggle('dark'));
renderPerson();
