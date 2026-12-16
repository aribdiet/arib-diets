/* ARIB DIETS : calculateurs pour les patients (adultes).
   Chaque outil : champs, calcul, interprétation et références (Vancouver).
   Les références marquées dans ORIG sont les publications d'origine des formules,
   plus anciennes que 5 ans, citées à côté de sources récentes. */
window.TOOLKIT = (() => {
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const r1 = (x, d = 1) => (Math.round(x * 10 ** d) / 10 ** d);

/* ---------- Textes communs ---------- */
const S = {
  fr: {
    back: 'Tous les outils', calc: 'Calculer', result: 'Votre résultat', refs: 'Références', how: 'Comment c’est calculé', orig: 'publication d’origine de la formule',
    disclaimer: 'Résultat indicatif, destiné aux adultes. Il ne remplace pas un avis médical ou diététique. En cas de grossesse, de maladie chronique (rein, cœur, diabète), de traitement ou pour un enfant ou un adolescent, consultez un professionnel de santé.',
    rdv: 'Prendre rendez-vous', fill: 'Renseignez les champs puis appuyez sur « Calculer ».', invalid: 'Vérifiez les valeurs saisies.',
    f: {
      sex: 'Sexe', F: 'Femme', M: 'Homme', age: 'Âge (ans)', weight: 'Poids (kg)', height: 'Taille (cm)', waist: 'Tour de taille (cm)',
      activity: 'Niveau d’activité physique', acts: ['Sédentaire (peu ou pas de sport)', 'Légère (1 à 3 séances par semaine)', 'Modérée (3 à 5 séances par semaine)', 'Élevée (6 à 7 séances par semaine)', 'Très élevée (sport intense ou travail physique)'],
      kcal: 'Apport énergétique visé (kcal/jour)', meals: 'Rythme des repas', mealOpts: ['3 repas', '3 repas + 1 collation', '3 repas + 2 collations'],
      creat: 'Créatinine sanguine', unit: 'Unité', state: 'Situation', states: ['Aucune', 'Enceinte', 'Allaitement'], sport: 'Activité physique (minutes par jour)',
      pre: 'Poids avant la grossesse (kg)', week: 'Semaine de grossesse (SA)', cur: 'Poids actuel (kg, facultatif)',
      amount: 'Quantité indiquée sur l’étiquette (par portion)', amountUnit: 'Ce chiffre correspond à', na: 'Sodium (mg)', salt: 'Sel (g)', portions: 'Nombre de portions consommées'
    }
  },
  ar: {
    back: 'كل الأدوات', calc: 'احسب', result: 'نتيجتك', refs: 'المراجع', how: 'طريقة الحساب', orig: 'المنشور الأصلي للمعادلة',
    disclaimer: 'نتيجة استرشادية موجهة للبالغين، ولا تعوّض الاستشارة الطبية أو الغذائية. في حالة الحمل أو مرض مزمن (الكلى، القلب، السكري) أو تناول علاج، أو بالنسبة للأطفال والمراهقين، استشر أخصائيًا صحيًا.',
    rdv: 'احجز موعدًا', fill: 'املأ الخانات ثم اضغط على «احسب».', invalid: 'تحقق من القيم المدخلة.',
    f: {
      sex: 'الجنس', F: 'امرأة', M: 'رجل', age: 'العمر (بالسنوات)', weight: 'الوزن (كغ)', height: 'الطول (سم)', waist: 'محيط الخصر (سم)',
      activity: 'مستوى النشاط البدني', acts: ['خامل (رياضة قليلة أو منعدمة)', 'خفيف (1 إلى 3 حصص أسبوعيًا)', 'معتدل (3 إلى 5 حصص أسبوعيًا)', 'مرتفع (6 إلى 7 حصص أسبوعيًا)', 'مرتفع جدًا (رياضة مكثفة أو عمل بدني)'],
      kcal: 'السعرات المستهدفة (سعرة/يوم)', meals: 'عدد الوجبات', mealOpts: ['3 وجبات', '3 وجبات + وجبة خفيفة', '3 وجبات + وجبتان خفيفتان'],
      creat: 'الكرياتينين في الدم', unit: 'الوحدة', state: 'الحالة', states: ['لا شيء', 'حامل', 'مرضع'], sport: 'النشاط البدني (دقائق في اليوم)',
      pre: 'الوزن قبل الحمل (كغ)', week: 'أسبوع الحمل', cur: 'الوزن الحالي (كغ، اختياري)',
      amount: 'الكمية المكتوبة على الملصق (لكل حصة)', amountUnit: 'هذا الرقم يخص', na: 'الصوديوم (ملغ)', salt: 'الملح (غ)', portions: 'عدد الحصص المستهلكة'
    }
  },
  en: {
    back: 'All tools', calc: 'Calculate', result: 'Your result', refs: 'References', how: 'How it is calculated', orig: 'original publication of the formula',
    disclaimer: 'Indicative result for adults. It does not replace medical or dietetic advice. If you are pregnant, have a chronic condition (kidney, heart, diabetes), take medication, or for a child or teenager, consult a health professional.',
    rdv: 'Book an appointment', fill: 'Fill in the fields, then press “Calculate”.', invalid: 'Please check the values entered.',
    f: {
      sex: 'Sex', F: 'Female', M: 'Male', age: 'Age (years)', weight: 'Weight (kg)', height: 'Height (cm)', waist: 'Waist circumference (cm)',
      activity: 'Physical activity level', acts: ['Sedentary (little or no exercise)', 'Light (1 to 3 sessions a week)', 'Moderate (3 to 5 sessions a week)', 'High (6 to 7 sessions a week)', 'Very high (intense sport or physical work)'],
      kcal: 'Target energy intake (kcal/day)', meals: 'Meal pattern', mealOpts: ['3 meals', '3 meals + 1 snack', '3 meals + 2 snacks'],
      creat: 'Blood creatinine', unit: 'Unit', state: 'Situation', states: ['None', 'Pregnant', 'Breastfeeding'], sport: 'Physical activity (minutes per day)',
      pre: 'Pre-pregnancy weight (kg)', week: 'Week of pregnancy', cur: 'Current weight (kg, optional)',
      amount: 'Amount shown on the label (per serving)', amountUnit: 'This figure is', na: 'Sodium (mg)', salt: 'Salt (g)', portions: 'Number of servings eaten'
    }
  }
};

/* ---------- Références (Vancouver) ---------- */
const R = {
  whoObesity: 'World Health Organization. Obesity and overweight [Internet]. Geneva: WHO; 2026 Oct 7 [cited 2026 Dec 16]. Available from: https://www.who.int/news-room/fact-sheets/detail/obesity-and-overweight',
  nice: 'National Institute for Health and Care Excellence. Overweight and obesity management. NICE guideline NG246 [Internet]. London: NICE; 2025 [updated 2026; cited 2026 Dec 16]. Available from: https://www.nice.org.uk/guidance/ng246',
  griffith: 'Griffith R, Shean R, Petersen CL, Al-Nimr RI, Gooding T, Roderka MN, et al. Validation of resting energy expenditure equations in older adults with obesity. J Nutr Gerontol Geriatr. 2022;41(2):126-39. doi:10.1080/21551197.2022.2070320',
  martinho: 'Martinho DV, Naughton RJ, Faria A, Rebelo A, Sarmento H. Predicting resting energy expenditure among athletes: a systematic review. Biol Sport. 2023;40(3):787-804. doi:10.5114/biolsport.2023.119986',
  mifflin: 'Mifflin MD, St Jeor ST, Hill LA, Scott BJ, Daugherty SA, Koh YO. A new predictive equation for resting energy expenditure in healthy individuals. Am J Clin Nutr. 1990;51(2):241-7. doi:10.1093/ajcn/51.2.241',
  whoFat: 'World Health Organization. Total fat intake for the prevention of unhealthy weight gain in adults and children: WHO guideline. Geneva: WHO; 2023.',
  whoSfa: 'World Health Organization. Saturated fatty acid and trans-fatty acid intake for adults and children: WHO guideline. Geneva: WHO; 2023.',
  whoCarb: 'World Health Organization. Carbohydrate intake for adults and children: WHO guideline. Geneva: WHO; 2023.',
  efsaProt: 'EFSA Panel on Dietetic Products, Nutrition and Allergies. Scientific opinion on dietary reference values for protein. EFSA J. 2012;10(2):2557. doi:10.2903/j.efsa.2012.2557',
  li: 'Li S, Xiao X, Zhang X. Hydration status in older adults: current knowledge and future challenges. Nutrients. 2023;15(11):2609. doi:10.3390/nu15112609',
  seal: 'Seal AD, Colburn AT, Johnson EC, Péronnet F, Jansen LT, Adams JD, et al. Total water intake guidelines are sufficient for optimal hydration in United States adults. Eur J Nutr. 2023;62(1):221-6. doi:10.1007/s00394-022-02972-2',
  efsaWater: 'EFSA Panel on Dietetic Products, Nutrition and Allergies. Scientific opinion on dietary reference values for water. EFSA J. 2010;8(3):1459. doi:10.2903/j.efsa.2010.1459',
  inker: 'Inker LA, Eneanya ND, Coresh J, Tighiouart H, Wang D, Sang Y, et al. New creatinine- and cystatin C-based equations to estimate GFR without race. N Engl J Med. 2021;385(19):1737-49. doi:10.1056/NEJMoa2102953',
  kdigo: 'Kidney Disease: Improving Global Outcomes (KDIGO) CKD Work Group. KDIGO 2024 clinical practice guideline for the evaluation and management of chronic kidney disease. Kidney Int. 2024;105(4S):S117-314. doi:10.1016/j.kint.2023.10.018',
  nasem: 'National Academies of Sciences, Engineering, and Medicine. Prepregnancy BMI and gestational weight gain: new evidence, emerging innovations, and policy implications: proceedings of a workshop [Internet]. Washington (DC): National Academies Press; 2026 [cited 2026 Dec 16]. Available from: https://www.nationalacademies.org/read/29228',
  iom: 'Institute of Medicine, National Research Council. Weight gain during pregnancy: reexamining the guidelines. Washington (DC): National Academies Press; 2009. doi:10.17226/12584',
  whoSalt: 'World Health Organization. Salt reduction [Internet]. Geneva: WHO; 2026 May 11 [cited 2026 Dec 16]. Available from: https://www.who.int/news-room/fact-sheets/detail/salt-reduction',
  whoSodium: 'World Health Organization. WHO global report on sodium intake reduction. Geneva: WHO; 2023.'
};
const ORIG = new Set(['mifflin', 'efsaProt', 'efsaWater', 'iom']);

/* ---------- Champs ---------- */
const num = (id, min, max, step = 'any', opt = false) => ({ id, type: 'num', min, max, step, opt });
const sel = (id, opts) => ({ id, type: 'sel', opts });
const F = {
  sex: sel('sex', t => [['F', t.f.F], ['M', t.f.M]]),
  age: num('age', 18, 110, 1), weight: num('weight', 30, 300), height: num('height', 120, 230), waist: num('waist', 40, 200),
  activity: sel('activity', t => t.f.acts.map((a, i) => [i, a])),
  kcal: num('kcal', 1000, 5000, 10), meals: sel('meals', t => t.f.mealOpts.map((a, i) => [i, a])),
  creat: num('creat', 0.1, 2000), unit: sel('unit', () => [['mg', 'mg/dL'], ['umol', 'µmol/L']]),
  state: sel('state', t => t.f.states.map((a, i) => [i, a])), sport: num('sport', 0, 600, 5),
  pre: num('pre', 30, 250), week: num('week', 1, 42, 1), cur: num('cur', 30, 260, 'any', true),
  amount: num('amount', 0, 50000), amountUnit: sel('amountUnit', t => [['na', t.f.na], ['salt', t.f.salt]]), portions: num('portions', 0.5, 20, 0.5)
};

/* ---------- Petits composants de résultat ---------- */
const big = (v, unit, label, tone = '') => `<div class="rbig ${tone}"><b>${v}</b><span>${unit}</span>${label ? `<em>${label}</em>` : ''}</div>`;
// Échelle colorée : segments [borne haute, couleur, libellé]
const scale = (v, min, max, segs) => {
  const pos = Math.max(0, Math.min(100, (v - min) / (max - min) * 100));
  let prev = min;
  const parts = segs.map(([to, c, lab]) => { const w = (Math.min(to, max) - prev) / (max - min) * 100; prev = to; return `<span style="width:${w}%;background:${c}" title="${esc(lab)}"></span>`; }).join('');
  return `<div class="scale" aria-hidden="true"><div class="bar">${parts}</div><i style="left:${pos}%"></i></div>`;
};
const G = '#2e8b57', Y = '#e0a526', O = '#e07b26', Rd = '#c0392b', B = '#5b8bd0';
const fmt = (x, d, lang) => Number(r1(x, d)).toLocaleString(lang === 'ar' ? 'en' : lang, { maximumFractionDigits: d });
const bmiOf = (w, h) => w / (h / 100) ** 2;
const bmiCat = b => b < 18.5 ? 0 : b < 25 ? 1 : b < 30 ? 2 : b < 35 ? 3 : b < 40 ? 4 : 5;
const BMICAT = {
  fr: ['Insuffisance pondérale', 'Corpulence normale', 'Surpoids', 'Obésité (classe 1)', 'Obésité (classe 2)', 'Obésité (classe 3)'],
  ar: ['نقص الوزن', 'وزن طبيعي', 'زيادة الوزن', 'سمنة (الدرجة 1)', 'سمنة (الدرجة 2)', 'سمنة (الدرجة 3)'],
  en: ['Underweight', 'Healthy weight', 'Overweight', 'Obesity (class 1)', 'Obesity (class 2)', 'Obesity (class 3)']
};
const BMITONE = ['t0', 't1', 't2', 't3', 't4', 't5'];
const mifflin = (sex, w, h, a) => 10 * w + 6.25 * h - 5 * a + (sex === 'M' ? 5 : -161);
const PAL = [1.2, 1.375, 1.55, 1.725, 1.9];
let lastKcal = null;
const P = arr => arr.filter(Boolean).map(x => `<p>${x}</p>`).join('');

/* ---------- Les outils ---------- */
const T = {
  imc: {
    fields: ['weight', 'height'], refs: ['whoObesity', 'nice'],
    how: {
      fr: 'IMC = poids (kg) ÷ taille (m)². Classes de l’OMS : moins de 18,5 insuffisance pondérale ; 18,5 à 24,9 normal ; 25 à 29,9 surpoids ; 30 et plus obésité. Le NICE recommande d’y associer le rapport tour de taille / taille.',
      ar: 'مؤشر كتلة الجسم = الوزن (كغ) ÷ مربع الطول (م). تصنيف منظمة الصحة العالمية: أقل من 18.5 نقص الوزن؛ من 18.5 إلى 24.9 طبيعي؛ من 25 إلى 29.9 زيادة الوزن؛ 30 فما فوق سمنة. ويوصي NICE بإضافة نسبة محيط الخصر إلى الطول.',
      en: 'BMI = weight (kg) ÷ height (m)². WHO classes: below 18.5 underweight; 18.5 to 24.9 healthy; 25 to 29.9 overweight; 30 and above obesity. NICE recommends pairing it with the waist-to-height ratio.'
    },
    run: (v, l) => {
      const b = bmiOf(v.weight, v.height), c = bmiCat(b);
      const extra = { fr: 'L’IMC ne distingue pas le muscle de la graisse : il est moins fiable chez les sportifs, les personnes âgées et pendant la grossesse. Pour certaines origines (asiatique, moyen-orientale, africaine), le NICE retient des seuils plus bas : surpoids dès 23 et obésité dès 27,5.', ar: 'لا يميّز مؤشر كتلة الجسم بين العضلات والدهون، لذا فهو أقل دقة لدى الرياضيين وكبار السن وأثناء الحمل. ويعتمد NICE عتبات أدنى لبعض الأصول (الآسيوية، الشرق أوسطية، الإفريقية): زيادة الوزن ابتداءً من 23 والسمنة ابتداءً من 27.5.', en: 'BMI does not tell muscle from fat, so it is less reliable in athletes, older adults and during pregnancy. For some backgrounds (Asian, Middle Eastern, African), NICE uses lower thresholds: overweight from 23 and obesity from 27.5.' }[l];
      return big(fmt(b, 1, l), 'kg/m²', BMICAT[l][c], BMITONE[c]) + scale(b, 15, 42, [[18.5, B, BMICAT[l][0]], [25, G, BMICAT[l][1]], [30, Y, BMICAT[l][2]], [35, O, BMICAT[l][3]], [42, Rd, BMICAT[l][4]]]) + P([extra, { fr: '<a href="#outil-tour-taille">Calculer aussi le rapport tour de taille / taille</a>', ar: '<a href="#outil-tour-taille">احسب أيضًا نسبة محيط الخصر إلى الطول</a>', en: '<a href="#outil-tour-taille">Also check your waist-to-height ratio</a>' }[l]]);
    }
  },
  'poids-forme': {
    fields: ['height'], refs: ['whoObesity', 'nice'],
    how: {
      fr: 'Fourchette de poids correspondant à un IMC compris entre 18,5 et 24,9 pour votre taille (définition de l’OMS).',
      ar: 'مجال الوزن الموافق لمؤشر كتلة جسم بين 18.5 و24.9 بالنسبة لطولك (تعريف منظمة الصحة العالمية).',
      en: 'Weight range matching a BMI between 18.5 and 24.9 for your height (WHO definition).'
    },
    run: (v, l) => {
      const h2 = (v.height / 100) ** 2, lo = 18.5 * h2, hi = 24.9 * h2, mid = 22 * h2;
      const p = { fr: [`Pour ${fmt(v.height, 0, l)} cm, un poids compris entre ${fmt(lo, 1, l)} et ${fmt(hi, 1, l)} kg correspond à une corpulence normale. Le milieu de cette fourchette (IMC 22) est d’environ ${fmt(mid, 1, l)} kg.`, 'Votre poids de forme personnel dépend aussi de votre âge, de votre masse musculaire et de votre histoire : un objectif réaliste se fixe avec votre diététicien.'],
        ar: [`بالنسبة لطول ${fmt(v.height, 0, l)} سم، يوافق الوزن بين ${fmt(lo, 1, l)} و${fmt(hi, 1, l)} كغ بنية جسم طبيعية. ووسط هذا المجال (مؤشر 22) هو حوالي ${fmt(mid, 1, l)} كغ.`, 'يتوقف وزنك المثالي الشخصي أيضًا على عمرك وكتلتك العضلية وتاريخك الصحي: يُحدَّد الهدف الواقعي مع أخصائي التغذية.'],
        en: [`For ${fmt(v.height, 0, l)} cm, a weight between ${fmt(lo, 1, l)} and ${fmt(hi, 1, l)} kg corresponds to a healthy weight. The middle of this range (BMI 22) is about ${fmt(mid, 1, l)} kg.`, 'Your own healthy weight also depends on your age, muscle mass and history: a realistic goal is best set with your dietitian.'] }[l];
      return big(`${fmt(lo, 1, l)} – ${fmt(hi, 1, l)}`, 'kg', '', 't1') + P(p);
    }
  },
  'tour-taille': {
    fields: ['waist', 'height'], refs: ['nice'],
    how: {
      fr: 'Rapport = tour de taille ÷ taille, mesurés dans la même unité. Repères du NICE (adultes, IMC inférieur à 35) : 0,4 à 0,49 sain ; 0,5 à 0,59 graisse abdominale augmentée ; 0,6 ou plus élevée. Mesurez à mi-chemin entre la dernière côte et le haut de la hanche, en fin d’expiration.',
      ar: 'النسبة = محيط الخصر ÷ الطول، بنفس الوحدة. مرجعيات NICE (للبالغين، مؤشر كتلة أقل من 35): من 0.4 إلى 0.49 سليم؛ من 0.5 إلى 0.59 دهون بطنية مرتفعة؛ 0.6 فما فوق مرتفعة جدًا. قِس في منتصف المسافة بين آخر ضلع وأعلى الورك، في نهاية الزفير.',
      en: 'Ratio = waist ÷ height, in the same unit. NICE thresholds (adults, BMI below 35): 0.4 to 0.49 healthy; 0.5 to 0.59 increased central fat; 0.6 or more high. Measure halfway between the lowest rib and the top of the hip, after breathing out.'
    },
    run: (v, l) => {
      const x = v.waist / v.height, c = x < 0.5 ? 0 : x < 0.6 ? 1 : 2;
      const lab = { fr: ['Graisse abdominale dans les repères sains', 'Graisse abdominale augmentée', 'Graisse abdominale élevée'], ar: ['دهون البطن في الحدود السليمة', 'دهون البطن مرتفعة', 'دهون البطن مرتفعة جدًا'], en: ['Central fat within healthy range', 'Increased central fat', 'High central fat'] }[l];
      const tip = { fr: `Repère simple : gardez un tour de taille inférieur à la moitié de votre taille, soit moins de ${fmt(v.height / 2, 0, l)} cm.`, ar: `قاعدة بسيطة: حافظ على محيط خصر أقل من نصف طولك، أي أقل من ${fmt(v.height / 2, 0, l)} سم.`, en: `Simple rule: keep your waist below half your height, that is under ${fmt(v.height / 2, 0, l)} cm.` }[l];
      return big(fmt(x, 2, l), '', lab[c], ['t1', 't2', 't4'][c]) + scale(x, 0.35, 0.75, [[0.5, G, lab[0]], [0.6, Y, lab[1]], [0.75, Rd, lab[2]]]) + P([tip]);
    }
  },
  calories: {
    fields: ['sex', 'age', 'weight', 'height', 'activity'], refs: ['griffith', 'martinho', 'mifflin'],
    how: {
      fr: 'Métabolisme de repos (Mifflin-St Jeor) : 10 × poids (kg) + 6,25 × taille (cm) − 5 × âge + 5 (homme) ou − 161 (femme). On le multiplie par un coefficient d’activité usuel (1,2 à 1,9). Les études récentes montrent une marge d’erreur d’environ 10 %, plus grande chez les personnes âgées en obésité et chez les sportifs.',
      ar: 'الأيض الأساسي (معادلة Mifflin-St Jeor): 10 × الوزن (كغ) + 6.25 × الطول (سم) − 5 × العمر + 5 (رجل) أو − 161 (امرأة). ثم يُضرب في معامل النشاط المعتاد (من 1.2 إلى 1.9). تُظهر الدراسات الحديثة هامش خطأ يقارب 10%، وهو أكبر لدى كبار السن المصابين بالسمنة ولدى الرياضيين.',
      en: 'Resting metabolism (Mifflin-St Jeor): 10 × weight (kg) + 6.25 × height (cm) − 5 × age + 5 (male) or − 161 (female). It is multiplied by a usual activity factor (1.2 to 1.9). Recent studies show an error margin of about 10%, larger in older adults with obesity and in athletes.'
    },
    run: (v, l) => {
      const rmr = mifflin(v.sex, v.weight, v.height, v.age), tdee = rmr * PAL[v.activity];
      lastKcal = Math.round(tdee / 10) * 10;
      const t = { fr: ['kcal par jour pour maintenir votre poids', `Métabolisme de repos : ${fmt(rmr, 0, l)} kcal/jour.`, 'Pour perdre ou prendre du poids, l’écart à appliquer dépend de votre santé et de vos objectifs : il se décide en consultation. Évitez de descendre sous votre métabolisme de repos sans suivi.', 'Répartir ces calories en macronutriments', 'Répartir ces calories sur mes repas'],
        ar: ['سعرة في اليوم للحفاظ على وزنك', `الأيض الأساسي: ${fmt(rmr, 0, l)} سعرة/يوم.`, 'لإنقاص الوزن أو زيادته، يتوقف الفرق الواجب تطبيقه على صحتك وأهدافك ويُحدَّد خلال الاستشارة. تجنّب النزول تحت مستوى الأيض الأساسي دون متابعة.', 'وزّع هذه السعرات على المغذيات الكبرى', 'وزّع هذه السعرات على وجباتي'],
        en: ['kcal per day to maintain your weight', `Resting metabolism: ${fmt(rmr, 0, l)} kcal/day.`, 'To lose or gain weight, the adjustment depends on your health and goals and is decided in consultation. Avoid eating below your resting metabolism without supervision.', 'Split these calories into macronutrients', 'Spread these calories over my meals'] }[l];
      return big(fmt(lastKcal, 0, l), 'kcal', t[0], 't1') + P([t[1], t[2]]) + `<p class="links"><a class="btn n sm" href="#outil-macros">${t[3]}</a> <a class="btn n sm" href="#outil-repas">${t[4]}</a></p>`;
    }
  },
  macros: {
    fields: ['kcal', 'weight'], refs: ['whoFat', 'whoSfa', 'whoCarb', 'efsaProt'],
    how: {
      fr: 'Répartition équilibrée : lipides 30 % de l’énergie au maximum, dont moins de 10 % de graisses saturées et moins de 1 % de graisses trans (OMS 2023) ; protéines environ 15 % (au moins 0,83 g/kg/jour, EFSA) ; glucides pour le reste, surtout complets, avec au moins 25 g de fibres et 400 g de fruits et légumes par jour (OMS 2023). 1 g de glucides ou de protéines = 4 kcal ; 1 g de lipides = 9 kcal.',
      ar: 'توزيع متوازن: الدهون 30% من الطاقة كحد أقصى، منها أقل من 10% دهون مشبعة وأقل من 1% دهون متحولة (منظمة الصحة العالمية 2023)؛ البروتينات حوالي 15% (0.83 غ/كغ/يوم على الأقل، EFSA)؛ والكربوهيدرات للباقي، ويُفضَّل الكاملة منها، مع 25 غ من الألياف و400 غ من الخضر والفواكه يوميًا على الأقل (منظمة الصحة العالمية 2023). 1 غ من الكربوهيدرات أو البروتين = 4 سعرات؛ 1 غ من الدهون = 9 سعرات.',
      en: 'Balanced split: fat at most 30% of energy, with under 10% saturated and under 1% trans fat (WHO 2023); protein about 15% (at least 0.83 g/kg/day, EFSA); carbohydrates for the rest, mostly whole grain, with at least 25 g of fibre and 400 g of fruit and vegetables a day (WHO 2023). 1 g of carbohydrate or protein = 4 kcal; 1 g of fat = 9 kcal.'
    },
    run: (v, l) => {
      const k = v.kcal, protMin = 0.83 * v.weight, prot = Math.max(0.15 * k / 4, protMin), fat = 0.3 * k / 9, carb = (k - prot * 4 - fat * 9) / 4, sfa = 0.1 * k / 9;
      const n = { fr: ['Protéines', 'Lipides (maximum)', 'Glucides', 'dont graisses saturées : moins de', 'Fibres : au moins 25 g par jour. Fruits et légumes : au moins 400 g par jour.', 'Ces repères conviennent à un adulte en bonne santé. En cas de maladie rénale, de diabète ou de grossesse, les besoins en protéines et en glucides sont à adapter avec votre diététicien.'],
        ar: ['البروتينات', 'الدهون (حد أقصى)', 'الكربوهيدرات', 'منها دهون مشبعة: أقل من', 'الألياف: 25 غ يوميًا على الأقل. الخضر والفواكه: 400 غ يوميًا على الأقل.', 'تناسب هذه المرجعيات شخصًا بالغًا في صحة جيدة. في حالة مرض الكلى أو السكري أو الحمل، يجب تكييف الحاجة من البروتين والكربوهيدرات مع أخصائي التغذية.'],
        en: ['Protein', 'Fat (maximum)', 'Carbohydrates', 'of which saturated fat: under', 'Fibre: at least 25 g a day. Fruit and vegetables: at least 400 g a day.', 'These targets suit a healthy adult. With kidney disease, diabetes or pregnancy, protein and carbohydrate needs should be adjusted with your dietitian.'] }[l];
      const row = (lab, g, kc, c) => `<div class="mrow"><span class="dot" style="background:${c}"></span><b>${lab}</b><span>${fmt(g, 0, l)} g</span><span class="mut">${fmt(kc / k * 100, 0, l)} %</span></div>`;
      const pc = prot * 4 / k * 100, fc = 30, cc = Math.max(0, 100 - pc - fc);
      return `<div class="stack3"><span style="width:${pc}%;background:#1d3456"></span><span style="width:${fc}%;background:#d64933"></span><span style="width:${cc}%;background:#e0a526"></span></div>`
        + row(n[0], prot, prot * 4, '#1d3456') + row(n[1], fat, fat * 9, '#d64933') + `<p class="mut ind">${n[3]} ${fmt(sfa, 0, l)} g</p>` + row(n[2], carb, carb * 4, '#e0a526')
        + P([n[4], n[5]]);
    }
  },
  hydratation: {
    fields: ['sex', 'state', 'sport'], refs: ['li', 'seal', 'efsaWater'],
    how: {
      fr: 'Apport total en eau recommandé par l’EFSA : 2,0 L/jour pour une femme et 2,5 L/jour pour un homme, dont environ 80 % viennent des boissons et 20 % des aliments. On ajoute 0,3 L pendant la grossesse et 0,7 L pendant l’allaitement. Pour le sport, nous ajoutons environ 0,5 L par heure d’activité (estimation à ajuster selon la chaleur et la transpiration).',
      ar: 'الكمية الإجمالية من الماء الموصى بها من طرف EFSA: ‏2.0 لتر/يوم للمرأة و2.5 لتر/يوم للرجل، يأتي حوالي 80% منها من المشروبات و20% من الأطعمة. نضيف 0.3 لتر أثناء الحمل و0.7 لتر أثناء الرضاعة. وبالنسبة للرياضة، نضيف حوالي 0.5 لتر لكل ساعة نشاط (تقدير يُعدَّل حسب الحرارة والتعرق).',
      en: 'Total water intake recommended by EFSA: 2.0 L/day for women and 2.5 L/day for men, about 80% from drinks and 20% from food. Add 0.3 L in pregnancy and 0.7 L when breastfeeding. For exercise we add about 0.5 L per hour of activity (an estimate to adjust for heat and sweating).'
    },
    run: (v, l) => {
      let tot = v.sex === 'M' ? 2.5 : 2.0;
      if (v.sex === 'F' && v.state === 1) tot += 0.3;
      if (v.sex === 'F' && v.state === 2) tot += 0.7;
      tot += 0.5 * v.sport / 60;
      const drink = tot * 0.8, glasses = Math.round(drink / 0.25);
      const t = { fr: ['litres à boire par jour', `Soit environ ${glasses} verres de 250 mL. Apport total, aliments compris : ${fmt(tot, 1, l)} L.`, 'Buvez surtout de l’eau, réparti sur la journée. Des urines claires sont un bon repère. Important : en cas d’insuffisance rénale dialysée ou d’insuffisance cardiaque, une restriction hydrique peut être prescrite ; suivez alors l’avis de votre médecin.'],
        ar: ['لتر للشرب يوميًا', `أي حوالي ${glasses} كأسًا من 250 مل. الكمية الإجمالية مع الأطعمة: ${fmt(tot, 1, l)} لتر.`, 'اشرب الماء أساسًا وعلى مدار اليوم. البول الفاتح مؤشر جيد. مهم: في حالة القصور الكلوي مع الغسيل أو قصور القلب، قد يُوصف تقييد للسوائل؛ اتبع حينها رأي طبيبك.'],
        en: ['litres to drink per day', `That is about ${glasses} glasses of 250 mL. Total intake including food: ${fmt(tot, 1, l)} L.`, 'Drink mainly water, spread across the day. Pale urine is a good guide. Important: on dialysis or with heart failure, fluid may be restricted; follow your doctor’s advice.'] }[l];
      return big(fmt(drink, 1, l), 'L', t[0], 't1') + P([t[1], t[2]]);
    }
  },
  repas: {
    fields: ['kcal', 'meals'], refs: ['whoCarb', 'whoFat', 'whoSalt'],
    how: {
      fr: 'Répartition de vos calories entre les repas, et composition d’une assiette équilibrée : une moitié de légumes, un quart de féculents complets, un quart de protéines (légumineuses, poisson, volaille, œufs), avec un fruit et de l’eau. Ces repères reprennent les recommandations de l’OMS : au moins 400 g de fruits et légumes, 25 g de fibres, peu de graisses saturées et moins de 5 g de sel par jour.',
      ar: 'توزيع السعرات على الوجبات، وتركيب طبق متوازن: نصفه خضر، وربعه نشويات كاملة، وربعه بروتينات (قطاني، سمك، دواجن، بيض)، مع فاكهة وماء. تتبع هذه المرجعيات توصيات منظمة الصحة العالمية: 400 غ على الأقل من الخضر والفواكه، 25 غ من الألياف، قليل من الدهون المشبعة، وأقل من 5 غ من الملح يوميًا.',
      en: 'How your calories spread across meals, and what a balanced plate looks like: half vegetables, a quarter whole-grain starch, a quarter protein (pulses, fish, poultry, eggs), with fruit and water. These follow WHO advice: at least 400 g of fruit and vegetables, 25 g of fibre, little saturated fat and under 5 g of salt a day.'
    },
    run: (v, l) => {
      const plan = [[['b', 30], ['l', 40], ['d', 30]], [['b', 25], ['l', 35], ['s', 10], ['d', 30]], [['b', 20], ['s1', 10], ['l', 35], ['s', 10], ['d', 25]]][v.meals];
      const N = { fr: { b: 'Petit-déjeuner', s1: 'Collation du matin', l: 'Déjeuner', s: 'Goûter', d: 'Dîner' }, ar: { b: 'الفطور', s1: 'وجبة خفيفة صباحية', l: 'الغداء', s: 'اللمجة', d: 'العشاء' }, en: { b: 'Breakfast', s1: 'Morning snack', l: 'Lunch', s: 'Afternoon snack', d: 'Dinner' } }[l];
      const E = {
        fr: { b: 'Pain complet ou msemen maison, huile d’olive, un œuf, thé peu sucré, un fruit', s1: 'Un fruit et une poignée d’amandes', l: 'Tajine de légumes au poulet ou au poisson, pain complet ou couscous complet, salade', s: 'Lben ou yaourt nature, quelques dattes', d: 'Harira ou soupe de légumes, salade, fromage frais ou œuf' },
        ar: { b: 'خبز كامل أو مسمن منزلي، زيت الزيتون، بيضة، شاي قليل السكر، فاكهة', s1: 'فاكهة وحفنة من اللوز', l: 'طاجين خضر بالدجاج أو السمك، خبز كامل أو كسكس كامل، سلطة', s: 'لبن أو ياغورت طبيعي، بعض التمرات', d: 'حريرة أو حساء خضر، سلطة، جبن طري أو بيضة' },
        en: { b: 'Whole-grain bread or homemade msemen, olive oil, an egg, lightly sweetened tea, a fruit', s1: 'A fruit and a handful of almonds', l: 'Vegetable tagine with chicken or fish, whole-grain bread or couscous, salad', s: 'Lben or plain yoghurt, a few dates', d: 'Harira or vegetable soup, salad, fresh cheese or an egg' }
      }[l];
      const plate = { fr: ['Légumes', 'Féculents complets', 'Protéines', 'L’assiette équilibrée', 'Exemples d’inspiration marocaine, à adapter à vos goûts, à votre santé et à vos portions avec votre diététicien.'], ar: ['خضر', 'نشويات كاملة', 'بروتينات', 'الطبق المتوازن', 'أمثلة مستوحاة من المطبخ المغربي، تُكيَّف مع ذوقك وصحتك وكمياتك مع أخصائي التغذية.'], en: ['Vegetables', 'Whole-grain starch', 'Protein', 'The balanced plate', 'Moroccan-inspired examples, to adapt to your tastes, health and portions with your dietitian.'] }[l];
      const rows = plan.map(([k, p]) => `<tr><td><b>${N[k]}</b><br><span class="mut">${E[k]}</span></td><td class="nowrap">${fmt(v.kcal * p / 100, 0, l)} kcal</td><td class="mut">${p} %</td></tr>`).join('');
      return `<table class="plan">${rows}</table>
        <h3>${plate[3]}</h3><div class="plate"><svg viewBox="0 0 120 120" role="img" aria-label="${plate[3]}"><circle cx="60" cy="60" r="56" fill="#fff" stroke="#dbe2ec" stroke-width="3"/><path d="M60 60 L60 10 A50 50 0 0 1 60 110 Z" fill="#2e8b57"/><path d="M60 60 L60 110 A50 50 0 0 1 10 60 Z" fill="#e0a526"/><path d="M60 60 L10 60 A50 50 0 0 1 60 10 Z" fill="#d64933"/></svg>
        <ul><li><span class="dot" style="background:#2e8b57"></span>½ ${plate[0]}</li><li><span class="dot" style="background:#e0a526"></span>¼ ${plate[1]}</li><li><span class="dot" style="background:#d64933"></span>¼ ${plate[2]}</li></ul></div><p class="mut">${plate[4]}</p>`;
    }
  },
  grossesse: {
    fields: ['height', 'pre', 'week', 'cur'], refs: ['nasem', 'iom'],
    how: {
      fr: 'Prise de poids totale recommandée selon l’IMC avant la grossesse (grossesse simple) : moins de 18,5 : 12,5 à 18 kg ; 18,5 à 24,9 : 11,5 à 16 kg ; 25 à 29,9 : 7 à 11,5 kg ; 30 et plus : 5 à 9 kg. Ces repères de 2009 restent la référence en 2026, d’après l’atelier des Académies nationales américaines. Par semaine : 0,5 à 2 kg au premier trimestre, puis un gain hebdomadaire régulier selon l’IMC (0,44 à 0,58 ; 0,35 à 0,50 ; 0,23 à 0,33 ; 0,17 à 0,27 kg).',
      ar: 'الزيادة الإجمالية الموصى بها في الوزن حسب مؤشر كتلة الجسم قبل الحمل (حمل بجنين واحد): أقل من 18.5: من 12.5 إلى 18 كغ؛ من 18.5 إلى 24.9: من 11.5 إلى 16 كغ؛ من 25 إلى 29.9: من 7 إلى 11.5 كغ؛ 30 فما فوق: من 5 إلى 9 كغ. تبقى هذه المرجعيات الصادرة سنة 2009 هي المعتمدة سنة 2026 حسب ورشة الأكاديميات الوطنية الأمريكية. حسب الأسابيع: من 0.5 إلى 2 كغ في الثلث الأول، ثم زيادة أسبوعية منتظمة حسب مؤشر كتلة الجسم (0.44 إلى 0.58؛ 0.35 إلى 0.50؛ 0.23 إلى 0.33؛ 0.17 إلى 0.27 كغ).',
      en: 'Recommended total gain by pre-pregnancy BMI (single pregnancy): below 18.5: 12.5 to 18 kg; 18.5 to 24.9: 11.5 to 16 kg; 25 to 29.9: 7 to 11.5 kg; 30 and above: 5 to 9 kg. These 2009 ranges are still the reference in 2026, per the US National Academies workshop. By week: 0.5 to 2 kg in the first trimester, then a steady weekly gain by BMI (0.44 to 0.58; 0.35 to 0.50; 0.23 to 0.33; 0.17 to 0.27 kg).'
    },
    run: (v, l) => {
      const b = bmiOf(v.pre, v.height), c = b < 18.5 ? 0 : b < 25 ? 1 : b < 30 ? 2 : 3;
      const TOT = [[12.5, 18], [11.5, 16], [7, 11.5], [5, 9]][c], WK = [[0.44, 0.58], [0.35, 0.5], [0.23, 0.33], [0.17, 0.27]][c];
      const w = v.week, lo = w <= 13 ? 0 : Math.min(0.5 + (w - 13) * WK[0], TOT[0]), hi = w <= 13 ? 2 * w / 13 : Math.min(2 + (w - 13) * WK[1], TOT[1]);
      const cat = { fr: ['insuffisance pondérale', 'corpulence normale', 'surpoids', 'obésité'], ar: ['نقص الوزن', 'وزن طبيعي', 'زيادة الوزن', 'سمنة'], en: ['underweight', 'healthy weight', 'overweight', 'obesity'] }[l][c];
      const t = { fr: [`IMC avant grossesse : ${fmt(b, 1, l)} (${cat}). Prise de poids totale recommandée :`, `À ${w} SA, un gain d’environ ${fmt(lo, 1, l)} à ${fmt(hi, 1, l)} kg est attendu.`, 'Votre gain actuel :', ['dans les repères', 'en dessous des repères', 'au-dessus des repères'], 'Ces repères concernent une grossesse simple. Chaque grossesse est différente : parlez de votre courbe de poids à votre sage-femme, votre médecin ou votre diététicien, et évitez tout régime restrictif pendant la grossesse.'],
        ar: [`مؤشر كتلة الجسم قبل الحمل: ${fmt(b, 1, l)} (${cat}). الزيادة الإجمالية الموصى بها:`, `في الأسبوع ${w}، يُتوقع اكتساب حوالي ${fmt(lo, 1, l)} إلى ${fmt(hi, 1, l)} كغ.`, 'زيادتك الحالية:', ['ضمن المرجعيات', 'أقل من المرجعيات', 'أعلى من المرجعيات'], 'تخص هذه المرجعيات الحمل بجنين واحد. كل حمل مختلف: ناقشي منحنى وزنك مع القابلة أو الطبيب أو أخصائي التغذية، وتجنّبي أي حمية قاسية أثناء الحمل.'],
        en: [`Pre-pregnancy BMI: ${fmt(b, 1, l)} (${cat}). Recommended total gain:`, `At week ${w}, a gain of about ${fmt(lo, 1, l)} to ${fmt(hi, 1, l)} kg is expected.`, 'Your current gain:', ['within the ranges', 'below the ranges', 'above the ranges'], 'These ranges apply to a single pregnancy. Every pregnancy is different: discuss your weight curve with your midwife, doctor or dietitian, and avoid restrictive dieting while pregnant.'] }[l];
      let cur = '';
      if (v.cur) { const g = v.cur - v.pre, s = g < lo - 0.5 ? 1 : g > hi + 0.5 ? 2 : 0; cur = `<p><b>${t[2]} <bdi>${g >= 0 ? '+' : ''}${fmt(g, 1, l)} kg</bdi></b> <span class="tag" style="background:${[G, '#b8860b', O][s]}">${t[3][s]}</span></p>`; }
      return `<p>${t[0]}</p>` + big(`${fmt(TOT[0], 1, l)} – ${fmt(TOT[1], 1, l)}`, 'kg', '', 't1') + `<p>${t[1]}</p>${cur}<p>${t[4]}</p>`;
    }
  },
  rein: {
    fields: ['sex', 'age', 'creat', 'unit', 'weight'], refs: ['inker', 'kdigo'],
    how: {
      fr: 'Débit de filtration glomérulaire estimé (DFGe) par l’équation CKD-EPI 2021 sans critère ethnique : 142 × min(Scr/κ ; 1)^α × max(Scr/κ ; 1)^−1,200 × 0,9938^âge × 1,012 (femme), avec κ = 0,7 (femme) ou 0,9 (homme) et α = −0,241 (femme) ou −0,302 (homme), créatinine en mg/dL (µmol/L ÷ 88,4). Stades KDIGO 2024 : G1 ≥ 90 ; G2 60–89 ; G3a 45–59 ; G3b 30–44 ; G4 15–29 ; G5 < 15 mL/min/1,73 m².',
      ar: 'معدل الترشيح الكبيبي المقدَّر بمعادلة CKD-EPI 2021 دون معيار عرقي: 142 × min(Scr/κ ; 1)^α × max(Scr/κ ; 1)^−1.200 × 0.9938^العمر × 1.012 (امرأة)، حيث κ = 0.7 (امرأة) أو 0.9 (رجل) وα = −0.241 (امرأة) أو −0.302 (رجل)، والكرياتينين بـ mg/dL (µmol/L ÷ 88.4). مراحل KDIGO 2024: G1 ≥ 90؛ G2 من 60 إلى 89؛ G3a من 45 إلى 59؛ G3b من 30 إلى 44؛ G4 من 15 إلى 29؛ G5 أقل من 15 مل/د/1.73 م².',
      en: 'Estimated glomerular filtration rate (eGFR) with the race-free 2021 CKD-EPI equation: 142 × min(Scr/κ, 1)^α × max(Scr/κ, 1)^−1.200 × 0.9938^age × 1.012 (female), with κ = 0.7 (female) or 0.9 (male) and α = −0.241 (female) or −0.302 (male), creatinine in mg/dL (µmol/L ÷ 88.4). KDIGO 2024 stages: G1 ≥ 90; G2 60–89; G3a 45–59; G3b 30–44; G4 15–29; G5 < 15 mL/min/1.73 m².'
    },
    run: (v, l) => {
      const scr = v.unit === 'umol' ? v.creat / 88.4 : v.creat;
      if (scr > 20 || scr < 0.1) return `<p class="err">${S[l].invalid}</p>`;
      const f = v.sex === 'F', k = f ? 0.7 : 0.9, a = f ? -0.241 : -0.302;
      const g = 142 * Math.min(scr / k, 1) ** a * Math.max(scr / k, 1) ** -1.2 * 0.9938 ** v.age * (f ? 1.012 : 1);
      const st = g >= 90 ? 0 : g >= 60 ? 1 : g >= 45 ? 2 : g >= 30 ? 3 : g >= 15 ? 4 : 5, code = ['G1', 'G2', 'G3a', 'G3b', 'G4', 'G5'][st];
      const D = { fr: ['Normal ou élevé', 'Légèrement diminué', 'Diminution légère à modérée', 'Diminution modérée à sévère', 'Sévèrement diminué', 'Insuffisance rénale terminale'], ar: ['طبيعي أو مرتفع', 'انخفاض طفيف', 'انخفاض طفيف إلى متوسط', 'انخفاض متوسط إلى شديد', 'انخفاض شديد', 'فشل كلوي نهائي'], en: ['Normal or high', 'Mildly decreased', 'Mildly to moderately decreased', 'Moderately to severely decreased', 'Severely decreased', 'Kidney failure'] }[l];
      const pg = 0.8 * v.weight, mx = 1.3 * v.weight;
      const t = { fr: [`Stade ${code} : ${D[st]}`, st < 2 ? 'Aux stades G1 et G2, on ne parle de maladie rénale chronique qu’en présence d’autres signes d’atteinte rénale (albumine dans les urines, anomalies à l’échographie…) persistant plus de 3 mois.' : '',
          st >= 2 ? `Repère KDIGO 2024 pour les stades G3 à G5 sans dialyse : environ 0,8 g de protéines par kg et par jour, soit près de ${fmt(pg, 0, l)} g par jour pour ${fmt(v.weight, 0, l)} kg.` : `Repère KDIGO 2024 : en cas de maladie rénale à risque de progression, éviter de dépasser 1,3 g de protéines par kg et par jour, soit ${fmt(mx, 0, l)} g par jour pour ${fmt(v.weight, 0, l)} kg.`,
          'Un seul dosage ne suffit pas pour poser un diagnostic. Ce calcul ne convient pas en dialyse, pendant la grossesse, chez l’enfant, ni en cas de masse musculaire très faible ou très élevée. Le régime rénal (protéines, sel, potassium, phosphore) doit être personnalisé avec votre néphrologue et votre diététicien.'],
        ar: [`المرحلة ${code}: ${D[st]}`, st < 2 ? 'في المرحلتين G1 وG2، لا نتحدث عن مرض كلوي مزمن إلا بوجود علامات أخرى لإصابة الكلى (ألبومين في البول، تغيرات في الفحص بالصدى…) تستمر أكثر من 3 أشهر.' : '',
          st >= 2 ? `مرجع KDIGO 2024 للمراحل من G3 إلى G5 دون غسيل: حوالي 0.8 غ من البروتين لكل كغ يوميًا، أي قرابة ${fmt(pg, 0, l)} غ يوميًا لوزن ${fmt(v.weight, 0, l)} كغ.` : `مرجع KDIGO 2024: في حالة مرض كلوي معرَّض للتطور، تجنّب تجاوز 1.3 غ من البروتين لكل كغ يوميًا، أي ${fmt(mx, 0, l)} غ يوميًا لوزن ${fmt(v.weight, 0, l)} كغ.`,
          'تحليل واحد لا يكفي للتشخيص. لا يصلح هذا الحساب أثناء الغسيل الكلوي أو الحمل أو لدى الأطفال، ولا في حالة كتلة عضلية ضعيفة جدًا أو مرتفعة جدًا. يجب تكييف الحمية الكلوية (البروتين، الملح، البوتاسيوم، الفوسفور) مع طبيب الكلى وأخصائي التغذية.'],
        en: [`Stage ${code}: ${D[st]}`, st < 2 ? 'At stages G1 and G2, chronic kidney disease is only diagnosed with other signs of kidney damage (albumin in the urine, imaging changes…) lasting more than 3 months.' : '',
          st >= 2 ? `KDIGO 2024 guide for stages G3 to G5 not on dialysis: about 0.8 g of protein per kg per day, close to ${fmt(pg, 0, l)} g a day for ${fmt(v.weight, 0, l)} kg.` : `KDIGO 2024 guide: with kidney disease at risk of progression, avoid more than 1.3 g of protein per kg per day, that is ${fmt(mx, 0, l)} g a day for ${fmt(v.weight, 0, l)} kg.`,
          'A single test is not enough for a diagnosis. This calculation is not suitable on dialysis, in pregnancy, for children, or with very low or very high muscle mass. A kidney diet (protein, salt, potassium, phosphorus) must be tailored with your nephrologist and dietitian.'] }[l];
      const unit = { fr: 'mL/min/1,73 m²', ar: 'مل/د/1.73 م²', en: 'mL/min/1.73 m²' }[l];
      return big(fmt(g, 0, l), unit, t[0], ['t1', 't1', 't2', 't3', 't4', 't5'][st]) + scale(Math.min(g, 120), 0, 120, [[15, Rd, 'G5'], [30, O, 'G4'], [45, Y, 'G3b'], [60, '#d9c43a', 'G3a'], [90, '#7cbf6a', 'G2'], [120, G, 'G1']]) + P(t.slice(1));
    }
  },
  sel: {
    fields: ['amount', 'amountUnit', 'portions'], refs: ['whoSalt', 'whoSodium'],
    how: {
      fr: 'Sel (g) = sodium (mg) × 2,5 ÷ 1000. L’OMS recommande moins de 5 g de sel par jour, soit moins de 2 000 mg de sodium (un peu moins d’une cuillère à café). Le calcul indique la part de cette limite apportée par l’aliment.',
      ar: 'الملح (غ) = الصوديوم (ملغ) × 2.5 ÷ 1000. توصي منظمة الصحة العالمية بأقل من 5 غ من الملح يوميًا، أي أقل من 2000 ملغ من الصوديوم (أقل بقليل من ملعقة صغيرة). يبيّن الحساب نسبة هذا الحد التي يوفرها الطعام.',
      en: 'Salt (g) = sodium (mg) × 2.5 ÷ 1000. WHO recommends under 5 g of salt a day, that is under 2,000 mg of sodium (just under a teaspoon). The result shows what share of that limit the food provides.'
    },
    run: (v, l) => {
      const salt = (v.amountUnit === 'na' ? v.amount * 2.5 / 1000 : v.amount) * v.portions, pc = salt / 5 * 100, c = pc < 25 ? 't1' : pc < 50 ? 't2' : pc < 100 ? 't3' : 't5';
      const t = { fr: ['g de sel', `soit ${fmt(pc, 0, l)} % de la limite quotidienne de l’OMS`, `Cela représente ${fmt(salt * 400, 0, l)} mg de sodium. Sources cachées fréquentes : pain, olives, fromages, charcuterie, bouillons cubes, conserves et plats préparés. En cas d’hypertension ou de maladie rénale, votre limite peut être plus basse.`],
        ar: ['غ من الملح', `أي ${fmt(pc, 0, l)}% من الحد اليومي لمنظمة الصحة العالمية`, `وهذا يعادل ${fmt(salt * 400, 0, l)} ملغ من الصوديوم. مصادر خفية شائعة: الخبز، الزيتون، الأجبان، اللحوم المصنعة، مكعبات المرق، المعلبات والأطباق الجاهزة. في حالة ارتفاع ضغط الدم أو مرض الكلى، قد يكون حدك أقل.`],
        en: ['g of salt', `that is ${fmt(pc, 0, l)}% of the WHO daily limit`, `That is ${fmt(salt * 400, 0, l)} mg of sodium. Common hidden sources: bread, olives, cheese, cured meats, stock cubes, canned and ready meals. With high blood pressure or kidney disease, your limit may be lower.`] }[l];
      return big(fmt(salt, 2, l), t[0], t[1], c) + scale(Math.min(pc, 150), 0, 150, [[25, G, ''], [50, Y, ''], [100, O, ''], [150, Rd, '']]) + P([t[2]]);
    }
  }
};

/* ---------- Rendu ---------- */
const field = (key, t) => {
  const d = F[key], lab = esc(t.f[key]);
  if (d.type === 'sel') return `<label>${lab}<select name="${key}">${d.opts(t).map(([v, x]) => `<option value="${esc(v)}">${esc(x)}</option>`).join('')}</select></label>`;
  return `<label>${lab}<input name="${key}" type="text" inputmode="decimal" autocomplete="off" ${d.opt ? '' : 'required'}${key === 'kcal' && lastKcal ? ` value="${lastKcal}"` : ''}></label>`;
};

function view(id, lang, tool) {
  const def = T[id], t = S[lang];
  if (!def || !tool) return null;
  const title = esc(tool.title[lang] ?? tool.title.fr), desc = tool.desc ? esc(tool.desc[lang] ?? tool.desc.fr) : '';
  return `<section class="wrap"><div class="calc">
    <a class="back" href="#outils">${lang === 'ar' ? '→' : '←'} ${esc(t.back)}</a>
    <h1>${title}</h1><p class="lead">${desc}</p>
    <div class="two">
      <form id="tool" data-id="${esc(id)}" novalidate>${def.fields.map(k => field(k, t)).join('')}<button class="btn a" type="submit">${esc(t.calc)}</button></form>
      <div class="res" id="res" aria-live="polite"><h2>${esc(t.result)}</h2><p class="mut">${esc(t.fill)}</p></div>
    </div>
    <div class="how"><h3>${esc(t.how)}</h3><p>${esc(def.how[lang])}</p></div>
    <p class="disc">${esc(t.disclaimer)} <a href="#contact">${esc(t.rdv)}</a></p>
    <div class="refs"><h3>${esc(t.refs)}</h3><ol>${def.refs.map(r => `<li>${esc(R[r])}${ORIG.has(r) ? ` <i>(${esc(t.orig)})</i>` : ''}</li>`).join('')}</ol></div>
  </div></section>`;
}

// Lit et vérifie les champs, puis affiche le résultat de l'outil.
function compute(id, values, lang) {
  const def = T[id], v = {};
  for (const k of def.fields) {
    const d = F[k], raw = values[k];
    if (d.type === 'sel') { v[k] = /^\d+$/.test(raw) ? +raw : raw; continue; }
    const s = String(raw ?? '').trim().replace(',', '.');
    if (s === '' && d.opt) { v[k] = null; continue; }
    const n = Number(s);
    if (s === '' || !isFinite(n) || n < d.min || n > d.max) return { bad: k };
    v[k] = n;
  }
  return { html: def.run(v, lang) };
}

function bind(lang) {
  const form = document.getElementById('tool');
  if (!form) return;
  const id = form.dataset.id, def = T[id], t = S[lang], out = document.getElementById('res');
  form.addEventListener('submit', e => {
    e.preventDefault();
    const vals = {}; def.fields.forEach(k => { vals[k] = form.elements[k].value; form.elements[k].removeAttribute('aria-invalid'); });
    const r = compute(id, vals, lang);
    if (r.bad) form.elements[r.bad].setAttribute('aria-invalid', 'true');
    out.innerHTML = `<h2>${esc(t.result)}</h2>` + (r.bad ? `<p class="err">${esc(t.invalid)}</p>` : r.html);
  });
}

return { view, bind, compute, ids: Object.keys(T) };
})();
