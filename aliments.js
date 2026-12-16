/* ARIB DIETS : composition des aliments.
   Données : table Ciqual 2025 de l'Anses (3 484 aliments), fichiers aliments/index.json et aliments/gXX.json.
   Indicateurs calculés uniquement à partir de formules publiées (PRAL, densité énergétique, rapport oméga-6/oméga-3)
   et valeurs nutritionnelles de référence du règlement (UE) n° 1169/2011, annexe XIII. */
window.ALIMENTS = (() => {
const VER = '20261216g';
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

/* Constituants, dans l'ordre des fichiers de données : [fr, en, ar, unité, VNR] */
const C = [
  ['Énergie', 'Energy', 'الطاقة', 'kJ', 8400],
  ['Énergie', 'Energy', 'الطاقة', 'kcal', 2000],
  ['Eau', 'Water', 'الماء', 'g'],
  ['Protéines', 'Protein', 'البروتينات', 'g', 50],
  ['Glucides', 'Carbohydrate', 'الكربوهيدرات (السكريات الكلية)', 'g', 260],
  ['Lipides', 'Fat', 'الدهون', 'g', 70],
  ['Sucres', 'Sugars', 'السكريات البسيطة', 'g', 90],
  ['Fructose', 'Fructose', 'الفركتوز', 'g'],
  ['Galactose', 'Galactose', 'الغالاكتوز', 'g'],
  ['Glucose', 'Glucose', 'الغلوكوز', 'g'],
  ['Lactose', 'Lactose', 'اللاكتوز', 'g'],
  ['Maltose', 'Maltose', 'المالتوز', 'g'],
  ['Saccharose', 'Sucrose', 'السكروز', 'g'],
  ['Amidon', 'Starch', 'النشا', 'g'],
  ['Fibres alimentaires', 'Dietary fibre', 'الألياف الغذائية', 'g'],
  ['Polyols', 'Polyols', 'البوليولات', 'g'],
  ['Cendres (minéraux totaux)', 'Ash', 'الرماد (المعادن الكلية)', 'g'],
  ['Alcool', 'Alcohol', 'الكحول', 'g'],
  ['Acides organiques', 'Organic acids', 'الأحماض العضوية', 'g'],
  ['Acides gras saturés', 'Saturated fatty acids', 'الأحماض الدهنية المشبعة', 'g', 20],
  ['Acides gras monoinsaturés', 'Monounsaturated fatty acids', 'الأحماض الدهنية الأحادية غير المشبعة', 'g'],
  ['Acides gras polyinsaturés', 'Polyunsaturated fatty acids', 'الأحماض الدهنية المتعددة غير المشبعة', 'g'],
  ['AG 4:0 butyrique', 'FA 4:0 butyric', 'حمض الزبدة 4:0', 'g'],
  ['AG 6:0 caproïque', 'FA 6:0 caproic', 'حمض الكابرويك 6:0', 'g'],
  ['AG 8:0 caprylique', 'FA 8:0 caprylic', 'حمض الكابريليك 8:0', 'g'],
  ['AG 10:0 caprique', 'FA 10:0 capric', 'حمض الكابريك 10:0', 'g'],
  ['AG 12:0 laurique', 'FA 12:0 lauric', 'حمض اللوريك 12:0', 'g'],
  ['AG 14:0 myristique', 'FA 14:0 myristic', 'حمض الميريستيك 14:0', 'g'],
  ['AG 16:0 palmitique', 'FA 16:0 palmitic', 'حمض البالمتيك 16:0', 'g'],
  ['AG 18:0 stéarique', 'FA 18:0 stearic', 'حمض الستياريك 18:0', 'g'],
  ['AG 18:1 oléique (oméga-9)', 'FA 18:1 oleic (omega-9)', 'حمض الأوليك 18:1 (أوميغا 9)', 'g'],
  ['AG 18:2 linoléique (oméga-6)', 'FA 18:2 linoleic (omega-6)', 'حمض اللينوليك 18:2 (أوميغا 6)', 'g'],
  ['AG 18:3 alpha-linolénique (oméga-3)', 'FA 18:3 alpha-linolenic (omega-3)', 'حمض ألفا لينولينيك 18:3 (أوميغا 3)', 'g'],
  ['AG 20:4 arachidonique (oméga-6)', 'FA 20:4 arachidonic (omega-6)', 'حمض الأراكيدونيك 20:4 (أوميغا 6)', 'g'],
  ['AG 20:5 EPA (oméga-3)', 'FA 20:5 EPA (omega-3)', 'EPA 20:5 (أوميغا 3)', 'g'],
  ['AG 22:6 DHA (oméga-3)', 'FA 22:6 DHA (omega-3)', 'DHA 22:6 (أوميغا 3)', 'g'],
  ['Cholestérol', 'Cholesterol', 'الكوليسترول', 'mg'],
  ['Sel', 'Salt', 'الملح', 'g', 6],
  ['Calcium', 'Calcium', 'الكالسيوم', 'mg', 800],
  ['Chlorure', 'Chloride', 'الكلوريد', 'mg', 800],
  ['Cuivre', 'Copper', 'النحاس', 'mg', 1],
  ['Fer', 'Iron', 'الحديد', 'mg', 14],
  ['Iode', 'Iodine', 'اليود', 'µg', 150],
  ['Magnésium', 'Magnesium', 'المغنيسيوم', 'mg', 375],
  ['Manganèse', 'Manganese', 'المنغنيز', 'mg', 2],
  ['Phosphore', 'Phosphorus', 'الفوسفور', 'mg', 700],
  ['Potassium', 'Potassium', 'البوتاسيوم', 'mg', 2000],
  ['Sélénium', 'Selenium', 'السيلينيوم', 'µg', 55],
  ['Sodium', 'Sodium', 'الصوديوم', 'mg'],
  ['Zinc', 'Zinc', 'الزنك', 'mg', 10],
  ['Vitamine A (équivalents rétinol)', 'Vitamin A (retinol equivalents)', 'فيتامين أ (مكافئات الريتينول)', 'µg', 800],
  ['Rétinol', 'Retinol', 'الريتينول', 'µg'],
  ['Bêta-carotène', 'Beta-carotene', 'بيتا كاروتين', 'µg'],
  ['Vitamine D', 'Vitamin D', 'فيتامين د', 'µg', 5],
  ['Vitamine E (alpha-tocophérol)', 'Vitamin E (alpha-tocopherol)', 'فيتامين هـ (ألفا توكوفيرول)', 'mg', 12],
  ['Vitamine E', 'Vitamin E', 'فيتامين هـ', 'mg'],
  ['Vitamine K1', 'Vitamin K1', 'فيتامين ك1', 'µg'],
  ['Vitamine K2', 'Vitamin K2', 'فيتامين ك2', 'µg'],
  ['Vitamine C', 'Vitamin C', 'فيتامين ج', 'mg', 80],
  ['Vitamine B1 (thiamine)', 'Vitamin B1 (thiamin)', 'فيتامين ب1 (الثيامين)', 'mg', 1.1],
  ['Vitamine B2 (riboflavine)', 'Vitamin B2 (riboflavin)', 'فيتامين ب2 (الريبوفلافين)', 'mg', 1.4],
  ['Vitamine B3 (niacine)', 'Vitamin B3 (niacin)', 'فيتامين ب3 (النياسين)', 'mg', 16],
  ['Vitamine B5 (acide pantothénique)', 'Vitamin B5 (pantothenic acid)', 'فيتامين ب5 (حمض البانتوثينيك)', 'mg', 6],
  ['Vitamine B6', 'Vitamin B6', 'فيتامين ب6', 'mg', 1.4],
  ['Folates, équivalents folates alimentaires (DFE)', 'Folate, dietary folate equivalents (DFE)', 'الفولات، مكافئات الفولات الغذائية', 'µg', 200],
  ['Vitamine B9 (folates totaux)', 'Vitamin B9 (total folate)', 'فيتامين ب9 (الفولات الكلية)', 'µg', 200],
  ['Folates naturels', 'Intrinsic folate', 'الفولات الطبيعية', 'µg'],
  ['Acide folique (enrichissement)', 'Folic acid (fortification)', 'حمض الفوليك (تدعيم)', 'µg'],
  ['Vitamine B12', 'Vitamin B12', 'فيتامين ب12', 'µg', 2.5]
];
const SECTIONS = [
  ['main', [1, 0, 2, 3, 4, 5, 14, 17, 18, 15, 16]],
  ['carbs', [6, 7, 8, 9, 10, 11, 12, 13]],
  ['fats', [19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36]],
  ['minerals', [37, 48, 46, 38, 43, 45, 41, 49, 40, 44, 47, 42, 39]],
  ['vitamins', [50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 60, 61, 62, 63, 65, 66, 67, 64, 68]]
];

const S = {
  fr: {
    title: 'Composition des aliments', intro: 'La composition nutritionnelle de 3 484 aliments : énergie, macronutriments, sucres, acides gras, minéraux et vitamines, avec des indicateurs calculés et un recalcul selon votre portion.',
    search: 'Rechercher un aliment (ex. : lentille, sardine, couscous)', groups: 'Parcourir par groupe d’aliments', results: 'Résultats', none: 'Aucun aliment trouvé.', more: 'Affinez la recherche pour voir plus de résultats.',
    foods: 'aliments', all: 'Tout', back: 'Composition des aliments', loading: 'Chargement des données…', error: 'Impossible de charger les données. Vérifiez votre connexion puis rechargez la page.',
    per100: 'Pour 100 g', perPortion: 'Pour la portion', portion: 'Portion (g)', nrv: '% VNR', nrvLong: '% des valeurs nutritionnelles de référence d’un adulte (règlement UE 1169/2011), pour la portion choisie.',
    kcal100: 'kcal / 100 g', energySplit: 'Répartition de l’énergie', other: 'Autres', fromP: 'Protéines', fromC: 'Glucides', fromF: 'Lipides', fromFib: 'Fibres', fromAlc: 'Alcool',
    strong: 'Points forts pour cette portion', strongNone: 'Aucun constituant n’atteint 15 % des valeurs de référence pour cette portion.', strongNote: '≥ 15 % des VNR', items: 'constituants', jump: 'Aller à',
    sec: { main: 'Composition générale', carbs: 'Détail des glucides', fats: 'Lipides et acides gras', minerals: 'Minéraux et oligo-éléments', vitamins: 'Vitamines' },
    ind: 'Indicateurs calculés', ed: 'Densité énergétique', edUnit: 'kcal/g', edTxt: 'Énergie apportée par gramme d’aliment. Plus elle est basse, plus on peut manger un volume important pour peu de calories (légumes, fruits, soupes).',
    pral: 'Charge acide rénale potentielle (PRAL)', pralUnit: 'mEq/100 g', pralTxt: 'Positive : l’aliment tend à acidifier l’organisme (viandes, fromages, céréales). Négative : il tend à l’alcaliniser (fruits, légumes). Formule de Remer et Manz.',
    pralF: 'PRAL = 0,49 × protéines (g) + 0,037 × phosphore (mg) − 0,021 × potassium (mg) − 0,026 × magnésium (mg) − 0,013 × calcium (mg)',
    ratio: 'Rapport oméga-6 / oméga-3', ratioTxt: 'Acides linoléique + arachidonique divisés par acides alpha-linolénique + EPA + DHA. Un rapport bas traduit une part plus importante d’oméga-3.',
    na: 'non calculable (donnée manquante)', missing: '—', tr: 'traces',
    legend: '« — » : valeur non disponible dans la table. « < x » : valeur inférieure à la limite mesurable. Les valeurs sont des moyennes : la composition réelle varie selon la variété, la saison, la recette et la marque.',
    src: 'Source des données', refs: 'Références', orig: 'publication d’origine de la formule', other_names: 'Autres langues',
    arFallback: '', disclaimer: 'Information générale à visée éducative. Pour un régime adapté à une maladie (rein, diabète, allergie…), demandez l’avis d’un professionnel de santé.', rdv: 'Prendre rendez-vous'
  },
  ar: {
    title: 'تركيبة الأغذية', intro: 'التركيبة الغذائية لـ 3484 غذاءً: الطاقة والمغذيات الكبرى والسكريات والأحماض الدهنية والمعادن والفيتامينات، مع مؤشرات محسوبة وإعادة الحساب حسب حصتك.',
    search: 'ابحث عن غذاء (مثال: عدس، سردين، كسكس)', groups: 'تصفح حسب مجموعات الأغذية', results: 'النتائج', none: 'لم يتم العثور على أي غذاء.', more: 'دقق البحث لرؤية المزيد من النتائج.',
    foods: 'غذاء', all: 'الكل', back: 'تركيبة الأغذية', loading: 'جارٍ تحميل البيانات…', error: 'تعذر تحميل البيانات. تحقق من الاتصال ثم أعد تحميل الصفحة.',
    per100: 'لكل 100 غ', perPortion: 'للحصة', portion: 'الحصة (غ)', nrv: '% ق.م', nrvLong: 'النسبة المئوية من القيم المرجعية الغذائية للبالغ (اللائحة الأوروبية 1169/2011) للحصة المختارة.',
    kcal100: 'سعرة / 100 غ', energySplit: 'توزيع الطاقة', other: 'أخرى', fromP: 'البروتينات', fromC: 'الكربوهيدرات', fromF: 'الدهون', fromFib: 'الألياف', fromAlc: 'الكحول',
    strong: 'نقاط القوة لهذه الحصة', strongNone: 'لا يبلغ أي مكوّن 15% من القيم المرجعية لهذه الحصة.', strongNote: '≥ 15% من ق.م', items: 'مكوّنات', jump: 'انتقل إلى',
    sec: { main: 'التركيبة العامة', carbs: 'تفاصيل الكربوهيدرات', fats: 'الدهون والأحماض الدهنية', minerals: 'المعادن والعناصر النادرة', vitamins: 'الفيتامينات' },
    ind: 'مؤشرات محسوبة', ed: 'الكثافة الطاقية', edUnit: 'سعرة/غ', edTxt: 'الطاقة التي يوفرها كل غرام من الغذاء. كلما كانت أقل، أمكن تناول كمية أكبر بسعرات قليلة (الخضر، الفواكه، الحساء).',
    pral: 'الحمل الحمضي الكلوي المحتمل (PRAL)', pralUnit: 'ملي مكافئ/100 غ', pralTxt: 'قيمة موجبة: يميل الغذاء إلى تحميض الجسم (اللحوم، الأجبان، الحبوب). قيمة سالبة: يميل إلى قلونته (الفواكه، الخضر). معادلة ريمر ومانز.',
    pralF: 'PRAL = 0.49 × البروتين (غ) + 0.037 × الفوسفور (ملغ) − 0.021 × البوتاسيوم (ملغ) − 0.026 × المغنيسيوم (ملغ) − 0.013 × الكالسيوم (ملغ)',
    ratio: 'نسبة أوميغا 6 إلى أوميغا 3', ratioTxt: 'حمض اللينوليك + الأراكيدونيك مقسومان على ألفا لينولينيك + EPA + DHA. النسبة المنخفضة تعني حصة أكبر من أوميغا 3.',
    na: 'غير قابل للحساب (بيانات ناقصة)', missing: '—', tr: 'آثار',
    legend: '«—»: قيمة غير متوفرة في الجدول. «< x»: قيمة أقل من حد القياس. القيم متوسطات، والتركيبة الفعلية تختلف حسب الصنف والموسم والوصفة والعلامة التجارية.',
    src: 'مصدر البيانات', refs: 'المراجع', orig: 'المنشور الأصلي للمعادلة', other_names: 'لغات أخرى',
    arFallback: 'الاسم العربي قيد الترجمة', disclaimer: 'معلومات عامة لأغراض تثقيفية. لنظام غذائي ملائم لمرض معين (الكلى، السكري، الحساسية…)، استشر أخصائياً صحياً.', rdv: 'حجز موعد'
  },
  en: {
    title: 'Food composition', intro: 'Nutritional composition of 3,484 foods: energy, macronutrients, sugars, fatty acids, minerals and vitamins, with calculated indicators and values recalculated for your portion.',
    search: 'Search a food (e.g. lentil, sardine, couscous)', groups: 'Browse by food group', results: 'Results', none: 'No food found.', more: 'Refine your search to see more results.',
    foods: 'foods', all: 'All', back: 'Food composition', loading: 'Loading data…', error: 'Could not load the data. Check your connection and reload the page.',
    per100: 'Per 100 g', perPortion: 'Per portion', portion: 'Portion (g)', nrv: '% NRV', nrvLong: '% of adult nutrient reference values (EU Regulation 1169/2011), for the chosen portion.',
    kcal100: 'kcal / 100 g', energySplit: 'Energy breakdown', other: 'Other', fromP: 'Protein', fromC: 'Carbohydrate', fromF: 'Fat', fromFib: 'Fibre', fromAlc: 'Alcohol',
    strong: 'Highlights for this portion', strongNone: 'No component reaches 15% of reference values for this portion.', strongNote: '≥ 15% NRV', items: 'components', jump: 'Go to',
    sec: { main: 'General composition', carbs: 'Carbohydrate details', fats: 'Fat and fatty acids', minerals: 'Minerals and trace elements', vitamins: 'Vitamins' },
    ind: 'Calculated indicators', ed: 'Energy density', edUnit: 'kcal/g', edTxt: 'Energy provided per gram of food. The lower it is, the larger the volume you can eat for few calories (vegetables, fruit, soups).',
    pral: 'Potential renal acid load (PRAL)', pralUnit: 'mEq/100 g', pralTxt: 'Positive: the food tends to acidify the body (meat, cheese, grains). Negative: it tends to alkalise it (fruit, vegetables). Remer and Manz formula.',
    pralF: 'PRAL = 0.49 × protein (g) + 0.037 × phosphorus (mg) − 0.021 × potassium (mg) − 0.026 × magnesium (mg) − 0.013 × calcium (mg)',
    ratio: 'Omega-6 / omega-3 ratio', ratioTxt: 'Linoleic + arachidonic acids divided by alpha-linolenic acid + EPA + DHA. A low ratio means a larger share of omega-3.',
    na: 'not calculable (missing data)', missing: '—', tr: 'traces',
    legend: '“—”: value not available in the table. “< x”: below the measurable limit. Values are averages: actual composition varies with variety, season, recipe and brand.',
    src: 'Data source', refs: 'References', orig: 'original publication of the formula', other_names: 'Other languages',
    arFallback: '', disclaimer: 'General educational information. For a diet suited to a medical condition (kidney, diabetes, allergy…), ask a health professional.', rdv: 'Book an appointment'
  }
};
const UNIT = { ar: { g: 'غ', mg: 'ملغ', 'µg': 'ميكروغ', kcal: 'سعرة', kJ: 'كيلوجول' } };
const REFS = [
  'Anses. Table de composition nutritionnelle des aliments Ciqual 2025 [Internet]. Maisons-Alfort : Agence nationale de sécurité sanitaire de l’alimentation, de l’environnement et du travail ; 2025 [cité le 16 déc 2026]. Disponible : https://ciqual.anses.fr/',
  'Règlement (UE) n° 1169/2011 du Parlement européen et du Conseil du 25 octobre 2011 concernant l’information des consommateurs sur les denrées alimentaires, annexes XIII et XIV (version consolidée). J Off Union Eur. 2011;L304:18-63.',
  'Storz MA, Ronco AL, Hannibal L. Observational and clinical evidence that plant-based nutrition reduces dietary acid load. J Nutr Sci. 2022;11:e93. doi:10.1017/jns.2022.93',
  ['Remer T, Manz F. Potential renal acid load of foods and its influence on urine pH. J Am Diet Assoc. 1995;95(7):791-7. doi:10.1016/S0002-8223(95)00219-7', true]
];

let DB = null, loading = null; const DET = {};
const load = () => loading || (loading = fetch('aliments/index.json?v=' + VER).then(r => { if (!r.ok) throw r; return r.json(); }).then(d => {
  d.foods.forEach(f => { f.k = norm(f[1] + ' ' + f[2] + ' ' + f[3]); });
  DB = d; return d; }).catch(e => { loading = null; throw e; }));
const loadGroup = g => DET[g] || (DET[g] = fetch(`aliments/g${g}.json?v=${VER}`).then(r => { if (!r.ok) throw r; return r.json(); }).catch(e => { delete DET[g]; throw e; }));

const norm = s => String(s).toLowerCase().normalize('NFD').replace(/[̀-ًͯ-ٰٟ]/g, '').replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي').replace(/œ/g, 'oe');
const nm = (f, lang) => lang === 'en' ? f[2] : lang === 'ar' ? (f[3] || f[1]) : f[1];
const gname = (code, lang) => { const g = DB.tree[code]; return g ? (lang === 'en' ? g[1] : lang === 'ar' ? g[2] || g[0] : g[0]) : ''; };
const cap = s => s ? s[0].toUpperCase() + s.slice(1) : s;
const loc = lang => lang === 'ar' ? 'ar-MA' : lang;
const fmt = (x, lang) => { const d = Math.abs(x) >= 100 ? 0 : Math.abs(x) >= 10 ? 1 : Math.abs(x) >= 1 ? 2 : 3;
  return Number(x.toFixed(d)).toLocaleString(loc(lang), { maximumFractionDigits: d }); };
const num = v => typeof v === 'number' ? v : (v === 'tr' || (typeof v === 'string' && v[0] === '<')) ? 0 : null;
const show = (v, k, lang, t) => { if (v == null) return t.missing; if (v === 'tr') return t.tr;
  if (typeof v === 'string') return '< ' + fmt(parseFloat(v.slice(1)) * k, lang); return fmt(v * k, lang); };
const unit = (u, lang) => (UNIT[lang] && UNIT[lang][u]) || u;
const arrow = lang => lang === 'ar' ? '→' : '←';

/* ---------- Vues ---------- */
const head = (t, lang) => `<section class="alhead"><div class="wrap"><h1>${esc(t.title)}</h1><p>${esc(t.intro)}</p>
  <div class="alsearch"><input id="al-q" type="search" autocomplete="off" placeholder="${esc(t.search)}" aria-label="${esc(t.search)}"></div></div></section>`;

function home(t, lang) {
  const counts = {}; DB.foods.forEach(f => { const g = f[4].slice(0, 2); counts[g] = (counts[g] || 0) + 1; });
  return `<div id="al-res" class="wrap"></div><section class="wrap" id="al-groups"><h2>${esc(t.groups)}</h2><div class="algrid">
    ${Object.keys(DB.tree).filter(c => c.length === 2 && counts[c]).sort().map(c => `<a class="tool" href="#aliments-g-${c}"><span><b>${esc(cap(gname(c, lang)))}</b><small>${counts[c].toLocaleString(loc(lang))} ${esc(t.foods)}</small></span><span class="go" aria-hidden="true">${lang === 'ar' ? '←' : '→'}</span></a>`).join('')}
  </div>${source(t)}</section>`;
}
const row = (f, lang) => `<a class="alrow" href="#aliment-${f[0]}"><span>${esc(nm(f, lang))}</span><small>${esc(cap(gname(f[4], lang)))}</small><b>${f[5] == null ? "—" : fmt(f[5], lang) + " " + esc(unit("kcal", lang))}</b></a>`;

function group(code, sub, t, lang) {
  const subs = Object.keys(DB.tree).filter(c => c.length > 2 && c.startsWith(code) && DB.foods.some(f => f[4].startsWith(c)));
  const lvl2 = subs.filter(c => c.length === 4);
  const list = DB.foods.filter(f => f[4].startsWith(sub || code)).sort((a, b) => nm(a, lang).localeCompare(nm(b, lang), loc(lang)));
  const chip = (c, label) => `<a class="chip${(sub || code) === c ? ' on' : ''}" href="#aliments-g-${c}">${esc(cap(label))}</a>`;
  const kids = sub ? subs.filter(c => c.length === 6 && c.startsWith(sub.slice(0, 4))) : [];
  return `<section class="wrap"><a class="back" href="#aliments">${arrow(lang)} ${esc(t.back)}</a>
    <h1>${esc(cap(gname(code, lang)))}</h1>
    <div class="chips">${chip(code, t.all)}${lvl2.map(c => chip(c, gname(c, lang))).join('')}</div>
    ${kids.length ? `<div class="chips sub">${chip(sub.slice(0, 4), t.all)}${kids.map(c => chip(c, gname(c, lang))).join('')}</div>` : ''}
    <p class="meta">${list.length.toLocaleString(loc(lang))} ${esc(t.foods)}</p>
    <div class="allist">${list.map(f => row(f, lang)).join('')}</div>${source(t)}</section>`;
}

function search(q, t, lang) {
  const n = norm(q.trim()); if (n.length < 2) return '';
  const words = n.split(/\s+/);
  const hits = DB.foods.filter(f => words.every(w => f.k.includes(w)));
  hits.sort((a, b) => (norm(nm(b, lang)).startsWith(words[0]) - norm(nm(a, lang)).startsWith(words[0])) || nm(a, lang).length - nm(b, lang).length);
  return `<h2>${esc(t.results)} <small class="meta">(${hits.length})</small></h2>${hits.length ? `<div class="allist">${hits.slice(0, 80).map(f => row(f, lang)).join('')}</div>${hits.length > 80 ? `<p class="note">${esc(t.more)}</p>` : ''}` : `<p>${esc(t.none)}</p>`}`;
}

const source = t => `<p class="note">${esc(t.src)} : Anses, table Ciqual 2025 (https://ciqual.anses.fr).</p>`;

function food(f, v, g, t, lang) {
  const k = g / 100, val = i => v[i] == null ? null : v[i];
  const n = i => num(val(i));
  const kcal = n(1) || 0;
  /* Répartition de l'énergie : coefficients du règlement UE 1169/2011, annexe XIV */
  const parts = [[t.fromP, (n(3) || 0) * 4, '#1d3456'], [t.fromC, (n(4) || 0) * 4, '#e0a43a'], [t.fromF, (n(5) || 0) * 9, '#d64933'], [t.fromFib, (n(14) || 0) * 2, '#4f9a6b'], [t.fromAlc, (n(17) || 0) * 7, '#8a6bb3']].filter(p => p[1] > 0);
  const tot = parts.reduce((s, p) => s + p[1], 0);
  const pct = x => Math.round(x / tot * 100);
  /* Indicateurs */
  const pralIn = [3, 45, 46, 43, 38].map(n);
  const pral = pralIn.every(x => x != null) ? 0.49 * pralIn[0] + 0.037 * pralIn[1] - 0.021 * pralIn[2] - 0.026 * pralIn[3] - 0.013 * pralIn[4] : null;
  const n6 = n(31) != null ? n(31) + (n(33) || 0) : null, n3 = n(32) != null ? n(32) + (n(34) || 0) + (n(35) || 0) : null;
  const ratio = n6 != null && n3 > 0 && n6 + n3 >= 0.1 ? n6 / n3 : null;
  const tile = (label, i) => `<div class="altile"><span>${esc(label)}</span><b>${show(val(i), k, lang, t)}</b><em>${esc(unit(C[i][3], lang))}</em></div>`;
  const others = lang === 'ar' ? [f[1], f[2]] : lang === 'en' ? [f[1], f[3]] : [f[2], f[3]];
  const FAM = { main: ['#1d3456', '⚖'], carbs: ['#c98a1b', '◔'], fats: ['#d64933', '◉'], minerals: ['#2f7f8a', '◆'], vitamins: ['#4f9a6b', '✦'] };
  const lbl = c => c[lang === 'en' ? 1 : lang === 'ar' ? 2 : 0];
  const table = ([key, ids]) => { const rows = ids.filter(i => val(i) != null); if (!rows.length) return '';
    const nrvOf = i => { const c = C[i], x = num(val(i)); return c[4] && x != null ? Math.round(x * k / c[4] * 100) : null; };
    const strong = key === 'main' ? [] : rows.filter(i => nrvOf(i) >= 15 && i !== 37 && i !== 19 && i !== 6).sort((a, b) => nrvOf(b) - nrvOf(a));
    const [col, ic] = FAM[key];
    return `<article class="alcard" id="fam-${key}" style="--fc:${col}"><header><span aria-hidden="true">${ic}</span><div><h2>${esc(t.sec[key])}</h2><small>${rows.length} ${esc(t.items)}</small></div></header>
    ${key === 'main' ? '' : `<div class="alstrong"><b>${esc(t.strong)}</b> <small>(${esc(t.strongNote)})</small>${strong.length ? `<div class="chips">${strong.map(i => `<span class="chip on">${esc(lbl(C[i]))} · ${nrvOf(i).toLocaleString(loc(lang))} %</span>`).join('')}</div>` : `<p class="small mut">${esc(t.strongNone)}</p>`}</div>`}
    <div class="altable"><table><thead><tr><th></th><th>${esc(t.per100)}</th><th>${esc(t.perPortion)} (${fmt(g, lang)} ${esc(unit('g', lang))})</th><th title="${esc(t.nrvLong)}">${esc(t.nrv)}</th></tr></thead><tbody>
    ${rows.map(i => { const c = C[i], nr = nrvOf(i);
      return `<tr><td>${esc(lbl(c))} <small>(${esc(unit(c[3], lang))})</small></td><td>${show(val(i), 1, lang, t)}</td><td><b>${show(val(i), k, lang, t)}</b></td><td>${nr != null ? `<span class="nrv"><i style="width:${Math.min(nr, 100)}%"></i></span>${nr.toLocaleString(loc(lang))} %` : ''}</td></tr>`; }).join('')}
    </tbody></table></div></article>`; };
  const ind = (title, value, u, txt, extra = '') => `<div class="alind"><h3>${esc(title)}</h3><p class="rbig"><b>${value == null ? '' : esc(value)}</b> ${value == null ? `<span class="mut">${esc(t.na)}</span>` : esc(u)}</p><p>${esc(txt)}</p>${extra}</div>`;
  return `<section class="wrap alfood"><a class="back" href="#aliments-g-${esc(f[4])}">${arrow(lang)} ${esc(cap(gname(f[4], lang)))}</a>
    <p class="meta"><a href="#aliments">${esc(t.title)}</a> / <a href="#aliments-g-${esc(f[4].slice(0, 2))}">${esc(cap(gname(f[4].slice(0, 2), lang)))}</a></p>
    <h1>${esc(nm(f, lang))}</h1>
    ${lang === 'ar' && !f[3] ? `<p class="meta">${esc(t.arFallback)}</p>` : ''}
    <p class="meta">${esc(t.other_names)} : ${others.filter(Boolean).map(x => `<span dir="auto">${esc(x)}</span>`).join(' · ')}</p>
    <div class="alportion"><label for="al-g">${esc(t.portion)}</label><input id="al-g" type="number" inputmode="decimal" min="1" max="2000" step="1" value="${g}">
      <div class="chips">${[30, 50, 100, 150, 200, 250].map(x => `<button type="button" class="chip${x === g ? ' on' : ''}" data-g="${x}">${x} ${esc(unit('g', lang))}</button>`).join('')}</div></div>
    <div class="altiles">${[[C[1][lang === 'en' ? 1 : lang === 'ar' ? 2 : 0], 1], [C[3][lang === 'en' ? 1 : lang === 'ar' ? 2 : 0], 3], [C[4][lang === 'en' ? 1 : lang === 'ar' ? 2 : 0], 4], [C[5][lang === 'en' ? 1 : lang === 'ar' ? 2 : 0], 5], [C[14][lang === 'en' ? 1 : lang === 'ar' ? 2 : 0], 14]].map(([l, i]) => tile(l, i)).join('')}</div>
    ${tot > 0 ? `<h2>${esc(t.energySplit)}</h2><div class="albar">${parts.map(p => `<i style="width:${p[1] / tot * 100}%;background:${p[2]}" title="${esc(p[0])} ${pct(p[1])} %"></i>`).join('')}</div>
      <ul class="allegend">${parts.map(p => `<li><i style="background:${p[2]}"></i>${esc(p[0])} <b>${pct(p[1])} %</b></li>`).join('')}</ul>` : ''}
    <h2>${esc(t.ind)}</h2><div class="alinds">
      ${ind(t.ed, n(1) != null ? fmt(kcal / 100, lang) : null, t.edUnit, t.edTxt)}
      ${ind(t.pral, pral != null ? (pral > 0 ? '+' : '') + fmt(pral, lang) : null, t.pralUnit, t.pralTxt, `<p class="small mut">${esc(t.pralF)}</p>`)}
      ${ind(t.ratio, ratio != null ? fmt(ratio, lang) : null, '', t.ratioTxt)}
    </div>
    <nav class="chips alfam" aria-label="${esc(t.jump)}">${SECTIONS.filter(([, ids]) => ids.some(i => val(i) != null)).map(([key]) => `<a class="chip" href="#" data-fam="${key}">${esc(t.sec[key])}</a>`).join('')}</nav>
    <div class="alcards">${SECTIONS.map(table).join('')}</div>
    <p class="note">${esc(t.legend)} ${esc(t.nrvLong)}</p>
    <p class="note">${esc(t.disclaimer)} <a href="#contact">${esc(t.rdv)}</a></p>
    <div class="refs"><h3>${esc(t.refs)}</h3><ol>${REFS.map(r => Array.isArray(r) ? `<li>${esc(r[0])} <em>(${esc(t.orig)})</em></li>` : `<li>${esc(r)}</li>`).join('')}</ol>
    <p class="small mut">Ciqual : ${esc(f[0])}</p></div></section>`;
}

/* ---------- Routage ---------- */
let portion = 100;
const view = (h, lang) => `<div id="alim" data-h="${esc(h)}"><section class="wrap"><p class="meta">${esc(S[lang].loading)}</p></section></div>`;
async function bind(lang) {
  const box = document.getElementById('alim'); if (!box) return;
  const h = box.dataset.h, t = S[lang];
  try { await load(); } catch (e) { box.innerHTML = `<section class="wrap"><p>${esc(t.error)}</p></section>`; return; }
  if (document.getElementById('alim') !== box) return;
  if (h === 'aliments') {
    box.innerHTML = head(t, lang) + home(t, lang);
    const q = document.getElementById('al-q'), res = document.getElementById('al-res'), grp = document.getElementById('al-groups');
    const run = () => { const html = search(q.value, t, lang); res.innerHTML = html; grp.hidden = !!html; try { sessionStorage.setItem('al-q', q.value); } catch (e) {} };
    try { q.value = sessionStorage.getItem('al-q') || ''; } catch (e) {}
    q.addEventListener('input', run); if (q.value) run();
  } else if (h.startsWith('aliments-g-')) {
    const c = h.slice(11).replace(/\D/g, ''); if (!DB.tree[c.slice(0, 2)]) { location.hash = 'aliments'; return; }
    box.innerHTML = group(c.slice(0, 2), c.length > 2 ? c : '', t, lang);
  } else if (h.startsWith('aliment-')) {
    const f = DB.foods.find(x => String(x[0]) === h.slice(8)); if (!f) { location.hash = 'aliments'; return; }
    let v; try { v = (await loadGroup(f[4].slice(0, 2)))[f[0]] || []; } catch (e) { box.innerHTML = `<section class="wrap"><p>${esc(t.error)}</p></section>`; return; }
    if (document.getElementById('alim') !== box) return;
    const draw = () => { box.innerHTML = food(f, v, portion, t, lang); document.title = nm(f, lang) + ' · ARIB DIETS';
      const inp = document.getElementById('al-g');
      inp.addEventListener('change', () => { const x = parseFloat(String(inp.value).replace(',', '.')); if (x > 0 && x <= 2000) { portion = Math.round(x); draw(); document.getElementById('al-g').focus(); } });
      box.querySelectorAll('[data-fam]').forEach(a => a.addEventListener('click', e => { e.preventDefault(); document.getElementById('fam-' + a.dataset.fam).scrollIntoView({ behavior: 'smooth', block: 'start' }); }));
      box.querySelectorAll('[data-g]').forEach(b => b.addEventListener('click', () => { portion = +b.dataset.g; draw(); })); };
    draw();
  }
}
return { view, bind, match: h => h === 'aliments' || h.startsWith('aliments-g-') || h.startsWith('aliment-') };
})();
