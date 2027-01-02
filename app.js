/* Persistencia · parte actualizable. Sin nombres ni datos personales: este archivo es público. */
var window_ = typeof window !== 'undefined' ? window : {};
window_.APP_V = 11;
(function () {
'use strict';
const END = '2027-09-26', TARGET = 7.5;
const DL = ['lunes','martes','miércoles','jueves','viernes','sábado','domingo'];
const MESES = ['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'];
const KEYWORDS = {
  skip:'salir|organizar', clazz:'clase|presencial', work:'curro|turno|trabajo',
  train:'gym|gimnasio|entreno|entrenamiento|rodaje|carrera|correr|natacion|nadar|cardio|dominadas|fisicas',
  test:'test|simulacro|simulacros|examen', study:'tema|temas|psicos|psicotecnicos|rep|repaso|estudio|estudiar|esquema'
};
const WORDS = {
  soft:['Oye, ¿lo has hecho?','¿Llevas el test de hoy?','El 7,5 no se saca solo.'],
  mid:['Oye, ¿LO HAS HECHO?','La tarde se va y el test sigue ahí.','Cada día que saltas es un punto que regalas.'],
  hard:['¿Lo has hecho? No. Pues ahora.','O haces el test o hoy es un fallo.','Luego no digas que te faltó nota. Siéntate.'],
  pinTitle:'Te faltan {n} exámenes hoy', pinText:'No se va hasta que los hagas.', nagText:'Faltan {n} exámenes obligatorios.',
  alarmTitle:'¿LO HAS HECHO?', alarmText:'Te faltan {n} exámenes. El 26 de septiembre no espera.',
  failTitle:'Has fallado', failText:'Ayer se quedó sin hacer. Hoy se cumple.',
  extraTitle:'¿Has hecho algún InnoTest o personalizado?', extraText:'Extra: suma, pero no sustituye a los obligatorios.',
  gymText:'Hoy toca {s}.'
};

/* ---------- fechas ---------- */
const pad = n => String(n).padStart(2, '0');
const iso = d => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
const date = s => new Date(+s.slice(0, 4), +s.slice(5, 7) - 1, +s.slice(8, 10), 12);
const add = (s, n) => { const d = date(s); d.setDate(d.getDate() + n); return iso(d); };
const dow = s => (date(s).getDay() + 6) % 7;
const monday = s => add(s, -dow(s));
const diff = (a, b) => Math.round((date(b) - date(a)) / 864e5);
const hm = m => Math.floor(m / 60) + ':' + pad(m % 60);
const hours = m => Math.floor(m / 60) + ' h ' + pad(Math.round(m % 60));
const nice = s => DL[dow(s)] + ' ' + date(s).getDate() + ' de ' + MESES[date(s).getMonth()];
const short = s => date(s).getDate() + '/' + (date(s).getMonth() + 1);
const fmt = n => n == null ? '–' : n.toFixed(2).replace('.', ',');

/* Una frase distinta cada día hasta el 26 de septiembre. */
const PHRASES = `Hoy empieza la cuenta atrás. Machete.
El uniforme se gana los días normales.
No necesitas ganas, necesitas sentarte.
Un test más es un rival menos.
Tu placa se está fabricando hoy.
Empieza. Lo demás viene solo.
Cada tema cerrado es terreno ganado.
El 7,5 se construye a ladrillos.
Hoy nadie te regala nada. Cógelo tú.
Tu yo de septiembre te está mirando.
Poco y todos los días gana a mucho y nunca.
La pereza no aprueba oposiciones.
Siéntate como si ya fueras policía: cumpliendo.
Hoy se suma. Siempre se suma.
El que sigue, llega.
No estudias por hoy, estudias por tu vida.
Fallar en casa sale gratis. Falla y aprende.
Una hora limpia vale más que tres distraídas.
El móvil puede esperar. Tu plaza no.
Machete al temario, sin pensarlo dos veces.
Cada error repasado ya no te caza.
La disciplina es cumplir sin público.
Hoy toca ser mejor que ayer por poco.
No mires la montaña, mira el siguiente paso.
El cansancio pasa. El apto se queda.
Tú puedes con 50 preguntas. Dale.
La plaza tiene nombre. Ponle el tuyo.
Quien repasa, remata.
Constancia: tu arma reglamentaria.
Hoy también. Sobre todo hoy.
Los días flojos son los que marcan la diferencia.
Un día cumplido no lo borra nadie.
Estudia ahora y celebra luego.
No te compares: supérate.
El temario no se asusta. Tú tampoco.
Abre el tema y entra sin llamar.
Aquí se viene a aprobar.
Lo difícil de hoy será lo fácil de junio.
Tu futuro agradece este rato.
Sin excusas: un test y a por el siguiente.
Cada punto cuenta. Ve a por él.
El esfuerzo callado hace ruido el día del examen.
Hoy vas sumando galones.
Cumple primero, descansa después.
La nota sube cuando tú no bajas.
Te preparas para proteger. Empieza por tu plan.
Una pregunta bien aprendida puede ser tu plaza.
Si hoy cuesta, hoy vale doble.
El éxito es aburrido: repetir y repetir.
Firme. Que esto va en serio.
No hace falta perfecto, hace falta hecho.
El examen premia al pesado. Sé pesado.
Gana la mañana y ganas el día.
Aunque sea tarde, todavía es hoy.
Tu rival está dudando. Tú no.
A machete: tema, test, repaso.
Lo que hoy repasas, mañana lo disparas.
Cada día delante del tema eres más peligroso.
Has elegido ser policía. Demuéstralo en silencio.
El sillón no da plazas.
Un paso firme y otro más.
Hoy construyes confianza.
Lo vas a agradecer a las diez de la noche.
No rompas la cadena.
Tu nota media escucha lo que haces hoy.
Se oposita con la cabeza y con el culo en la silla.
Entrena la mente como entrenas el cuerpo.
Quien quiere la placa, madruga por ella.
Un fallo es una pista, no una sentencia.
Aprieta ahora, que septiembre no avisa.
La suerte le llega al que lleva diez repasos.
Hoy no negocias contigo.
Menos pensarlo, más hacerlo.
Cada tema dominado te quita miedo.
Vas en serio, y se nota.
Respira, enfoca, ejecuta.
El premio es toda una vida de lo tuyo.
La meta no se mueve. Tú sí.
Con calma, pero sin parar.
Las dudas de hoy, resueltas hoy.
Eres lo que repites.
El que repite, se sabe el BOE de memoria.
Otro día, otro golpe al temario.
Nadie dijo fácil. Dijeron posible.
Empuja. Aunque sea un poco.
Hazlo por el día de la jura.
Tu compromiso no depende del humor.
La racha se cuida como el uniforme.
Cabeza fría y bolígrafo caliente.
Hoy entrenas para no temblar ese día.
La plaza se pelea tema a tema.
Aunque no se vea, estás avanzando.
Quien aguanta, gana.
El test de hoy es un ensayo de tu gran día.
Sé el opositor que te daría miedo.
No pares ahora que ya rueda.
Una sesión más y estás más cerca.
Tu objetivo no entiende de lunes.
Los minutos sueltos también aprueban.
Lo que empiezas, lo acabas.
Ponte serio diez minutos y verás.
Hoy vuelves a elegir ser policía.
El apto se entrena, el 7,5 también.
Nada de medias tintas: completo.
Sigue. El que abandona te deja su hueco.
Orden, método y machete.
Cada noche cumplida duermes mejor.
La mejora pequeña, repetida, es enorme.
No esperes inspiración: ficha y al tajo.
Tu familia verá el resultado. Tú haces el trabajo.
Hoy, aunque nadie mire.
La cima está hecha de días como este.
Te estás convirtiendo en alguien que cumple.
Menos excusas que preguntas en blanco.
Vas a llegar si no dejas de ir.
Un tema a la vez y el mundo es tuyo.
El miedo al examen se cura con tests.
Suda el temario.
Ese 7,5 tiene que caer.
Hoy se gana la batalla pequeña.
Eres más cabezón que el temario.
La constancia pega más fuerte que el talento.
Enciende el modo opositor.
Repasar no es volver atrás, es asegurar.
Cada intento te afina.
Un poco de sacrificio, mucha vida después.
Ya has llegado más lejos que quien no empezó.
Ni un día en blanco sin motivo.
La puerta de la academia se abre estudiando.
Hoy dejas huella en el calendario.
Haz que este punto sea verde.
Que no te lo cuenten: apruébalo.
El trabajo bien hecho empieza antes de la placa.
Primero la obligación. Siempre.
Tu nivel de hoy es el suelo de mañana.
No hay atajos, hay constancia.
Lee despacio, responde seguro.
El detalle que hoy miras, mañana puntúa.
Dale sentido al día: súmale un test.
Aunque el turno canse, tú decides.
Poco sueño, poco tiempo, mucho corazón: algo cae.
Hoy tu mejor versión, aunque sea corta.
No te rindas en un día malo.
Cada bloque de estudio es una patrulla ganada.
Quieres la plaza: compórtate como quien la quiere.
Cierra bocas estudiando.
La motivación arranca, la costumbre termina.
Tu cabeza puede más de lo que se queja.
Esto se gana por insistencia.
Machete fino: fallos fuera.
Una semana fuerte empieza por hoy.
El que sabe sus fallos ya va por delante.
Vuelve al esquema y domina el terreno.
Sin prisa no; sin pausa, seguro.
Haz hoy lo que otros dejan para mañana.
No cuentes solo los días: haz que cuenten.
La placa no pesa nada comparada con las ganas.
Ahora estudia; ya habrá tiempo de presumir.
Que tu yo de ayer quede atrás.
Entra, estudia, sal más fuerte.
Cada acierto es una bala en la recámara.
El objetivo es claro: aprobar. El camino: hoy.
Un opositor constante es imparable.
La duda se va cuando empieza el test.
Si fuera fácil, sobrarían plazas.
Tu historia se escribe con días repetidos.
Aguanta el tirón.
Ese tema que evitas es el que te hará crecer.
Atácalo por donde más duele: los fallos.
El calor, el frío y el sueño no corrigen exámenes.
Hoy te ganas el descanso.
Sigue sumando, que el total impresiona.
La paciencia también es disciplina.
Hazlo simple: abrir, leer, responder.
Que la nota hable por ti.
Cuando dudes, estudia cinco minutos.
Estás a un test de sentirte mejor.
La mente fuerte repite sin quejarse.
Ni milagros ni magia: horas.
El cuerpo se prepara, la cabeza también.
Honra el plan que tú mismo pusiste.
Cada día cumplido es una promesa cobrada.
Mira lo que llevas, no solo lo que falta.
No te frenes: vas lanzado.
Apunta alto. El 7,5 es el mínimo de tu orgullo.
Ser policía empieza siendo responsable hoy.
Un verde más en el camino.
Hoy se estudia aunque no apetezca.
El examen llega para todos; preparado, para pocos.
Tu ventaja es no saltarte hoy.
Concéntrate: un tema, cero distracciones.
Quien domina su tiempo, domina el temario.
Sangre fría, temario caliente.
La recompensa está al final del pasillo.
Sigue picando piedra.
Las leyes entran por insistencia.
Cuesta arriba se hacen las piernas.
No hay día pequeño si sumas.
Cumplir hoy es respetarte.
Ya estás en camino: no te bajes.
Vas a mirar atrás y flipar.
El esfuerzo de hoy no caduca.
Confía en el proceso y aliméntalo.
Remata la jornada como se debe.
Un buen policía no deja nada a medias.
Ojos en el objetivo, manos en el tema.
Lo mejor de tu año está por llegar.
Cada repaso ata un cabo.
Afina, que ya sabes mucho.
Ahora es cuando se separan los que van en serio.
No bajes el ritmo, súbele el foco.
Sé tu propio instructor: exige.
Hoy sin drama: se hace y punto.
El sueño se cumple despierto.
Treinta minutos ahora valen oro.
Haz que merezca la pena el cansancio.
Tu mejor marca está por salir.
Sigue siendo el que no falla.
El temario es finito. Tus ganas, no.
Lo que hoy parece mucho, mañana lo tendrás.
La calma del examen se fabrica ahora.
Un día más fuerte que tus excusas.
A por ello, sin mirar el reloj.
Llevas meta, llevas plan, lleva tú el paso.
El que entrena repasos no improvisa.
Aún queda partido: juégalo entero.
Más cerca que ayer. Siempre.
Tu placa premia la terquedad.
Nada te define más que volver a intentarlo.
Quédate un poco más: ahí está la diferencia.
Haz limpio el test y sucio el temario de apuntes.
Fuerte de cabeza, firme de piernas.
Esto va de aguantar bonito.
Hoy se trabaja el orgullo de mañana.
Que septiembre te pille sobrado.
Puedes. Y además lo estás haciendo.
No aflojes en la curva.
Se nota quien ha repetido: que se te note.
Cada jornada cuenta como una prueba superada.
Trabaja callado, aprueba fuerte.
Ve a por el verde de hoy.
La meta se acerca, tú también.
Tu constancia ya es una victoria.
Un último esfuerzo diario, cada día.
Lo estás construyendo. No lo sueltes.
Domina lo básico y lo demás cae.
Simulacro a simulacro, sin miedo.
Quien llega preparado, disfruta el examen.
Aprovecha hoy: no vuelve.
Sigue firme, que ya se huele.
La disciplina de hoy es tu libertad de mañana.
Estudia como si la plaza fuera hoy.
Pule los fallos: brillan en la nota.
Vas a por la tuya, sin pedir permiso.
Queda menos y sabes más.
Que nada te saque del carril.
El tramo final se prepara antes del final.
Serenidad y a rematar.
Cada tema repasado es tranquilidad en el bolsillo.
No inventes: haz lo que te ha traído hasta aquí.
Cuida el sueño, cumple el plan, gana el día.
Ya no eres el que empezó.
Confía: las horas están ahí.
Fino, frío y constante.
Lo tienes más cerca de lo que crees.
Último empujón, el mismo de siempre.
Vas armado de repasos.
La cabeza alta: has trabajado.
Aprieta los dientes y sonríe.
El hábito ya juega a tu favor.
Hoy rematas, no empiezas de cero.
Sigue así hasta el final.
Estás listo para lo que viene, y hoy un poco más.
Lo duro ya lo has hecho muchas veces.
Entra en la recta final pisando fuerte.
Que no quede nada por repasar hoy.
El examen se acerca: tú ya vienes entrenado.
Mantén el pulso. Queda muy poco.
Repasa lo tuyo y descansa con orgullo.`.split('\n');
const LAST = {0: 'Hoy es el día. Respira, confía y a por tu plaza.', 1: 'Mañana es tuyo. Hoy, repaso suave y a dormir.', 2: 'Dos días. No te midas: confía.',
  3: 'Tres días. Calma y repaso de tus fallos.', 4: 'Cuatro días. Ya está hecho lo gordo.', 5: 'Cinco días. Esquemas, fallos y cabeza fría.', 6: 'Seis días. Nada nuevo, todo firme.', 7: 'Última semana. Has llegado. Remátalo.'};
const daysLeft = d => Math.max(0, diff(d, END));
function phrase(d) {
  const n = daysLeft(d), i = diff('2026-12-29', d) % PHRASES.length;
  return LAST[n] || PHRASES[(i + PHRASES.length) % PHRASES.length];
}

/* ---------- reglas de tests ---------- */
function fresh(today) {
  return {v: 1, start: today, exams: [], study: [], topics: {}, timer: null, diary: {},
    cfg: {studyEvery: 120, studyMin: 120, general: 70, topicMin: 1, wake: 540, hard: 1200, sleep: 1425, testApp: '', usual: {M: [600, 870], T: [960, 1260]}},
    shifts: {}, custom: {}, manual: {week: '', topics: ''}, quota: {}, moved: {}, extra: {}, failShown: '',
    gym: {weeks: {}, log: {}, sets: {}, kg: {}, choice: {}, pulls: [], runs: []}};
}
const rest = d => d === '2026-12-30' || d === '2026-12-31' || d.slice(5) === '12-25' || d.slice(5) === '01-01';
const isOff = (S, d) => rest(d) || !!S.moved[d];
function topicsIn(title) {
  const out = [], re = /temas?\s*((?:\d{1,2}(?:\s*(?:,|y|e|-|al|a)\s*)?)+)/g;
  const t = String(title).toLowerCase().replace(/–/g, '-');
  let m;
  while ((m = re.exec(t))) {
    const nums = (m[1].match(/\d{1,2}/g) || []).map(Number);
    if (nums.length === 2 && /(-|\bal\b|\ba\b)/.test(m[1]) && nums[1] >= nums[0] && nums[1] - nums[0] <= 12) {
      for (let i = nums[0]; i <= nums[1]; i++) out.push(i);
    } else out.push(...nums);
  }
  return [...new Set(out)].filter(n => n >= 1 && n <= 45);
}
function kind(title) {
  const t = String(title).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  const has = w => new RegExp('\\b(' + w + ')\\b').test(t);
  return has(KEYWORDS.skip) ? 'other' : has(KEYWORDS.clazz) ? 'clazz' : has(KEYWORDS.work) ? 'work' :
    has(KEYWORDS.train) ? 'train' : has(KEYWORDS.test) ? 'test' : has(KEYWORDS.study) ? 'study' : 'other';
}
const WEEK_EVENT = /organizar semana|test\s*50|clase\s+eb\s*44/i;
function weekTopics(S, d, events) {
  if (S.manual.week === monday(d)) return topicsIn('temas ' + S.manual.topics);
  const a = monday(d), b = add(a, 6);
  // Solo los eventos con los que organizas tu semana: así no cuentan los de otros calendarios ni un "tema 8" suelto.
  return [...new Set((events || []).filter(e => e.d >= a && e.d <= b && WEEK_EVENT.test(e.t) && !/arrastre/i.test(e.t)).flatMap(e => topicsIn(e.t)))];
}
const topic = (S, n) => S.topics[n] || {};
const testsDone = (S, n, src, before) => (topic(S, n)[src + 'Before'] || 0) +
  S.exams.filter(e => e.src === src && e.tema === n && (!before || e.d < before)).length;
function topicQuota(total, doneBefore, d, min) {
  min = Math.max(1, Math.min(3, min));
  if (total <= 0) return min;
  const need = Math.ceil(Math.max(0, total - doneBefore) / (7 - dow(d)));
  return Math.max(min, Math.min(3, need));
}
function quota(S, d, today, events) {
  let base = S.quota[d];
  if (d >= today || !base) {
    let total = 0, done = 0;
    for (const t of weekTopics(S, d, events)) {
      const n = topic(S, t).plat || 0;
      total += n; done += Math.min(n, testsDone(S, t, 'plat', d));
    }
    base = d < today ? [70, 1] : [S.cfg.general, topicQuota(total, done, d, S.cfg.topicMin)];
  }
  const x = S.extra[d] || [0, 0];
  return {questions: base[0], generals: 1 + x[0], topics: base[1] + x[1], base: base};
}
const isGeneral = (e, q) => e.t === 0 && e.q >= q.questions && e.r;
const isTopic = e => e.t === 1 && e.q >= 50 && e.r;
function owed(S, d, today, events) {
  if (isOff(S, d)) return [0, 0];
  const q = quota(S, d, today, events), day = S.exams.filter(e => e.d === d);
  return [Math.max(0, q.generals - day.filter(e => isGeneral(e, q)).length),
          Math.max(0, q.topics - day.filter(isTopic).length)];
}
const pending = (S, d, today, events) => owed(S, d, today, events).reduce((a, b) => a + b, 0);
function spread(g, t, from, unavailable, already, perDay) {
  const out = [];
  for (let d = from; d <= END && g + t > 0; d = add(d, 1)) {
    if (unavailable(d)) continue;
    let room = perDay - already(d), a = 0, b = 0, turn = true;
    while (room > 0 && g + t > 0) {
      if ((turn && g > 0) || t === 0) { g--; a++; } else { t--; b++; }
      turn = !turn; room--;
    }
    if (a + b) out.push([d, a, b]);
  }
  return g + t ? null : out;
}
function move(S, first, last, target, perDay, today, events) {
  const all = {};
  for (let d = first; d <= last && d <= END; d = add(d, 1)) {
    if (isOff(S, d)) continue;
    const o = owed(S, d, today, events);
    if (o[0] + o[1] === 0) continue;
    const plan = spread(o[0], o[1], target, x => isOff(S, x) || (x >= first && x <= last),
      x => (S.extra[x] || [0, 0]).reduce((a, b) => a + b, 0), perDay);
    if (!plan) break;
    for (const [to, g, t] of plan) {
      const x = S.extra[to] || [0, 0], s = all[to] || [0, 0];
      S.extra[to] = [x[0] + g, x[1] + t];
      all[to] = [s[0] + g, s[1] + t];
    }
    S.moved[d] = plan;
  }
  return Object.keys(all).length ? all : null;
}
function undoMoves(S, today) {
  Object.keys(S.moved).filter(d => d >= today).sort().reverse().forEach(d => {
    for (const [to, g, t] of S.moved[d]) {
      const x = S.extra[to] || [0, 0];
      S.extra[to] = [Math.max(0, x[0] - g), Math.max(0, x[1] - t)];
    }
    delete S.moved[d];
  });
}
const done = (S, d, today, events) => pending(S, d, today, events) === 0;
/* Pedido el 2 de enero de 2027: fuera las pruebas (se queda el test del 4) y lo aplazado. Una sola vez.
   Lo borrado queda guardado en S.backup. Estudio, gimnasio y horarios no se tocan. */
function resetPruebas(S, today) {
  if (S.reset1) return null;
  S.reset1 = true;
  const CUT = Date.parse('2027-01-02T13:10:00+01:00');
  if (S.start > '2027-01-02') return null;
  const four = e => e.s >= 4 && e.s < 5, found = S.exams.some(e => e.id < CUT && four(e));
  if (found) {
    S.backup = S.exams.filter(e => e.id < CUT && !four(e));
    S.exams = S.exams.filter(e => e.id >= CUT || four(e));
  }
  S.moved = {}; S.extra = {}; S.quota = {}; S.start = today; S.failShown = today;
  return found ? 'ok' : S.exams.length ? 'nofound' : null;
}
/* Quitar los exámenes extra que un aplazamiento puso en un día. */
function dropExtra(S, day) {
  delete S.extra[day];
  delete S.quota[day];
  for (const m in S.moved) S.moved[m] = S.moved[m].filter(x => x[0] !== day);
}
function streak(S, today, events) {
  let n = !isOff(S, today) && done(S, today, today, events) ? 1 : 0;
  for (let d = add(today, -1); d >= S.start; d = add(d, -1)) {
    if (isOff(S, d)) continue;
    if (!done(S, d, today, events)) break;
    n++;
  }
  return n;
}
function fails(S, today, events) {
  let row = 0, week = 0;
  for (let d = add(today, -1); d > S.start; d = add(d, -1)) {
    if (isOff(S, d)) continue;
    if (done(S, d, today, events)) break;
    row++;
  }
  for (let i = 1; i <= 7; i++) {
    const d = add(today, -i);
    if (d > S.start && !isOff(S, d) && !done(S, d, today, events)) week++;
  }
  return [row, week];
}
function failMessage(row, week) {
  if (row >= 2) return 'Van ' + row + ' días seguidos fallando. Otra vez a empezar: la racha está a cero. Hoy no hay excusa.';
  if (week >= 3) return 'Te estás fallando demasiado: ' + week + ' fallos en 7 días. Así no llega el apto.';
  if (row === 1) return 'Tío, el último día fallaste. Así no vas a conseguir nada. Hoy se cumple.';
  return null;
}
const mean = l => l.length ? l.reduce((s, e) => s + e.s, 0) / l.length : null;
const average = (S, a, b) => mean(S.exams.filter(e => e.d >= a && e.d <= b));
const advice = a => a < 6.5 ? 'Flojo: vuelve al esquema, repasa tus fallos y repite su test en un par de días.'
  : a < TARGET ? 'Casi: repasa solo los fallos y haz otro test de este tema esta semana.'
  : 'Bien: se mantiene con el general. Dale tiempo a otro tema.';
/* Media que necesitas en los próximos n tests para que la media total llegue a 7,5. */
function needed(S, n) {
  if (!S.exams.length) return null;
  return (TARGET * (S.exams.length + n) - S.exams.reduce((s, e) => s + e.s, 0)) / n;
}
const studyMin = (S, a, b) => S.study.filter(x => x.d >= a && x.d <= b).reduce((s, x) => s + x.min, 0);
const topicMin = (S, n) => S.study.filter(x => x.tema === n).reduce((s, x) => s + x.min, 0);
function shiftOf(S, d) {
  const k = S.shifts[d];
  return k === 'M' || k === 'T' ? S.cfg.usual[k] : k === 'O' ? S.custom[d] : null;
}
/* Lo que necesita el móvil para avisarte aunque no abras la app (45 días). */
/* Estudio del día: un mínimo de horas y 1 h de repaso de cada tema del que hagas test. No cuenta para puntos ni rachas. */
function studyState(S, d) {
  const goal = S.cfg.studyMin || 120, done = studyMin(S, d, d), topics = new Set();
  for (const e of S.exams.filter(x => x.d === d)) {
    if (e.tema > 0) topics.add(e.tema);
    else if (e.t === 1 && S.pick && S.pick.d === d) S.pick.temas.forEach(n => topics.add(n));
  }
  const review = [...topics].map(n => {
    const min = S.study.filter(x => x.d === d && x.tema === n).reduce((a, x) => a + x.min, 0);
    return {tema: n, min: min, left: Math.max(0, 60 - min)};
  });
  const skip = isOff(S, d) || S.studySkip === d;
  return {goal: goal, done: done, review: review, skip: skip, pending: !skip && (done < goal || review.some(r => r.left > 0))};
}
/* Con menos de un 7, recordatorio antes de dormir. */
function bedReview(S, d) {
  const low = S.exams.filter(e => e.d === d && e.s < 7);
  if (!low.length || S.bedDone === d) return '';
  const temas = [...new Set(low.map(e => e.tema).filter(Boolean))];
  return 'Antes de irte a la cama repasa los fallos' + (temas.length ? ' y dale una lectura al ' + (temas.length > 1 ? 'temas ' : 'tema ') + temas.join(', ') : '') + '. Importante.';
}
/* Textos de los avisos según lo que falta hoy. */
function wordsFor(S, today, tests, soft) {
  const st = studyState(S, today), due = st.review.filter(r => r.left > 0).map(r => r.tema);
  const tip = due.length ? 'Repasa ' + (due.length > 1 ? 'los temas ' : 'el tema ') + due.join(', ') + ', mínimo 1 h.' : 'Mínimo ' + st.goal / 60 + ' h de estudio al día.';
  const study = ['Venga, una horita de estudio.', tip, '¿Y el repaso? Siéntate un rato.'];
  const mix = l => soft || !st.pending ? l : tests ? l.concat(study) : study;
  const unchecked = S.exams.some(e => e.d === today && e.t < 2 && !e.r) ? '¿De verdad que has corregido? Repasa los fallos y márcalo.' : '';
  if (soft) return Object.assign({}, WORDS, {nagText: unchecked || WORDS.nagText, pinText: unchecked || WORDS.pinText,
    studyTitle: 'Un rato de teoría', studyText: due.length ? tip : 'Te quedan ' + hours(Math.max(0, st.goal - st.done)) + ' de estudio hoy.',
    bedTitle: 'Antes de dormir'});
  return Object.assign({}, WORDS, {soft: mix(WORDS.soft), mid: mix(WORDS.mid), hard: mix(WORDS.hard),
    pinTitle: 'Pendiente hoy: {n}', pinText: st.pending ? tip : WORDS.pinText, nagText: 'Pendiente hoy: {n}. ' + (st.pending ? tip : 'Tests obligatorios.'),
    alarmText: 'Te quedan cosas por hacer hoy. El 26 de septiembre no espera.'});
}
/* Horas del aviso de teoría: cada cierto rato entre las 10:00 y las 21:00. */
const studyTimes = every => Array.from({length: Math.floor(11 * 60 / every) + 1}, (_, i) => 10 * 60 + i * every);
// soft: el APK sabe avisar de la teoría aparte, sin pantalla completa.
function buildPlan(S, today, events, gymNames, soft) {
  const days = {};
  for (let i = 0; i <= 45; i++) {
    const d = add(today, i);
    if (d > END) break;
    const w = monday(d), week = S.gym.weeks[w] || {};
    const gym = Object.keys(week).filter(t => week[t] === dow(d) && !S.gym.log[w + '|' + t]).map(t => (gymNames || {})[t] || t).join(' y ');
    days[d] = {p: pending(S, d, today, events) + (soft ? 0 : d === today ? +studyState(S, d).pending : +!isOff(S, d)),
      study: d === today ? studyState(S, d).pending : !isOff(S, d), review: d === today ? bedReview(S, d) : '', off: isOff(S, d), free: S.shifts[d] === 'L', shift: shiftOf(S, d) || null,
      x: S.exams.some(e => e.d === d && e.t === 2), gym: gym,
      label: rest(d) ? 'Hoy se descansa' : S.moved[d] ? 'Hoy aplazado' : ''};
  }
  const f = fails(S, today, events);
  if (days[today]) days[today].fail = pending(S, today, today, events) ? failMessage(f[0] + 1, f[1] + 1) || WORDS.failText : 'Ayer no llegaste a tus horas de estudio. Hoy, a por ellas.';
  return {wake: S.cfg.wake, hard: S.cfg.hard, sleep: S.cfg.sleep, testApp: S.cfg.testApp, start: S.start, end: END,
    def: (soft ? 1 : 2) + S.cfg.topicMin, studyAt: studyTimes(S.cfg.studyEvery || 120), bed: 22 * 60 + 30, streak: streak(S, today, events), words: wordsFor(S, today, pending(S, today, today, events), soft), keywords: KEYWORDS, days: days};
}
const R = {bedReview, studyState, wordsFor, resetPruebas, dropExtra, PHRASES, phrase, daysLeft, END, iso, add, monday, rest, topicsIn, kind, fresh, quota, owed, pending, spread, move, undoMoves, streak, fails, failMessage, advice, needed, buildPlan, topicQuota, weekTopics, isOff, shiftOf, testsDone, studyMin, topicMin};
if (typeof module !== 'undefined') { module.exports = R; return; }

/* ---------- pantalla: base ---------- */
const N = window.N;
const T = () => iso(new Date());
let S, events = [], view = 'home', tab = 0;
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const st = () => JSON.parse(N.status());
const cls = s => s >= TARGET ? 'ok' : s >= 6.5 ? 'am' : 'red';
const tone = s => s >= TARGET ? '#3ddc84' : s >= 6.5 ? '#ffb648' : '#ef4444';

function load() {
  let raw = null;
  try { raw = JSON.parse(N.load()); } catch (e) {}
  S = raw && raw.exams ? Object.assign(fresh(T()), raw) : fresh(T());
  S.cfg = Object.assign(fresh(T()).cfg, S.cfg);
  S.gym = Object.assign(fresh(T()).gym, S.gym);
  events = JSON.parse(N.events(monday(T()), 60));
}
function save() {
  const d = T();
  for (let i = 0; i < 2; i++) { const day = add(d, i); S.quota[day] = quota(S, day, d, events).base; }
  N.save(JSON.stringify(S));
  N.setPlan(JSON.stringify(buildPlan(S, d, events, gymNames(), !!(N.soft && N.soft()))));
}
function changed() { save(); render(); }

const css = `
:root{--bg:#0c0d12;--card:#171922;--line:#262a38;--tx:#f4f5f8;--so:#8d93a6;--ac:#ff5a36;--ok:#3ddc84;--am:#ffb648;--red:#ef4444}
*{box-sizing:border-box;margin:0;-webkit-tap-highlight-color:transparent}
body{background:var(--bg);color:var(--tx);font:15px/1.45 system-ui,sans-serif;padding:14px 14px 160px}
body.study{--ac:#7c9cff}body.gym{--ac:#f2c14e}
h1{font-size:26px;letter-spacing:-.5px;flex:1}h2{font-size:16px;margin-bottom:6px}
.so{color:var(--so);font-size:13px}.ok{color:var(--ok)}.am{color:var(--am)}.red{color:var(--red)}.ac{color:var(--ac)}
.card{background:var(--card);border:1px solid var(--line);border-radius:18px;padding:15px;margin-top:12px}
.big{font-size:48px;font-weight:800;line-height:1.05;letter-spacing:-2px}
.door{display:flex;gap:14px;align-items:center;text-align:left;border-left:5px solid var(--c);background:var(--card);padding:18px}
.door i{font-style:normal;font-size:32px}.door b{display:block;font-size:20px}
button{display:block;width:100%;border:0;border-radius:13px;padding:13px;margin-top:10px;background:#2a2e3d;color:var(--tx);font:600 15px system-ui,sans-serif}
button.p{background:var(--ac);color:#10080a}button.sm{width:auto;padding:8px 12px;font-size:13px;margin:0}
input,textarea,select{width:100%;background:#0f1118;border:1px solid var(--line);border-radius:11px;color:var(--tx);padding:12px;margin-top:8px;font:16px system-ui,sans-serif}
label{display:flex;gap:8px;margin-top:10px;align-items:center}label input{width:auto;margin:0}
.seg{display:flex;background:#0f1118;border-radius:13px;padding:3px;margin-top:10px}.seg button{margin:0;background:none;color:var(--so);padding:9px 2px;font-size:14px}.seg button.on{background:var(--ac);color:#10080a}
.row{display:flex;justify-content:space-between;gap:10px;align-items:center}.wrap{display:flex;gap:8px;flex-wrap:wrap;margin-top:8px}.wrap>*{flex:1}
.bar{height:10px;background:#0f1118;border-radius:8px;overflow:hidden;margin-top:6px}.bar div{height:100%;background:var(--ac)}
nav{position:fixed;left:0;right:0;bottom:0;display:flex;background:#12131a;border-top:1px solid var(--line);padding:6px 4px 10px}
nav button{margin:0;background:none;color:var(--so);font-size:12px;padding:10px 0}nav button.on{color:var(--ac)}
.grid{display:grid;grid-template-columns:repeat(7,1fr);gap:6px;margin-top:8px}
.dot{aspect-ratio:1;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:12px}
.temas{display:grid;grid-template-columns:repeat(5,1fr);gap:7px;margin-top:10px}
.temas button{margin:0;padding:8px 0;aspect-ratio:1;font-size:17px;border:2px solid transparent}.temas small{display:block;font-size:11px;font-weight:400}
.set{width:44px;height:44px;border-radius:50%;padding:0;margin:8px 6px 0 0;display:inline-block}.set.on{background:var(--ok);color:#04210f}
#timer{position:fixed;left:14px;right:14px;bottom:84px;background:var(--ac);color:#10080a;border-radius:14px;padding:14px;text-align:center;font-weight:800;z-index:5;display:none}
.sheet{position:fixed;inset:0;background:#000b;display:flex;align-items:flex-end;z-index:9}
.sheet>div{background:var(--card);width:100%;max-height:88vh;overflow:auto;border-radius:22px 22px 0 0;padding:20px}
#splash{position:fixed;inset:0;background:var(--bg);display:flex;flex-direction:column;align-items:center;justify-content:center;z-index:20;transition:opacity .35s}
`;
function sheet(html, wire) {
  close();
  const s = document.createElement('div');
  s.className = 'sheet'; s.innerHTML = '<div>' + html + '</div>';
  document.body.appendChild(s);
  if (wire) wire(s);
}
function close() { document.querySelectorAll('.sheet').forEach(e => e.remove()); }
function note(title, text) { sheet('<h2>' + esc(title) + '</h2><div class="so">' + esc(text).replace(/\n/g, '<br>') + '</div><button class="p" id="ok">Vale</button>', s => s.querySelector('#ok').onclick = close); }
window.appBusy = () => !!document.querySelector('.sheet') || !!session;

const acts = {};
document.addEventListener('click', ev => {
  const b = ev.target.closest('[data-a]');
  if (b && acts[b.dataset.a]) acts[b.dataset.a](b.dataset.v);
});
const btn = (label, a, v, c) => `<button class="${c || ''}" data-a="${a}" data-v="${v == null ? '' : v}">${label}</button>`;
const card = (inner, extra) => `<div class="card" ${extra || ''}>${inner}</div>`;
const head = title => `<div class="row"><h1>${title}</h1>${btn('⌂ Inicio', 'go', 'home', 'sm')}</div>`;
const val = (s, id) => s.querySelector('#' + id).value.trim();
function ask(title, fields, onOk) {
  sheet('<h2>' + title + '</h2>' + fields.map(f => `<div class="so" style="margin-top:8px">${f[1]}</div><input id="${f[0]}" value="${esc(f[2] == null ? '' : f[2])}" type="${f[3] || 'text'}" inputmode="${f[4] || 'text'}">`).join('') +
    '<div class="so red" id="err"></div><button class="p" id="ok">Guardar</button><button id="no">Cancelar</button>', s => {
    s.querySelector('#no').onclick = close;
    s.querySelector('#ok').onclick = () => { const error = onOk(s); if (error) s.querySelector('#err').textContent = error; };
  });
}
function confirmSheet(title, yes, fn) {
  sheet(`<h2>${title}</h2><button class="p" id="ok">${yes}</button><button id="no">Cancelar</button>`, s => {
    s.querySelector('#no').onclick = close;
    s.querySelector('#ok').onclick = () => { close(); fn(); };
  });
}
const toMin = v => +v.slice(0, 2) * 60 + +v.slice(3, 5);
const toTime = m => pad(Math.floor(m / 60)) + ':' + pad(m % 60);

/* ---------- turnos (valen para todo) ---------- */
const seg = d => '<div class="seg">' + [['M','Mañana'],['T','Tarde'],['L','Libre'],['O','Otro']].map(([k, n]) =>
  `<button class="${S.shifts[d] === k ? 'on' : ''}" data-a="shift" data-v="${d},${k}">${n}</button>`).join('') + '</div>' +
  (shiftOf(S, d) ? `<div class="so">${hm(shiftOf(S, d)[0])}–${hm(shiftOf(S, d)[1])}</div>` : '');
const NAMES = {work: 'Curro', train: 'Entreno', clazz: 'Clase'};
const dayEvents = d => events.filter(e => e.d === d && !e.all && NAMES[kind(e.t)]).map(e => NAMES[kind(e.t)] + ' ' + hm(e.from) + '–' + hm(e.to)).join(' · ');
function screenTurnos() {
  const d = T();
  let h = head('Horarios') + '<div class="so">Los avisos se apartan de tu curro.</div>';
  for (let i = 0; i < 21; i++) {
    const x = add(monday(d), i);
    if (x < d) continue;
    const ev = dayEvents(x);
    h += card(`<h2>${nice(x)}</h2>${ev ? '<div class="so">' + ev + '</div>' : ''}${seg(x)}`);
  }
  h += card('<h2>Tus horas habituales</h2>' + btn(`Mañana: ${hm(S.cfg.usual.M[0])}–${hm(S.cfg.usual.M[1])}`, 'usual', 'M') +
    btn(`Tarde: ${hm(S.cfg.usual.T[0])}–${hm(S.cfg.usual.T[1])}`, 'usual', 'T'));
  return h;
}

/* ---------- inicio y ajustes ---------- */
function screenHome() {
  const d = T(), n = pending(S, d, d, events), med = mean(S.exams), today = studyMin(S, d, d);
  const w = S.gym.weeks[monday(d)] || {}, gym = Object.keys(w).filter(k => w[k] === dow(d)).map(k => gymNames()[k]);
  const door = (to, icon, title, sub, color) => `<button class="door" style="--c:${color}" data-a="go" data-v="${to}"><i>${icon}</i><span><b>${title}</b><span class="so">${sub}</span></span></button>`;
  const p = st();
  let h = `<h1>Persistencia</h1><div class="so">Racha ${streak(S, d, events)} · media ${fmt(med)}</div>`;
  h += `<button class="card" data-a="go" data-v="camino" style="text-align:center;padding:20px 15px"><div class="so">Te quedan</div><div class="big ac" style="font-size:76px">${daysLeft(d)}</div><div>días hasta tu objetivo</div><div style="font-size:18px;margin-top:14px">«${phrase(d)}»</div><div class="so" style="margin-top:10px">Ver mi camino ›</div></button>`;
  if (S.moved[d]) h += card('<b>Hoy no has podido. No pasa nada.</b><div class="so">Mañana, a por algo mejor.</div>');
  else if (S.moved[add(d, -1)]) h += card('<b class="am">Ayer aplazaste. Tranquilo.</b><div class="so">Hoy toca hacerlo un poco mejor.</div>');
  if (!p.notifications || !p.overlay) h += card('<b class="am">Faltan permisos: así no puedo darte la lata.</b>' + btn('Activarlos', 'go', 'ajustes', 'p'));
  h += door('tests', '📝', 'Tests', rest(d) ? 'Hoy se descansa' : S.moved[d] ? 'Hoy aplazado' : n ? 'Te faltan ' + n : 'Hoy hecho ✔', '#ff5a36');
  h += door('study', '📚', 'Estudio', 'Hoy ' + hours(today) + ' de ' + S.cfg.studyMin / 60 + ' h' + (med == null ? '' : ' · nota ' + fmt(med) + ' de 7,50'), '#7c9cff');
  h += door('gym', '💪', 'Gimnasio', gym.length ? 'Hoy: ' + gym.join(' y ') : 'Ver mi semana', '#f2c14e');
  h += door('camino', '🎯', 'Mi camino', 'Puntitos, curva y logros', '#3ddc84');
  h += card('<h2>Hoy trabajo de…</h2>' + seg(d) + (dayEvents(d) ? `<div class="so">Calendario: ${dayEvents(d)}</div>` : '') + btn('Todos mis horarios', 'go', 'turnos'));
  h += btn('Ajustes', 'go', 'ajustes');
  return h;
}
function screenAjustes() {
  const p = st(), c = S.cfg;
  const perm = (ok, name, id) => btn((ok ? '✔ ' : '○ ') + name, 'perm', id, ok ? '' : 'p');
  return head('Ajustes') + card('<h2>Permisos</h2>' + perm(p.notifications, 'Notificaciones', 'notifications') + perm(p.overlay, 'Mostrar encima de otras apps', 'overlay') +
    perm(p.calendar, 'Calendario', 'calendar') + (p.exact ? '' : perm(false, 'Alarmas exactas', 'exact')) + (p.fullscreen ? '' : perm(false, 'Pantalla completa', 'fullscreen')) +
    '<div class="so" style="margin-top:8px">No pide batería ni se queda abierta en segundo plano.</div>') +
    card('<h2>Horarios de aviso</h2>' + btn('Empiezo a avisar: ' + hm(c.wake), 'time', 'wake') + btn('Modo duro (alarma): ' + hm(c.hard), 'time', 'hard') + btn('Silencio: ' + hm(c.sleep), 'time', 'sleep')) +
    card('<h2>Exigencia</h2>' + btn('General: ' + c.general + ' preguntas', 'general') + btn('Mínimo de tests de 50 al día: ' + c.topicMin, 'min') + btn('Mínimo de estudio al día: ' + c.studyMin / 60 + ' h', 'studyGoal') + btn('Aviso de teoría: cada ' + c.studyEvery / 60 + ' h', 'studyEvery') + btn(c.testApp ? 'App de tests: ' + esc(p.testAppName) : 'Elegir mi app de tests', 'apps')) +
    card(`<h2>Versión ${window.APP_V}</h2><div class="so">Las mejoras llegan solas al abrir la app.</div>` + btn('Buscar mejoras ahora', 'update')) +
    card('<h2>Copia y pruebas</h2>' + btn('Probar la alarma', 'alarm') + btn('Copiar mis datos', 'copy') + btn('Recuperar datos', 'restore'));
}

/* ---------- tests ---------- */
const SRC = {plat: 'Plataforma', inno: 'InnoTest', otro: 'Otro'};
const examLine = (e, full) => `<div style="margin-top:12px"><div class="row"><span><b>${e.nom ? esc(e.nom) : ['General','Semana','Test'][e.t] + (e.tema ? ' · tema ' + e.tema : '')}</b><div class="so">${short(e.d)}${e.nom ? ' · ' + ['General','Semana','Test'][e.t] + (e.tema ? ' · tema ' + e.tema : '') : ''} · ${e.q} preg.${e.temas ? ' · ' + e.temas + ' temas' : ''} · ${SRC[e.src] || 'Otro'}</div></span><b class="${cls(e.s)}">${fmt(e.s)}</b></div>` +
  (e.r ? (e.f ? `<div class="so">Fallos: ${esc(e.f)}</div>` : '') : '<div class="so am">Falta repasar: hasta entonces no cuenta.</div>' + btn('He repasado los fallos', 'review', e.id, 'p')) +
  (full ? btn('Borrar', 'del', e.id, 'sm') : '') + '</div>';
const temasText = l => (l.length > 1 ? 'Temas ' : 'Tema ') + (l.length > 1 ? l.slice(0, -1).join(', ') + ' y ' + l[l.length - 1] : l[0]);
const todayPick = d => S.pick && S.pick.d === d && S.pick.temas.length ? S.pick.temas : null;
function screenHoy() {
  const d = T(), q = quota(S, d, d, events), n = pending(S, d, d, events), off = isOff(S, d);
  const day = S.exams.filter(e => e.d === d), topics = weekTopics(S, d, events);
  let h = head('Tests') + `<div class="so">Racha ${streak(S, d, events)} · objetivo 7,5</div><div class="card">`;
  if (rest(d)) h += '<div class="big ok">Descanso</div><div class="so">Hoy sin avisos.</div>';
  else if (S.moved[d]) h += '<div class="big am">Aplazado</div><div class="so">Hoy sin avisos.</div>';
  else if (!n) h += '<div class="big ok">Hecho ✔</div>';
  else h += `<div class="so">Te faltan</div><div class="big ac">${n}</div>`;
  const med = average(S, d, d);
  if (med != null) h += `<div class="${cls(med)}">Media de hoy ${fmt(med)}</div>`;
  if (n && S.cfg.testApp) h += btn('Voy a hacerlo', 'open', '', 'p');
  if (n) h += btn('Hoy no puedo', 'cant') + btn('Necesito el móvil (15 min)', 'busy');
  if (Object.keys(S.moved).some(x => x >= d)) h += btn('Al final sí puedo (deshacer)', 'undo');
  if (Object.keys(S.extra).some(x => x >= d && S.extra[x][0] + S.extra[x][1])) h += btn('Corregir lo aplazado', 'fix');
  h += '</div>';
  if (!off) {
    const g = day.filter(e => isGeneral(e, q)).length, t = day.filter(isTopic).length;
    const ob = (ok, title, sub, type) => card(`<h2 class="${ok ? 'ok' : ''}">${ok ? '✔' : '○'} ${title}</h2><div class="so">${sub}</div>${ok ? '' : btn('Apuntar nota', 'add', type)}`);
    h += ob(g >= q.generals, `General · ${q.generals} × ${q.questions} preguntas`, Math.min(g, q.generals) + ' de ' + q.generals, '0');
    const pick = todayPick(d), next = weekTopics(S, add(monday(d), 7), events);
    if (t >= q.topics) h += ob(true, `De la semana · ${q.topics} × 50`, t + ' de ' + q.topics, '1');
    else if (pick) h += card(`<h2>○ Hoy toca: ${temasText(pick)}</h2><div class="so">Test de 50 · ${t} de ${q.topics}</div>` + btn('Apuntar nota', 'add', '1') + btn('Cambiar tema', 'unpick'));
    else {
      const info = n => { const done = S.exams.filter(e => e.tema === n && e.d >= monday(d)).length; return 'Tema ' + n + (done ? ' · ' + done + ' hecho' + (done > 1 ? 's' : '') + ' esta semana' : ''); };
      h += card('<h2>○ ¿De qué vas a hacer el test de 50?</h2>' +
        `<div class="so">${topics.length ? 'Esta semana te toca, según tu calendario:' : 'Esta semana no tienes temas asignados: elige los que quieras.'}</div>` +
        topics.map(n => btn(info(n), 'pick', String(n))).join('') +
        (topics.length > 1 && topics.length < 6 ? btn('Un test con todos: ' + topics.join(', '), 'pick', topics.join('.')) : '') +
        btn(topics.length ? 'Otros temas (del 1 al 45)' : 'Elegir tema (del 1 al 45)', 'pickAny', '', topics.length ? '' : 'p'));
    }
    if (next.length) h += card(`<div class="so">La semana que viene</div><b>${temasText(next)}</b>`);
    h += btn('Corregir los temas de la semana', 'weekTopics');
  }
  if (bedReview(S, d)) h += card(`<h2 class="am">Antes de dormir</h2><div>${bedReview(S, d)}</div>` + btn('Hecho, ya lo he repasado', 'bedDone'));
  h += studyCard(d);
  h += card(`<h2>Apuntar cualquier test</h2><div class="so">${off ? 'Hoy no te exige nada: es para guiarte.' : 'Cuando quieras y con las preguntas que sean.'}</div>` + btn('Apuntar general', 'add', '0') + btn('Apuntar de un tema', 'add', '1'));
  h += btn('Apuntar extra (InnoTest / personalizado)', 'add', '2');
  if (day.length) h += card('<h2>Apuntado hoy</h2>' + day.map(e => examLine(e, true)).join(''));
  return h;
}
function screenPuntos() {
  const d = T();
  const goal = (title, a, b) => {
    let total = 0, ok = 0, bad = 0;
    for (let x = a < S.start ? S.start : a; x <= b && x <= END; x = add(x, 1)) {
      if (isOff(S, x)) continue;
      total++;
      if (x <= d && done(S, x, d, events)) ok++; else if (x < d && x > S.start) bad++;
    }
    return card(`<h2>${title}</h2><div class="row"><span>${ok} de ${total} días</span><span class="${bad ? 'red' : 'ok'}">${bad} fallos</span></div><div class="bar"><div style="width:${total ? ok / total * 100 : 0}%"></div></div>`);
  };
  const first = d.slice(0, 8) + '01', last = iso(new Date(+d.slice(0, 4), +d.slice(5, 7), 0, 12));
  let h = head('Objetivos') + goal('Esta semana', monday(d), add(monday(d), 6)) + goal('Este mes', first, last) + goal('Hasta el 26 de septiembre', S.start, END) +
    '<div class="so" style="margin-top:10px">Verde hecho · ámbar a medias · rojo nada · azul descanso · morado aplazado</div>';
  let m = date(S.start.slice(0, 8) + '01');
  while (iso(m) <= END) {
    const y = m.getFullYear(), mo = m.getMonth(), n = new Date(y, mo + 1, 0).getDate();
    let g = '<div></div>'.repeat(dow(iso(m)));
    for (let i = 1; i <= n; i++) {
      const x = y + '-' + pad(mo + 1) + '-' + pad(i);
      let c = '#22242f';
      if (x >= S.start && x <= d) {
        const left = pending(S, x, d, events), q = quota(S, x, d, events);
        c = rest(x) ? '#3b82f6' : S.moved[x] ? '#8b5cf6' : !left ? '#1f9d5c' : left < q.generals + q.topics ? '#b7791f' : x > S.start && x < d ? '#c0392b' : '#3a3f52';
      }
      g += `<div class="dot" style="background:${c}">${i}</div>`;
    }
    h += card(`<h2>${MESES[mo]} ${y}</h2><div class="grid">${g}</div>`);
    m = new Date(y, mo + 1, 1, 12);
  }
  return h;
}

/* Formulario de nota. type: 0 general, 1 semana, 2 extra; tema opcional (desde Estudio). */
function addExam(type, tema) {
  const d = T(), q = quota(S, d, d, events), topics = weekTopics(S, d, events);
  const off = isOff(S, d);
  const min = type === 0 ? q.questions : type === 1 ? 50 : 1;   // para contar como obligatorio; apuntar se puede siempre
  const free = type === 2;
  const pick = type === 1 && !tema ? todayPick(d) : null;
  sheet(`<h2>${tema ? 'Test del tema ' + tema : ['General','De la semana','Extra'][type]}</h2>` +
    `<div class="so">Nombre (opcional, para guiarte)</div><input id="nom" maxlength="60" placeholder="Ej. Simulacro 3" value="${pick && pick.length > 1 ? temasText(pick) : ''}">` +
    `<div class="so" style="margin-top:8px">Número de preguntas</div><input id="n" type="number" inputmode="numeric" value="${type === 0 ? q.questions : 50}">` +
    '<div class="so" style="margin-top:8px">Nota sobre 10</div><input id="s" inputmode="decimal" placeholder="Ej. 7,65">' +
    `<div class="so" style="margin-top:8px">Dónde lo has hecho</div><select id="src"><option value="plat">Plataforma</option><option value="inno">InnoTest</option><option value="otro">Otro / personalizado</option></select>` +
    (type && !tema ? `<div class="so" style="margin-top:8px">Número de tema (0 = varios)</div><input id="t" type="number" inputmode="numeric" value="${pick ? (pick.length === 1 ? pick[0] : 0) : topics[0] || 0}">` : '') +
    (!tema ? '<div class="so" style="margin-top:8px">¿Cuántos temas entraban? (opcional)</div><input id="nt" type="number" inputmode="numeric" placeholder="Ej. 20">' : '') +
    `<div class="so" style="margin-top:8px">Fecha (cámbiala si lo hiciste otro día)</div><input id="d" type="date" value="${d}" max="${d}">` +
    '<div class="so red" id="err"></div><button class="p" id="ok">Guardar</button><button id="no">Cancelar</button>', s => {
    s.querySelector('#no').onclick = close;
    s.querySelector('#ok').onclick = () => {
      const score = parseFloat(val(s, 's').replace(',', '.')), n = parseInt(val(s, 'n'), 10);
      const err = !(score >= 0 && score <= 10) ? 'La nota va de 0 a 10' : !(n >= 1) ? 'Pon el número de preguntas' : '';
      if (err) return s.querySelector('#err').textContent = err;
      const num = tema || (type ? parseInt(val(s, 't'), 10) || 0 : 0), when = val(s, 'd') && val(s, 'd') < d ? val(s, 'd') : d;
      // Un test de 50 de un tema de la semana apuntado desde Estudio cuenta como el obligatorio.
      const t = free && tema && n >= 50 && when === d && topics.includes(num) && pending(S, d, d, events) ? 1 : type;
      S.exams.push({id: Date.now(), d: when, t: t, q: n, s: score, r: t === 2 || off || n < min || when < d, src: val(s, 'src'), tema: num, f: '', nom: val(s, 'nom'),
        temas: s.querySelector('#nt') ? Math.max(0, Math.min(45, parseInt(val(s, 'nt'), 10) || 0)) : 0});
      close(); changed();
      if (t < 2 && !off && when === d) note('Apuntado', (n < min ? 'Cuenta para tu media. Como obligatorio hacen falta ' + min + ' preguntas.' : 'Ahora repasa los fallos. En 5 minutos podrás confirmarlo y contará.') + (num ? '\nY después, mínimo 1 hora del tema ' + num + '.' : ''));
    };
  });
}

Object.assign(acts, {
  go: v => { view = v; tab = 0; session = null; render(); window.scrollTo(0, 0); },
  tab: v => { tab = +v; session = null; render(); window.scrollTo(0, 0); },
  open: () => { N.snooze(); N.openApp(S.cfg.testApp); },
  busy: () => { N.busy(); note('15 minutos de paz', 'Luego vuelvo.'); },
  shift: v => {
    const [d, k] = v.split(',');
    if (k !== 'O') { S.shifts[d] = k; return changed(); }
    const c = S.custom[d] || [600, 900];
    ask('Horario del ' + nice(d), [['a', 'Entro', toTime(c[0]), 'time'], ['b', 'Salgo', toTime(c[1]), 'time']], s => {
      const a = toMin(val(s, 'a')), b = toMin(val(s, 'b'));
      if (!(b > a && b - a <= 720)) return 'Revisa las horas';
      S.shifts[d] = 'O'; S.custom[d] = [a, b]; close(); changed();
    });
  },
  usual: k => ask(k === 'M' ? 'Turno de mañana' : 'Turno de tarde', [['a', 'Entro', toTime(S.cfg.usual[k][0]), 'time'], ['b', 'Salgo', toTime(S.cfg.usual[k][1]), 'time']], s => {
    const a = toMin(val(s, 'a')), b = toMin(val(s, 'b'));
    if (!(b > a && b - a <= 600)) return 'Máximo 10 horas';
    S.cfg.usual[k] = [a, b]; close(); changed();
  }),
  undo: () => { undoMoves(S, T()); changed(); },
  fix: () => {
    const d = T(), days = Object.keys(S.extra).filter(x => x >= d && S.extra[x][0] + S.extra[x][1]).sort();
    sheet('<h2>Exámenes añadidos por aplazar</h2><div class="so">Toca el día para quitar los suyos.</div>' + days.map(x =>
      `<button data-x="${x}">Quitar ${x === d ? 'hoy' : nice(x)}: ${S.extra[x][0] ? '+' + S.extra[x][0] + ' general ' : ''}${S.extra[x][1] ? '+' + S.extra[x][1] + ' de 50' : ''}</button>`).join('') +
      '<button id="no">Cerrar</button>', s => {
      s.querySelectorAll('[data-x]').forEach(b => b.onclick = () => { dropExtra(S, b.dataset.x); close(); changed(); });
      s.querySelector('#no').onclick = close;
    });
  },
  cant: () => {
    const d = T();
    if (isOff(S, d) || !pending(S, d, d, events)) return;
    sheet('<h2>Sin problema. ¿Cómo lo muevo?</h2><button id="a">Todo a mañana</button><button id="b">1 extra al día</button>' +
      `<div class="so" style="margin-top:14px">Para las dos de abajo, elige fecha:</div><input type="date" id="f" min="${add(d, 1)}" max="${END}" value="${add(d, 1)}">` +
      '<button id="c">Pasarlo a ese día</button><button id="e">No puedo hasta ese día (incluido)</button><button id="no">Cancelar</button>', s => {
      const go = (last, target, perDay) => {
        const out = move(S, d, last, target, perDay, d, events);
        close();
        if (!out) return note('No caben', 'Prueba otra opción.');
        changed();
        note('No has podido hoy: no pasa nada', 'El día que viene, haz algo mejor.\n\nQueda así:\n' + Object.keys(out).sort().map(x => nice(x) + ': ' + (out[x][0] ? '+' + out[x][0] + ' general ' : '') + (out[x][1] ? '+' + out[x][1] + ' de 50' : '')).join('\n'));
      };
      const pick = () => { const v = val(s, 'f'); return v > d ? v : add(d, 1); };
      s.querySelector('#a').onclick = () => go(d, add(d, 1), 99);
      s.querySelector('#b').onclick = () => go(d, add(d, 1), 1);
      s.querySelector('#c').onclick = () => go(d, pick(), 99);
      s.querySelector('#e').onclick = () => { const last = pick(); go(last, add(last, 1), 2); };
      s.querySelector('#no').onclick = close;
    });
  },
  add: v => addExam(+v),
  review: id => {
    const e = S.exams.find(x => x.id === +id), wait = 5 * 60000 - (Date.now() - e.id);
    if (wait > 0) return note('Repasa de verdad', 'Espera ' + Math.ceil(wait / 60000) + ' min más.');
    ask('¿De verdad que has corregido?', [['f', '¿Qué has fallado? Temas o cosas (o "sin fallos")']], s => {
      const f = val(s, 'f');
      if (f.length < 3) return 'Escribe al menos el tema';
      e.r = true; e.f = f; close(); changed();
      note('Nota ' + fmt(e.s), e.tema ? advice(e.s) : e.s < TARGET ? 'Por debajo de 7,5: repasa hoy lo que has apuntado y mira si se repite mañana.' : 'Bien: sigue con el general de cada día.');
    });
  },
  del: id => confirmSheet('¿Borrar este resultado?', 'Borrar', () => { S.exams = S.exams.filter(x => x.id !== +id); changed(); }),
  pick: v => { S.pick = {d: T(), temas: String(v).split('.').map(Number)}; changed(); },
  unpick: () => { delete S.pick; changed(); },
  pickAny: () => {
    const chosen = new Set();
    sheet('<h2>¿Qué temas entran en tu test de 50?</h2><div class="so">Toca uno o varios.</div><div class="grid" style="grid-template-columns:repeat(6,1fr)">' +
      Array.from({length: 45}, (_, i) => `<button data-n="${i + 1}" style="padding:10px 0;margin:0">${i + 1}</button>`).join('') +
      '</div><button class="p" id="ok">Listo</button><button id="no">Cancelar</button>', s => {
      s.querySelectorAll('[data-n]').forEach(b => b.onclick = () => {
        const n = +b.dataset.n, on = !chosen.has(n);
        on ? chosen.add(n) : chosen.delete(n);
        b.style.background = on ? '#ff5a36' : '';
      });
      s.querySelector('#no').onclick = close;
      s.querySelector('#ok').onclick = () => { if (!chosen.size) return; S.pick = {d: T(), temas: [...chosen].sort((a, b) => a - b)}; close(); changed(); };
    });
  },
  weekTopics: () => ask('Temas de esta semana', [['t', 'Ej: 8 y 11 (vacío = los del calendario)', weekTopics(S, T(), events).join(', ')]], s => {
    const t = val(s, 't');
    S.manual = t ? {week: monday(T()), topics: t} : {week: '', topics: ''}; close(); changed();
  }),
  time: k => {
    const lim = {wake: [360, 720], hard: [960, 1290], sleep: [1380, 1435]}[k];
    ask('Hora', [['a', '', toTime(S.cfg[k]), 'time']], s => {
      const m = toMin(val(s, 'a'));
      if (!(m >= lim[0] && m <= lim[1])) return 'Entre ' + hm(lim[0]) + ' y ' + hm(lim[1]);
      S.cfg[k] = m; close(); changed();
    });
  },
  general: () => { S.cfg.general = S.cfg.general === 70 ? 80 : 70; changed(); },
  min: () => { S.cfg.topicMin = S.cfg.topicMin % 3 + 1; changed(); },
  apps: () => sheet('<h2>¿Dónde haces los tests?</h2>' + JSON.parse(N.apps()).map(a => `<button data-p="${esc(a.p)}">${esc(a.n)}</button>`).join(''), s => {
    s.querySelectorAll('[data-p]').forEach(b => b.onclick = () => { S.cfg.testApp = b.dataset.p; close(); changed(); });
  }),
  perm: id => N.ask(id),
  update: () => window.appCheck && window.appCheck(true),
  alarm: () => { if (!pending(S, T(), T(), events)) note('Nada pendiente', 'Hoy ya está cumplido.'); else N.testAlarm(); },
  copy: () => { N.copy(JSON.stringify(S)); note('Copiado', 'Pégalo en una nota.'); },
  restore: () => ask('Pega la copia', [['c', 'Copia']], s => {
    try { const x = JSON.parse(val(s, 'c')); if (!x.exams || !x.cfg) throw 0; S = x; close(); changed(); } catch (e) { return 'Esa copia no vale'; }
  })
});

/* ---------- estudio ---------- */
let open_ = 0;   // tema abierto
const tname = n => 'Tema ' + n + (topic(S, n).name ? ' · ' + esc(topic(S, n).name) : '');
const tstats = n => {
  const all = S.exams.filter(e => e.tema === n), last = all.slice().sort((a, b) => a.d < b.d ? -1 : 1).slice(-5);
  return {all: all, mean: mean(all), recent: mean(last), min: topicMin(S, n), plat: all.filter(e => e.src === 'plat'), inno: all.filter(e => e.src === 'inno')};
};
const mine = () => { const l = []; for (let n = 1; n <= 45; n++) if (topic(S, n).on) l.push(n); return l; };
const timerMin = () => S.timer ? Math.max(0, Math.round((Date.now() - S.timer.from) / 60000)) : 0;

function chart(values) {
  if (values.length < 2) return '<div class="so">Con dos tests o más verás tu curva.</div>';
  const w = 300, h = 110, x = i => i * w / (values.length - 1), y = v => h - v / 10 * h;
  return `<svg viewBox="-4 -6 ${w + 8} ${h + 12}" width="100%"><line x1="0" x2="${w}" y1="${y(TARGET)}" y2="${y(TARGET)}" stroke="#3ddc84" stroke-dasharray="5 5"/>` +
    `<polyline fill="none" stroke="#7c9cff" stroke-width="3" points="${values.map((v, i) => x(i) + ',' + y(v)).join(' ')}"/>` +
    values.map((v, i) => `<circle cx="${x(i)}" cy="${y(v)}" r="3.5" fill="${tone(v)}"/>`).join('') + '</svg><div class="so">La línea verde es tu 7,5.</div>';
}
const temaName = n => +n ? 'Tema ' + n : 'Repaso general';
function studyCard(d) {
  const st = studyState(S, d), h = m => m % 60 ? hours(m) : m / 60 + ' h';
  let c = `<h2 class="${st.pending ? '' : 'ok'}">${st.pending ? '○' : '✔'} Estudio de hoy</h2><div>${hours(st.done)} de ${h(st.goal)}</div><div class="bar"><div style="width:${Math.min(100, st.done / st.goal * 100)}%"></div></div>`;
  if (S.timer) c += `<div class="ac" style="margin-top:10px">Cronómetro · ${temaName(S.timer.tema)} · ${hours(timerMin())}</div>` + btn('Parar y guardar', 'stop', '', 'p');
  c += st.review.map(r => r.left > 0 ? `<div style="margin-top:14px"><b>Repasa el tema ${r.tema}</b><div class="so">Llevas ${r.min} min de 60</div></div>` +
    (S.timer ? '' : btn('▶ Empezar cronómetro', 'start', r.tema, 'p')) + btn('+30 min', 'quick', r.tema + ',30') + btn('+1 hora', 'quick', r.tema + ',60')
    : `<div class="ok" style="margin-top:10px">✔ Tema ${r.tema} repasado</div>`).join('');
  c += btn('Apuntar horas', 'log');
  if (!isOff(S, d) && st.pending) c += btn('Hoy no puedo estudiar', 'noStudy', '', 'sm');
  if (S.studySkip === d) c += '<div class="so">Hoy no te aviso del estudio. Mañana, a por ello.</div>' + btn('Al final sí puedo', 'yesStudy', '', 'sm');
  return card(c);
}
function screenProgreso() {
  const d = T(), med = mean(S.exams), week = studyMin(S, monday(d), add(monday(d), 6)), l = mine();
  const sorted = S.exams.slice().sort((a, b) => a.id - b.id);
  let h = head('Estudio') + card(`<div class="so">Tu nota media</div><div class="big ${med == null ? '' : cls(med)}">${fmt(med)}</div>` +
    `<div class="bar"><div style="width:${med == null ? 0 : med * 10}%;background:${med == null ? '#333' : tone(med)}"></div></div>` +
    (med == null ? '<div class="so">Apunta tu primer test.</div>' : med >= TARGET ? '<div class="ok">Estás en objetivo. Que no baje.</div>' :
      `<div>Te faltan <b>${fmt(TARGET - med)}</b> puntos.</div><div class="so">Si en tus próximos 10 tests sacas de media <b>${needed(S, 10) <= 10 ? fmt(needed(S, 10)) : 'un 10'}</b>, ${needed(S, 10) <= 10 ? 'llegas al 7,5' : 'te acercas mucho al 7,5'}.</div>`));
  h += studyCard(d);
  h += card(`<div class="row"><span><div class="so">Hoy</div><b style="font-size:22px">${hours(studyMin(S, d, d))}</b></span><span><div class="so">Esta semana</div><b style="font-size:22px">${hours(week)}</b></span><span><div class="so">Total</div><b style="font-size:22px">${hours(S.study.reduce((s, x) => s + x.min, 0))}</b></span></div>` +
    '<div class="row" style="align-items:flex-end;margin-top:12px;height:74px">' + [0,1,2,3,4,5,6].map(i => {
      const x = add(monday(d), i), m = studyMin(S, x, x), top = Math.max(60, ...[0,1,2,3,4,5,6].map(j => studyMin(S, add(monday(d), j), add(monday(d), j))));
      return `<div style="flex:1;text-align:center"><div style="height:${Math.round(m / top * 52) + 3}px;background:${m ? 'var(--ac)' : '#262a38'};border-radius:5px"></div><div class="so">${'LMXJVSD'[i]}</div></div>`;
    }).join('') + '</div>');
  h += card('<h2>Tu curva (últimos 20)</h2>' + chart(sorted.slice(-20).map(e => e.s)));
  if (l.length) {
    const tests = S.exams.filter(e => l.includes(e.tema));
    const good = l.filter(n => (tstats(n).recent || 0) >= TARGET).length;
    h += card(`<h2>Temas que llevas: ${l.length} de 45</h2><div>Media de esos temas: <b class="${tests.length ? cls(mean(tests)) : ''}">${fmt(mean(tests))}</b></div><div>En 7,5 o más: <b class="ok">${good}</b> de ${l.length}</div><div class="bar"><div style="width:${good / l.length * 100}%;background:var(--ok)"></div></div>`);
    const rows = l.map(n => ({n: n, s: tstats(n)}));
    const weak = rows.filter(r => r.s.recent != null && r.s.recent < TARGET).sort((a, b) => a.s.recent - b.s.recent).slice(0, 3);
    const none = rows.filter(r => !r.s.all.length).slice(0, 3);
    h += card('<h2>A por qué ir ahora</h2>' + (weak.map(r => btn(`Tema ${r.n} · ${fmt(r.s.recent)}`, 'topic', r.n) + `<div class="so">${advice(r.s.recent)}</div>`).join('') || '') +
      (none.length ? '<div class="so" style="margin-top:10px">Sin ningún test todavía:</div>' + none.map(r => btn('Tema ' + r.n, 'topic', r.n)).join('') : '') +
      (!weak.length && !none.length ? '<div class="ok">Todo lo que llevas está por encima de 7,5.</div>' : ''));
  } else h += card('<h2>Marca los temas que llevas</h2><div class="so">Así te digo cómo vas con ellos.</div>' + btn('Elegirlos', 'pickTopics', '', 'p'));
  return h;
}
function screenTemas() {
  if (open_) return screenTema(open_);
  let h = head('Los 45 temas') + '<div class="so">Color según tu nota reciente. Borde: temas que llevas.</div><div class="temas">';
  for (let n = 1; n <= 45; n++) {
    const s = tstats(n), on = topic(S, n).on;
    h += `<button data-a="topic" data-v="${n}" style="${on ? 'border-color:var(--ac);' : ''}${s.recent != null ? 'background:' + tone(s.recent) + ';color:#0c0d12' : ''}">${n}<small>${s.recent != null ? fmt(s.recent) : s.min ? hours(s.min) : ''}</small></button>`;
  }
  return h + '</div>' + btn('Elegir los temas que llevo', 'pickTopics');
}
function screenTema(n) {
  const s = tstats(n), t = topic(S, n);
  const src = (key, label) => {
    const l = key === 'plat' ? s.plat : s.inno, count = testsDone(S, n, key);
    return card(`<h2>${label}</h2><div>Hechos: <b>${count}</b>${key === 'plat' && t.plat ? ' de ' + t.plat : ''}</div>` +
      `<div>Media: <b class="${l.length ? cls(mean(l)) : ''}">${fmt(mean(l))}</b>${l.length ? ` · mejor ${fmt(Math.max(...l.map(e => e.s)))} · peor ${fmt(Math.min(...l.map(e => e.s)))}` : ''}</div>` +
      (l.length ? `<div class="so">En 7,5 o más: ${l.filter(e => e.s >= TARGET).length} de ${l.length}</div>` : '') +
      (key === 'plat' && t.plat ? `<div class="bar"><div style="width:${Math.min(100, count / t.plat * 100)}%"></div></div>` : ''));
  };
  const entries = S.study.filter(x => x.tema === n).slice().reverse();
  let h = `<div class="row">${btn('‹ Temas', 'topic', 0, 'sm')}${btn('⌂ Inicio', 'go', 'home', 'sm')}</div><h1 style="margin-top:10px">${tname(n)}</h1>`;
  h += `<div class="wrap">${btn(t.on ? '✔ Lo llevo' : 'No lo llevo aún', 'on', n, t.on ? 'p' : '')}${btn('Poner nombre', 'rename', n)}</div>`;
  h += card(`<h2>Horas de estudio</h2><div class="big ac">${hours(s.min)}</div>` +
    (S.timer && S.timer.tema === n ? `<div>Cronómetro: ${hours(timerMin())}</div>` + btn('Parar y guardar', 'stop', '', 'p') : btn('▶ Empezar a estudiar', 'start', n, 'p')) +
    `<div class="wrap">${btn('Añadir horas', 'addTime', n)}${btn('Cambiar el total', 'setTime', n)}</div>` +
    entries.slice(0, 8).map(x => `<div class="row" style="margin-top:8px"><span class="so">${x.d ? short(x.d) : 'Ajuste'} · ${x.min < 0 ? '−' : ''}${hours(Math.abs(x.min))}</span>${btn('Editar', 'editTime', x.id, 'sm')}</div>`).join(''));
  h += card(`<h2>Nota del tema</h2><div class="big ${s.mean == null ? '' : cls(s.mean)}">${fmt(s.mean)}</div>` + (s.recent != null ? `<div class="so">Últimos 5: ${fmt(s.recent)}. ${advice(s.recent)}</div>` : '<div class="so">Sin tests todavía.</div>') +
    chart(s.all.slice().sort((a, b) => a.id - b.id).slice(-15).map(e => e.s)) + btn('Apuntar un test de este tema', 'addTopicExam', n, 'p'));
  h += src('plat', 'Plataforma') + src('inno', 'InnoTest');
  h += btn('Cuántos tests hay / cuántos llevaba hechos', 'counts', n);
  if (s.all.length) h += card('<h2>Historial</h2>' + s.all.slice().reverse().map(e => examLine(e, true)).join(''));
  return h;
}
function screenDiario() {
  const d = T(), days = new Set([...S.study.map(x => x.d), ...S.exams.map(e => e.d), ...Object.keys(S.diary), d].filter(Boolean));
  let h = head('Diario') + btn('Escribir cómo ha ido hoy', 'diary', d, 'p');
  [...days].sort().reverse().slice(0, 30).forEach(x => {
    const ex = S.exams.filter(e => e.d === x), min = studyMin(S, x, x), by = {};
    S.study.filter(e => e.d === x).forEach(e => by[e.tema] = (by[e.tema] || 0) + e.min);
    h += card(`<div class="row"><h2>${nice(x)}</h2>${btn('✎', 'diary', x, 'sm')}</div>` +
      `<div class="so">${hours(min)} de estudio · ${ex.length} tests${ex.length ? ' · media ' + fmt(mean(ex)) : ''}</div>` +
      Object.entries(by).map(([n, m]) => `<div class="so">${temaName(n)}: ${hours(m)}</div>`).join('') +
      (S.diary[x] ? `<div style="margin-top:6px">${esc(S.diary[x])}</div>` : ''));
  });
  return h;
}
const addStudy = (n, min, d) => S.study.push({id: Date.now() + Math.floor(Math.random() * 1000), d: d, tema: n, min: min});
function stopTimer() {
  if (!S.timer) return 0;
  const m = Math.min(360, timerMin()), from = new Date(S.timer.from);
  if (m > 0) addStudy(S.timer.tema, m, iso(from));
  S.timer = null;
  return m;
}
Object.assign(acts, {
  bedDone: () => { S.bedDone = T(); changed(); },
  quick: v => { const [n, m] = v.split(',').map(Number); addStudy(n, m, T()); changed(); },
  noStudy: () => { S.studySkip = T(); changed(); note('No pasa nada', 'Mañana, a por algo mejor.'); },
  yesStudy: () => { delete S.studySkip; changed(); },
  log: () => sheet('<h2>¿Cuánto has estudiado?</h2><div class="so">Tema</div><select id="te"><option value="0">Repaso general / varios</option>' +
    Array.from({length: 45}, (_, i) => `<option value="${i + 1}">Tema ${i + 1}</option>`).join('') + '</select>' +
    [['30 min', 30], ['1 hora', 60], ['1 h 30', 90], ['2 horas', 120]].map(x => `<button data-m="${x[1]}">${x[0]}</button>`).join('') +
    '<div class="so" style="margin-top:8px">U otros minutos</div><input id="mi" type="number" inputmode="numeric"><button class="p" id="ok">Guardar esos minutos</button><button id="no">Cancelar</button>', s => {
    const add_ = m => { if (!(m > 0 && m <= 960)) return; addStudy(+val(s, 'te'), m, T()); close(); changed(); };
    s.querySelectorAll('[data-m]').forEach(b => b.onclick = () => add_(+b.dataset.m));
    s.querySelector('#ok').onclick = () => add_(parseInt(val(s, 'mi'), 10));
    s.querySelector('#no').onclick = close;
  }),
  studyEvery: () => { S.cfg.studyEvery = {60: 120, 120: 180, 180: 60}[S.cfg.studyEvery] || 120; changed(); },
  studyGoal: () => { S.cfg.studyMin = {60: 90, 90: 120, 120: 180, 180: 60}[S.cfg.studyMin] || 120; changed(); },
  topic: v => { view = 'study'; tab = 1; open_ = +v; render(); window.scrollTo(0, 0); },
  on: v => { S.topics[v] = Object.assign({}, topic(S, +v), {on: !topic(S, +v).on}); changed(); },
  pickTopics: () => sheet('<h2>¿Qué temas llevas?</h2><div class="temas">' + Array.from({length: 45}, (_, i) => `<button data-n="${i + 1}" class="${topic(S, i + 1).on ? 'p' : ''}">${i + 1}</button>`).join('') + '</div><button class="p" id="ok">Listo</button>', s => {
    s.querySelectorAll('[data-n]').forEach(b => b.onclick = () => { const n = +b.dataset.n; S.topics[n] = Object.assign({}, topic(S, n), {on: !topic(S, n).on}); b.classList.toggle('p'); });
    s.querySelector('#ok').onclick = () => { close(); changed(); };
  }),
  rename: v => ask('Nombre del tema ' + v, [['a', 'Ej: La Constitución', topic(S, +v).name]], s => { S.topics[v] = Object.assign({}, topic(S, +v), {name: val(s, 'a')}); close(); changed(); }),
  start: v => { stopTimer(); S.timer = {tema: +v, from: Date.now()}; changed(); },
  stop: () => { const m = stopTimer(); changed(); note('Guardado', m ? hours(m) + ' de estudio.' : 'Menos de un minuto: no se apunta.'); },
  addTime: v => ask('Añadir estudio · tema ' + v, [['h', 'Horas', 1, 'number', 'numeric'], ['m', 'Minutos', 0, 'number', 'numeric'], ['d', 'Día', T(), 'date']], s => {
    const m = (parseInt(val(s, 'h'), 10) || 0) * 60 + (parseInt(val(s, 'm'), 10) || 0);
    if (!(m > 0 && m <= 960)) return 'Pon entre 1 minuto y 16 horas';
    addStudy(+v, m, val(s, 'd') || T()); close(); changed();
  }),
  setTime: v => ask('Total de horas del tema ' + v, [['h', 'Horas en total', Math.floor(topicMin(S, +v) / 60), 'number', 'numeric'], ['m', 'Minutos', topicMin(S, +v) % 60, 'number', 'numeric']], s => {
    const total = (parseInt(val(s, 'h'), 10) || 0) * 60 + (parseInt(val(s, 'm'), 10) || 0);
    if (total < 0) return 'No puede ser negativo';
    const delta = total - topicMin(S, +v);
    if (delta) addStudy(+v, delta, '');   // ajuste sin día: no infla lo de hoy
    close(); changed();
  }),
  editTime: id => {
    const x = S.study.find(e => e.id === +id);
    sheet(`<h2>${x.d ? 'Estudio del ' + nice(x.d) : 'Ajuste'}</h2><div class="so">Minutos</div><input id="m" type="number" value="${x.min}"><button class="p" id="ok">Guardar</button><button id="del">Borrar</button><button id="no">Cancelar</button>`, s => {
      s.querySelector('#ok').onclick = () => { x.min = parseInt(val(s, 'm'), 10) || 0; if (!x.min) S.study = S.study.filter(e => e !== x); close(); changed(); };
      s.querySelector('#del').onclick = () => { S.study = S.study.filter(e => e !== x); close(); changed(); };
      s.querySelector('#no').onclick = close;
    });
  },
  addTopicExam: v => addExam(2, +v),
  counts: v => ask('Tema ' + v, [['a', 'Tests que hay en la plataforma', topic(S, +v).plat, 'number', 'numeric'], ['b', 'Hechos en la plataforma antes de usar la app', topic(S, +v).platBefore, 'number', 'numeric'], ['c', 'Hechos en InnoTest antes de usar la app', topic(S, +v).innoBefore, 'number', 'numeric']], s => {
    const n = id => Math.max(0, parseInt(val(s, id), 10) || 0);
    S.topics[v] = Object.assign({}, topic(S, +v), {plat: n('a'), platBefore: n('b'), innoBefore: n('c')}); close(); changed();
  }),
  diary: d => sheet(`<h2>${nice(d)}</h2><textarea id="t" rows="5" placeholder="Qué has estudiado, qué se te atraganta…">${esc(S.diary[d] || '')}</textarea><button class="p" id="ok">Guardar</button><button id="no">Cancelar</button>`, s => {
    s.querySelector('#ok').onclick = () => { const t = val(s, 't'); if (t) S.diary[d] = t; else delete S.diary[d]; close(); changed(); };
    s.querySelector('#no').onclick = close;
  })
});
/* ---------- gimnasio ---------- */
const ROUTINE = {
 A:{ name:'Día A · Fuerza', sub:'Dominadas pesadas · Banca · Remo · Hombro · Brazos · Abdomen', slots:[
  {sid:'a1',sets:5,min:4,max:8,rest:150,type:'lastre',main:true,note:'Pesadas y limpias: barbilla por encima, bajada controlada. Cuando hagas 5×8 la app te mete lastre.',alts:[
    {id:'dom_pronas',name:'Dominadas pronas',inc:2.5},{id:'dom_neutras',name:'Dominadas agarre neutro',inc:2.5},{id:'dom_negativas',name:'Dominadas negativas (bajar en 5 s)',inc:2.5},{id:'dom_anchas',name:'Dominadas agarre ancho',inc:2.5}]},
  {sid:'a2',sets:4,min:6,max:10,rest:150,type:'w',main:true,note:'Escápulas atrás, pies firmes, baja controlado al pecho y sube explosivo.',alts:[
    {id:'press_banca',name:'Press de banca',inc:2.5},{id:'press_manc',name:'Press con mancuernas (por mano)',inc:2},{id:'press_maquina',name:'Press de pecho en máquina',inc:5},{id:'press_smith',name:'Press de banca en Smith',inc:2.5},{id:'press_banca_pausa',name:'Press de banca con pausa en el pecho',inc:2.5}]},
  {sid:'a3',sets:3,min:6,max:10,rest:120,type:'w',main:true,note:'Espalda recta, tira con los codos hacia la cadera. Espalda gruesa.',alts:[
    {id:'remo_barra',name:'Remo con barra',inc:2.5},{id:'remo_manc',name:'Remo con mancuerna (por brazo)',inc:2},{id:'remo_maquina',name:'Remo en máquina',inc:5},{id:'remo_pecho',name:'Remo con pecho apoyado',inc:2},{id:'remo_pendlay',name:'Remo Pendlay (desde el suelo)',inc:2.5}]},
  {sid:'a4',sets:3,min:8,max:12,rest:90,type:'w',note:'Glúteo y abdomen apretados, sin arquear la espalda.',alts:[
    {id:'press_hombro_manc',name:'Press de hombro con mancuernas',inc:2},{id:'press_militar',name:'Press militar con barra',inc:2.5},{id:'press_hombro_maq',name:'Press de hombro en máquina',inc:5},{id:'press_arnold',name:'Press Arnold',inc:2},{id:'press_hombro_smith',name:'Press de hombro en Smith',inc:2.5}]},
  {sid:'a5',sets:3,min:12,max:15,rest:60,type:'w',note:'La clave de unos hombros anchos. Sube hasta la altura del hombro, sin impulso.',alts:[
    {id:'elev_lat',name:'Elevaciones laterales',inc:1},{id:'elev_lat_polea',name:'Elevaciones laterales en polea',inc:1.25},{id:'elev_lat_maq',name:'Elevaciones laterales en máquina',inc:2.5},{id:'elev_lat_sentado',name:'Elevaciones laterales sentado',inc:1}]},
  {sid:'a6',sets:3,min:8,max:12,rest:75,type:'w',note:'Sin balanceo, bajada lenta. Bíceps = brazo grande.',alts:[
    {id:'curl_z',name:'Curl con barra Z',inc:2.5},{id:'curl_manc',name:'Curl con mancuernas',inc:1},{id:'curl_polea',name:'Curl en polea',inc:2.5},{id:'curl_predicador',name:'Curl en banco Scott (predicador)',inc:2.5},{id:'curl_bayesian',name:'Curl en polea por detrás del cuerpo',inc:1.25}]},
  {sid:'a7',sets:3,min:10,max:15,rest:60,type:'w',note:'Codos pegados. El tríceps es 2/3 del brazo.',alts:[
    {id:'ext_cuerda',name:'Extensión de tríceps con cuerda',inc:2.5},{id:'press_frances',name:'Press francés',inc:2.5},{id:'ext_barra',name:'Extensión en polea con barra',inc:2.5},{id:'press_cerrado',name:'Press de banca agarre cerrado',inc:2.5},{id:'ext_unilateral',name:'Extensión unilateral en polea',inc:1.25}]},
  {sid:'a8',sets:3,min:10,max:15,rest:60,type:'bw',note:'Colgado también entrena el agarre para las dominadas. Sin balancearte.',alts:[
    {id:'elev_piernas',name:'Elevaciones de piernas colgado',inc:0},{id:'rueda',name:'Rueda abdominal',inc:0},{id:'crunch_maq',name:'Crunch en máquina',inc:2.5,type:'w'},{id:'rodillas_colgado',name:'Rodillas al pecho colgado',inc:0},{id:'crunch_declinado',name:'Crunch declinado',inc:0}]}
 ]},
 B:{ name:'Día B · Volumen', sub:'Dominadas volumen · Pecho alto · Espalda ancha · Hombro · Brazos · Abdomen', slots:[
  {sid:'b1',sets:4,min:6,max:10,rest:120,type:'lastre',main:true,note:'Volumen: deja 1-2 en recámara, no llegues al fallo. Sumar series limpias es lo que te lleva a 17.',alts:[
    {id:'dom_supinas',name:'Dominadas supinas',inc:2.5},{id:'dom_neutras_v',name:'Dominadas neutras',inc:2.5},{id:'dom_pausa',name:'Dominadas con pausa arriba (2 s)',inc:2.5},{id:'dom_cerradas',name:'Dominadas agarre cerrado',inc:2.5}]},
  {sid:'b2',sets:4,min:8,max:12,rest:120,type:'w',main:true,note:'Pecho alto: el que se ve con camiseta. Banco a 30°.',alts:[
    {id:'press_incl_manc',name:'Press inclinado con mancuernas',inc:2},{id:'press_incl_barra',name:'Press inclinado con barra',inc:2.5},{id:'press_incl_maq',name:'Press inclinado en máquina',inc:5},{id:'press_incl_smith',name:'Press inclinado en Smith',inc:2.5}]},
  {sid:'b3',sets:3,min:8,max:12,rest:90,type:'w',main:true,note:'Pecho arriba, lleva la barra a la clavícula. Espalda ancha y ayuda directa a las dominadas.',alts:[
    {id:'jalon_neutro',name:'Jalón agarre neutro cerrado',inc:2.5},{id:'jalon_ancho',name:'Jalón agarre ancho',inc:2.5},{id:'jalon_uni',name:'Jalón unilateral en polea',inc:1.25},{id:'jalon_supino',name:'Jalón agarre supino',inc:2.5}]},
  {sid:'b4',sets:3,min:10,max:12,rest:90,type:'w',note:'Aprieta escápulas 1 s atrás.',alts:[
    {id:'remo_polea',name:'Remo en polea baja',inc:2.5},{id:'remo_t',name:'Remo en T',inc:2.5},{id:'pullover',name:'Pullover en polea alta',inc:2.5},{id:'remo_maq_uni',name:'Remo unilateral en máquina',inc:2.5},{id:'remo_polea_ancho',name:'Remo en polea agarre ancho',inc:2.5}]},
  {sid:'b5',sets:3,min:8,max:12,rest:90,type:'lastre',note:'Torso algo inclinado: pecho bajo y tríceps.',alts:[
    {id:'fondos',name:'Fondos en paralelas',inc:2.5},{id:'cruces_polea',name:'Cruces en polea',inc:2.5,type:'w'},{id:'fondos_maq',name:'Fondos en máquina',inc:5,type:'w'},{id:'contractora',name:'Contractora (pec deck)',inc:5,type:'w'},{id:'press_declinado',name:'Press declinado',inc:2.5,type:'w'}]},
  {sid:'b6',sets:3,min:12,max:15,rest:60,type:'w',note:'Segundo día de hombro lateral: así crecen.',alts:[
    {id:'elev_lat_polea',name:'Elevaciones laterales en polea',inc:1.25},{id:'elev_lat',name:'Elevaciones laterales',inc:1},{id:'elev_lat_maq',name:'Elevaciones laterales en máquina',inc:2.5},{id:'elev_lat_sentado',name:'Elevaciones laterales sentado',inc:1}]},
  {sid:'b7',sets:3,min:12,max:15,rest:60,type:'w',note:'Hombro trasero: hombros anchos y sanos.',alts:[
    {id:'face_pull',name:'Face pull con cuerda',inc:2.5},{id:'pajaros',name:'Pájaros con mancuernas',inc:1},{id:'contractora_inv',name:'Contractora inversa',inc:2.5},{id:'pajaros_polea',name:'Pájaros en polea cruzada',inc:1.25}]},
  {sid:'b8',sets:3,min:10,max:12,rest:60,type:'w',note:'Braquial y antebrazo: brazo más grueso y más agarre.',alts:[
    {id:'curl_martillo',name:'Curl martillo',inc:1},{id:'curl_inclinado',name:'Curl inclinado en banco',inc:1},{id:'curl_cuerda',name:'Curl martillo en polea con cuerda',inc:2.5},{id:'curl_concentrado',name:'Curl concentrado',inc:1},{id:'curl_inverso',name:'Curl invertido con barra Z',inc:2.5}]},
  {sid:'b9',sets:3,min:10,max:15,rest:60,type:'w',note:'Cerca de la cabeza estira el tríceps largo: el que da volumen.',alts:[
    {id:'ext_overhead',name:'Extensión por encima de la cabeza en polea',inc:2.5},{id:'ext_cuerda',name:'Extensión de tríceps con cuerda',inc:2.5},{id:'patada',name:'Patada de tríceps',inc:1},{id:'press_frances_manc',name:'Press francés con mancuernas',inc:1}]},
  {sid:'b10',sets:3,min:12,max:15,rest:60,type:'w',note:'Enrolla la columna, no tires con los brazos.',alts:[
    {id:'crunch_polea',name:'Crunch en polea alta',inc:2.5},{id:'rueda_b',name:'Rueda abdominal',inc:0,type:'bw'},{id:'elev_banco',name:'Elevaciones de piernas en banco',inc:0,type:'bw'},{id:'pallof',name:'Pallof press en polea (antirrotación)',inc:2.5}]}
 ]}
};

/* Tercer día: para las tres sesiones semanales hasta marzo. */
ROUTINE.C = {name: 'Día C · Dominadas y brazos', sub: 'Técnica de dominadas · Remo · Hombro · Brazos · Abdomen', slots: [
  {sid:'c1',sets:6,min:3,max:5,rest:90,type:'lastre',main:true,note:'Sin llegar al fallo: la mitad de tu máximo en cada serie, todas perfectas. Es práctica, no sufrimiento.',alts:[
    {id:'dom_submax',name:'Dominadas pronas submáximas',inc:0},{id:'dom_excentricas',name:'Excéntricas de 5 segundos',inc:0},{id:'dom_goma',name:'Dominadas con goma, rápidas',inc:0},{id:'jalon_pesado',name:'Jalón pesado al pecho',inc:2.5,type:'w'}]},
  {sid:'c2',sets:4,min:8,max:12,rest:90,type:'w',note:'Pecho apoyado: la espalda trabaja sin cargar la lumbar.',alts:[
    {id:'remo_pecho',name:'Remo con pecho apoyado',inc:2},{id:'remo_polea',name:'Remo en polea baja',inc:2.5},{id:'remo_maquina',name:'Remo en máquina',inc:5}]},
  {sid:'c3',sets:3,min:8,max:12,rest:90,type:'w',note:'Sube sin arquear la espalda.',alts:[
    {id:'press_militar',name:'Press militar con barra',inc:2.5},{id:'press_hombro_manc',name:'Press de hombro con mancuernas',inc:2},{id:'press_hombro_maq',name:'Press de hombro en máquina',inc:5}]},
  {sid:'c4',sets:4,min:12,max:15,rest:60,type:'w',note:'Hasta la altura del hombro, sin impulso.',alts:[
    {id:'elev_lat_polea',name:'Elevaciones laterales en polea',inc:1.25},{id:'elev_lat',name:'Elevaciones laterales',inc:1},{id:'face_pull',name:'Face pull con cuerda',inc:2.5}]},
  {sid:'c5',sets:3,min:8,max:12,rest:75,type:'w',note:'Bajada lenta.',alts:[
    {id:'curl_inclinado',name:'Curl inclinado en banco',inc:1},{id:'curl_z',name:'Curl con barra Z',inc:2.5},{id:'curl_martillo',name:'Curl martillo',inc:1}]},
  {sid:'c6',sets:3,min:10,max:15,rest:60,type:'w',note:'Codos quietos.',alts:[
    {id:'ext_overhead',name:'Extensión por encima de la cabeza en polea',inc:2.5},{id:'ext_cuerda',name:'Extensión de tríceps con cuerda',inc:2.5},{id:'press_frances',name:'Press francés',inc:2.5}]},
  {sid:'c7',sets:3,min:20,max:40,rest:60,type:'bw',note:'Agarre: aguanta colgado. Cuenta segundos en vez de repeticiones.',alts:[
    {id:'colgado',name:'Colgado de la barra (segundos)',inc:0},{id:'elev_piernas',name:'Elevaciones de piernas colgado',inc:0},{id:'rueda',name:'Rueda abdominal',inc:0}]}
]};
const GYM = {A: ['Gym A', 'Fuerza · dominadas pesadas'], B: ['Gym B', 'Volumen · espalda y pecho alto'], C: ['Gym C', 'Técnica de dominadas y brazos'], S: ['Series', '1000 m'], R: ['Rodaje', 'Suave']};
function gymNames() { return Object.fromEntries(Object.entries(GYM).map(([k, v]) => [k, v[0]])); }
/* Plan de 1000 m: 12 semanas; test en la 4, la 8 y la 12. */
const RUN_S = [[6,400,1.05,90],[5,600,1.05,120],[8,300,1.03,60],null,[5,500,1.02,120],[4,600,1.00,150],[6,400,0.99,90],null,[4,400,0.97,120],[3,600,0.98,180],[5,300,0.95,150],null];
const RUN_R = [25,28,30,22,32,35,35,25,35,38,30,20];
const clock = s => Math.floor(Math.round(s) / 60) + ':' + pad(Math.round(s) % 60);
const parseClock = v => { const m = String(v).trim().match(/^(\d+)[:.,'](\d{1,2})$/); return m ? +m[1] * 60 + +m[2] : NaN; };

let session = null, gweek = '';
const sessionsOf = () => {
  const out = [];
  for (const w in S.gym.weeks) for (const t in S.gym.weeks[w]) if (S.gym.weeks[w][t] != null) out.push({w: w, t: t, d: add(w, S.gym.weeks[w][t]), log: S.gym.log[w + '|' + t]});
  return out.sort((a, b) => a.d < b.d ? -1 : 1);
};
const gymStreak = () => { let n = 0; for (const x of sessionsOf().filter(x => x.d < T() || x.log).reverse()) { if (x.log && x.log.ok) n++; else break; } return n; };
const runWeek = () => Object.keys(S.gym.log).filter(k => k.endsWith('|S') && S.gym.log[k].ok).length % 12;
const slotAlt = sl => sl.alts[(S.gym.choice[sl.sid] || 0) % sl.alts.length];
function sessionCard(x) {
  const g = GYM[x.t], v = x.w + ',' + x.t;
  return card(`<h2>${g[0]}</h2><div class="so">${g[1]} · ${nice(x.d)}</div>` + (x.log ?
    `<div class="${x.log.ok ? 'ok' : 'so'}">${x.log.ok ? '✔ Hecho' : 'Saltado'}</div>` + btn('Deshacer', 'gundo', v, 'sm') :
    btn('Empezar', 'gopen', v, 'p') + btn('Hoy no puedo / no quiero', 'gcant', v)));
}
function screenGymHoy() {
  const d = T(), all = sessionsOf(), now = all.filter(x => x.d === d), next = all.find(x => !x.log && x.d > d);
  const missed = all.filter(x => !x.log && x.d < d && x.d >= add(d, -7)).pop();
  const best = S.gym.pulls.reduce((m, p) => Math.max(m, p.reps), 0);
  let h = head('Gimnasio') + card(`<div class="row"><span><div class="so">Seguidas</div><div class="big ac">${gymStreak()}</div></span><span><div class="so">Dominadas</div><div class="big">${best || '–'}</div><div class="so">objetivo 17</div></span></div><div class="bar"><div style="width:${Math.min(100, best / 17 * 100)}%"></div></div>`);
  if (missed) h += card(`<h2 class="red">Quedó pendiente ${GYM[missed.t][0]} del ${DL[dow(missed.d)]}</h2>` + btn('Sí lo hice', 'gdone', missed.w + ',' + missed.t) + btn('Pasarlo a hoy', 'gtoday', missed.w + ',' + missed.t, 'p') + btn('No pude', 'gskip', missed.w + ',' + missed.t));
  if (!S.gym.weeks[monday(d)]) h += card('<h2>Organiza tu semana</h2><div class="so">3 días de gym y 2 de carrera, según tu trabajo.</div>' + btn('Elegir días', 'tab', 1, 'p'));
  else h += now.length ? now.map(sessionCard).join('') : card('Hoy no tienes nada puesto. Descansar también entrena.' + (next ? `<div class="so">Siguiente: ${GYM[next.t][0]}, ${nice(next.d)}</div>` : ''));
  h += card('<h2>Entrenar ahora</h2><div class="wrap">' + Object.keys(GYM).map(t => btn(GYM[t][0], 'gfree', t)).join('') + '</div>');
  h += btn('Descargar la rutina en PDF', 'pdf');
  return h;
}
function screenGymSemana() {
  const d = T(), m = gweek || monday(d), w = S.gym.weeks[m] || {};
  let h = head('Tu semana') + `<div class="row" style="margin-top:10px">${btn('‹', 'gweek', -7, 'sm')}<b>${short(m)} al ${short(add(m, 6))}</b>${btn('›', 'gweek', 7, 'sm')}</div>`;
  h += card('<h2>Tu trabajo</h2>' + DL.map((n, i) => { const x = add(m, i), s = shiftOf(S, x); return `<div class="so">${n} ${short(x)}: ${S.shifts[x] === 'L' ? 'libre' : s ? hm(s[0]) + '–' + hm(s[1]) : 'sin poner'}</div>`; }).join('') + btn('Cambiar horarios', 'go', 'turnos'));
  for (const t in GYM) h += card(`<h2>${GYM[t][0]}</h2><div class="so">${GYM[t][1]}</div><div class="seg">` + 'LMXJVSD'.split('').map((n, i) => `<button class="${w[t] === i ? 'on' : ''}" data-a="gday" data-v="${t},${i}">${n}</button>`).join('') + '</div>');
  h += btn('Proponme los días', 'gpropose', '', 'p') + btn('Copiar la semana anterior', 'gcopy');
  return h;
}
function screenGymProgreso() {
  const g = S.gym, pulls = g.pulls.slice().sort((a, b) => a.d < b.d ? -1 : 1), runs = g.runs.slice().sort((a, b) => a.d < b.d ? -1 : 1);
  let h = head('Progreso');
  h += card('<h2>Dominadas</h2>' + (pulls.length ? pulls.slice(-8).map(p => `<div class="row"><span class="so">${short(p.d)}</span><b>${p.reps}</b></div><div class="bar"><div style="width:${Math.min(100, p.reps / 17 * 100)}%"></div></div>`).join('') : '<div class="so">Haz un test: máximo de repeticiones limpias.</div>') + btn('Apuntar test de dominadas', 'pull', '', 'p'));
  h += card('<h2>1000 m</h2>' + (runs.length ? runs.slice(-8).map(r => `<div class="row"><span class="so">${short(r.d)}</span><b class="${r.sec <= 204 ? 'ok' : 'am'}">${clock(r.sec)}</b></div>`).join('') : '<div class="so">Apunta tu última marca para calcular los ritmos.</div>') + '<div class="so">5 puntos: 3:24 · 10 puntos: 2:54</div>' + btn('Apuntar marca', 'run', '', 'p'));
  const ids = Object.keys(g.kg);
  if (ids.length) {
    const names = {};
    Object.values(ROUTINE).forEach(r => r.slots.forEach(s => s.alts.forEach(a => names[a.id] = a.name)));
    h += card('<h2>Tus pesos</h2>' + ids.map(id => { const l = g.kg[id], a = l[0], b = l[l.length - 1]; return `<div style="margin-top:8px">${names[id] || id}<div class="so">Última: ${b.kg} kg × ${b.reps} (${short(b.d)})${l.length > 1 ? ' · empezaste con ' + a.kg + ' kg' : ''}</div></div>`; }).join(''));
  }
  return h;
}
function runSession() {
  const i = runWeek(), mark = S.gym.runs.length ? S.gym.runs.slice().sort((a, b) => a.d < b.d ? -1 : 1).pop().sec : 0;
  if (session.t === 'R') return card(`<h2>Rodaje ${RUN_R[i]} minutos</h2><div class="so">Suave: tienes que poder hablar mientras corres.</div>`);
  if (!RUN_S[i]) return card('<h2>Semana de test</h2><div>Calienta bien y corre un 1000 a tope.</div>' + btn('Apuntar mi tiempo', 'run', '', 'p'));
  const [n, m, f, restS] = RUN_S[i];
  if (!mark) return card('<h2>Falta tu marca</h2><div class="so">Dime tu último 1000 y calculo los ritmos.</div>' + btn('Apuntar marca', 'run', '', 'p'));
  const goal = Math.max(174, mark - 6);
  return card(`<h2>${n} series de ${m} m</h2><div class="big ac">${clock(goal * m / 1000 * f)}</div><div class="so">cada serie · descanso ${restS} s</div>` +
    Array.from({length: n}, (_, k) => `<button class="set ${k < (session.sets.run || 0) ? 'on' : ''}" data-a="set" data-v="run,${k},${restS}">${k + 1}</button>`).join(''));
}
function screenSession() {
  const t = session.t;
  let h = `<div class="row">${btn('‹ Volver', 'gclose', '', 'sm')}${btn('⌂ Inicio', 'go', 'home', 'sm')}</div><h1 style="margin-top:10px">${GYM[t][0]}</h1><div class="so">${session.express ? 'Versión exprés' : GYM[t][1]}</div>`;
  h += card(t === 'S' || t === 'R' ? 'Calienta 10 minutos: trote suave, movilidad y 3 aceleraciones.' : 'Calienta 8 minutos: remo o bici, movilidad de hombro y 2 series ligeras del primer ejercicio.');
  if (t === 'S' || t === 'R') h += runSession();
  else {
    let slots = ROUTINE[t].slots;
    if (session.express) slots = slots.slice(0, 4);
    for (const sl of slots) {
      const a = slotAlt(sl), sets = session.express ? 2 : sl.sets, l = S.gym.kg[a.id] || [], last = l[l.length - 1], type = a.type || sl.type;
      const up = last && type !== 'bw' && a.inc && last.reps >= sl.max;
      h += card(`<h2>${a.name}</h2><div class="ac">${sets} × ${sl.min}–${sl.max}</div><div class="so">${sl.note}</div>` +
        Array.from({length: sets}, (_, k) => `<button class="set ${k < (session.sets[sl.sid] || 0) ? 'on' : ''}" data-a="set" data-v="${sl.sid},${k},${sl.rest}">${k + 1}</button>`).join('') +
        (last ? `<div class="so" style="margin-top:8px">Última vez: ${type === 'bw' ? '' : last.kg + ' kg × '}${last.reps}${up ? ` · <b class="ok">hoy sube a ${Math.round((last.kg + a.inc) * 100) / 100} kg</b>` : ''}</div>` : '') +
        `<div class="wrap">${btn('Apuntar serie', 'kg', a.id + ',' + type)}${sl.alts.length > 1 ? btn('Ocupado / otra', 'gother', sl.sid) : ''}</div>`);
    }
  }
  h += btn('Sesión terminada', 'gfin', '', 'p');
  return h;
}
function routineHtml() {
  return '<h1>Mi rutina</h1>' + ['A','B','C'].map(k => `<h2>${ROUTINE[k].name}</h2><table border="1" cellspacing="0" cellpadding="5" width="100%"><tr><th>Ejercicio</th><th>Series × reps</th><th>Descanso</th><th>Variantes</th></tr>` +
    ROUTINE[k].slots.map(s => `<tr><td>${s.alts[0].name}</td><td>${s.sets} × ${s.min}–${s.max}</td><td>${s.rest} s</td><td>${s.alts.slice(1).map(a => a.name).join(', ')}</td></tr>`).join('') + '</table>').join('') +
    '<h2>Carrera 1000 m</h2><table border="1" cellspacing="0" cellpadding="5" width="100%"><tr><th>Semana</th><th>Series</th><th>Rodaje</th></tr>' + RUN_S.map((r, i) => `<tr><td>${i + 1}</td><td>${r ? r[0] + ' × ' + r[1] + ' m, ' + r[3] + ' s' : 'Test de 1000 m'}</td><td>${RUN_R[i]} min</td></tr>`).join('') + '</table>';
}

/* Descanso entre series: solo cuenta mientras miras la app. */
let restEnd = 0, restTick = null;
function restTimer(seconds) {
  restEnd = Date.now() + seconds * 1000;
  const el = document.getElementById('timer');
  clearInterval(restTick);
  const paint = () => {
    const left = Math.round((restEnd - Date.now()) / 1000);
    if (left <= 0) { clearInterval(restTick); el.style.display = 'none'; N.vibrate(); return; }
    el.style.display = 'block'; el.textContent = 'Descanso ' + clock(left) + ' · toca para saltar';
  };
  el.onclick = () => { clearInterval(restTick); el.style.display = 'none'; };
  paint(); restTick = setInterval(paint, 500);
}
const key = v => { const [w, t] = v.split(','); return {w: w, t: t, k: w + '|' + t}; };
function openSession(w, t, express) { view = 'gym'; session = {w: w, t: t, express: !!express, sets: S.gym.sets[w + '|' + t + '|' + T()] || {}}; render(); window.scrollTo(0, 0); }
Object.assign(acts, {
  gopen: v => { const x = key(v); openSession(x.w, x.t); },
  gfree: t => openSession('libre-' + T(), t),
  gclose: () => { session = null; render(); },
  gdone: v => { S.gym.log[key(v).k] = {ok: true}; changed(); },
  gskip: v => { S.gym.log[key(v).k] = {ok: false}; changed(); },
  gundo: v => { delete S.gym.log[key(v).k]; changed(); },
  gtoday: v => { const x = key(v), d = T(), m = monday(d); delete S.gym.weeks[x.w][x.t]; (S.gym.weeks[m] = S.gym.weeks[m] || {})[x.t] = dow(d); changed(); },
  gcant: v => {
    const x = key(v);
    sheet('<h2>Vale. ¿Qué hacemos?</h2><button id="a" class="p">Hacer la versión corta (25 min)</button><button id="b">Pasarlo a mañana</button><button id="c">Saltármelo</button><button id="no">Cancelar</button>', s => {
      s.querySelector('#a').onclick = () => { close(); openSession(x.w, x.t, true); };
      s.querySelector('#b').onclick = () => {
        const next = add(add(x.w, S.gym.weeks[x.w][x.t]), 1), m = monday(next);
        delete S.gym.weeks[x.w][x.t]; (S.gym.weeks[m] = S.gym.weeks[m] || {})[x.t] = dow(next); close(); changed();
        note('No pasa nada', 'Hoy no has podido. Mañana, a por él y un poco mejor.');
      };
      s.querySelector('#c').onclick = () => { S.gym.log[x.k] = {ok: false}; close(); changed(); note('No pasa nada', 'Hoy no has podido. El próximo entreno, a tope.'); };
      s.querySelector('#no').onclick = close;
    });
  },
  set: v => {
    const [id, k, restS] = v.split(','), have = session.sets[id] || 0;
    session.sets[id] = +k < have ? +k : +k + 1;
    S.gym.sets[session.w + '|' + session.t + '|' + T()] = session.sets;
    save(); render();
    if (session.sets[id] > have) restTimer(+restS);
  },
  kg: v => {
    const [id, type] = v.split(','), l = S.gym.kg[id] || [], last = l[l.length - 1] || {};
    ask('Tu mejor serie', (type === 'bw' ? [] : [['k', type === 'lastre' ? 'Lastre en kg (0 = sin lastre)' : 'Peso en kg', last.kg, 'text', 'decimal']]).concat([['r', 'Repeticiones', last.reps, 'number', 'numeric']]), s => {
      const reps = parseInt(val(s, 'r'), 10), kg = type === 'bw' ? 0 : parseFloat(val(s, 'k').replace(',', '.'));
      if (!(reps > 0) || !(kg >= 0)) return 'Revisa los números';
      (S.gym.kg[id] = S.gym.kg[id] || []).push({d: T(), kg: kg, reps: reps}); close(); changed();
    });
  },
  gother: sid => { S.gym.choice[sid] = (S.gym.choice[sid] || 0) + 1; changed(); },
  gfin: () => { S.gym.log[session.w + '|' + session.t] = {ok: true}; if (session.w.startsWith('libre-')) { const d = T(), m = monday(d); (S.gym.weeks[m] = S.gym.weeks[m] || {})[session.t] = dow(d); S.gym.log[m + '|' + session.t] = {ok: true}; delete S.gym.log[session.w + '|' + session.t]; } session = null; changed(); note('Hecho 💪', 'Sumado. Cada sesión cuenta.'); },
  gweek: v => { gweek = add(gweek || monday(T()), +v); render(); },
  gday: v => {
    const [t, i] = v.split(','), m = gweek || monday(T()), w = S.gym.weeks[m] = S.gym.weeks[m] || {};
    if (w[t] === +i) delete w[t]; else w[t] = +i;
    changed();
  },
  gcopy: () => { const m = gweek || monday(T()), prev = S.gym.weeks[add(m, -7)]; if (!prev) return note('No hay', 'La semana anterior está vacía.'); S.gym.weeks[m] = Object.assign({}, prev); changed(); },
  gpropose: () => {
    const m = gweek || monday(T()), from = m < T() ? T() : m;
    // Primero los días libres o con menos curro; luego se reparten para no juntar fuerza.
    const free = [0,1,2,3,4,5,6].map(i => add(m, i)).filter(d => d >= from)
      .map(d => ({i: dow(d), load: S.shifts[d] === 'L' ? 0 : shiftOf(S, d) ? shiftOf(S, d)[1] - shiftOf(S, d)[0] : 240}))
      .sort((a, b) => a.load - b.load || a.i - b.i).slice(0, 5).map(x => x.i).sort();
    const w = {};
    ['A','S','B','R','C'].slice(0, free.length).forEach((t, n) => w[t] = free[n]);
    S.gym.weeks[m] = w; changed();
    note('Propuesta puesta', 'Cámbiala como quieras tocando los días.');
  },
  pull: () => ask('Test de dominadas', [['r', 'Repeticiones limpias', '', 'number', 'numeric']], s => {
    const r = parseInt(val(s, 'r'), 10);
    if (!(r >= 0 && r < 60)) return 'Revisa el número';
    S.gym.pulls.push({d: T(), reps: r}); close(); changed();
  }),
  run: () => ask('Tu 1000 m', [['t', 'Tiempo (min:seg), ej. 3:20', '']], s => {
    const sec = parseClock(val(s, 't'));
    if (!(sec >= 140 && sec <= 420)) return 'Ponlo como 3:20';
    S.gym.runs.push({d: T(), sec: sec}); close(); changed();
  }),
  pdf: () => N.print(routineHtml())
});

/* ---------- mi camino: del 30 de diciembre al 26 de septiembre ---------- */
const FIRST = '2026-12-30';
function dayState(d, today) {
  if (rest(d)) return 'rest';
  if (S.moved[d]) return 'moved';
  if (d > today || d < S.start) return 'future';
  const q = quota(S, d, today, events), left = pending(S, d, today, events);
  return !left ? 'ok' : left < q.generals + q.topics ? 'half' : d === today ? 'future' : d === S.start ? 'future' : 'fail';
}
const DOT = {ok: '#1f9d5c', half: '#b7791f', fail: '#c0392b', rest: '#3b82f6', moved: '#8b5cf6', future: '#22242f'};
function totals(today) {
  let ok = 0, best = 0, row = 0;
  for (let d = S.start; d <= today && d <= END; d = add(d, 1)) {
    if (isOff(S, d)) continue;
    if (done(S, d, today, events)) { ok++; row++; best = Math.max(best, row); } else if (d < today) row = 0;
  }
  return {ok: ok, best: best, hours: S.study.reduce((a, x) => a + x.min, 0) / 60, tests: S.exams.length,
    topics: new Set(S.study.map(x => x.tema).concat(S.exams.map(e => e.tema)).filter(Boolean)).size,
    gym: Object.keys(S.gym.log).filter(k => !k.startsWith('libre-') && S.gym.log[k].ok).length,
    pulls: S.gym.pulls.reduce((m, p) => Math.max(m, p.reps), 0), run: S.gym.runs.reduce((m, r) => Math.min(m, r.sec), 999),
    med: mean(S.exams), nine: S.exams.some(e => e.s >= 9)};
}
function trophies(t) {
  const goal = (name, have, need) => ({name: name, have: Math.min(Math.floor(have), need), need: need});
  return [goal('Primer día cumplido', t.ok, 1), goal('7 días seguidos', t.best, 7), goal('30 días seguidos', t.best, 30), goal('100 días cumplidos', t.ok, 100),
    goal('200 días cumplidos', t.ok, 200), goal('10 horas de estudio', t.hours, 10), goal('100 horas de estudio', t.hours, 100), goal('500 horas de estudio', t.hours, 500),
    goal('50 tests', t.tests, 50), goal('200 tests', t.tests, 200), goal('500 tests', t.tests, 500), goal('10 temas tocados', t.topics, 10), goal('Los 45 temas', t.topics, 45),
    goal('Un 9 o más', t.nine ? 1 : 0, 1), goal('Media de 7,5 con 20 tests', t.tests >= 20 && t.med >= TARGET ? 1 : 0, 1), goal('30 entrenos', t.gym, 30),
    goal('100 entrenos', t.gym, 100), goal('17 dominadas', t.pulls, 17), goal('1000 m en 3:24', t.run <= 204 ? 1 : 0, 1)];
}
function weekly() {
  const by = {};
  for (const e of S.exams) (by[monday(e.d)] = by[monday(e.d)] || []).push(e);
  return Object.keys(by).sort().map(w => mean(by[w]));
}
function screenCamino() {
  const today = T(), n = daysLeft(today), all = diff(FIRST, END) + 1, gone = Math.max(0, Math.min(all, diff(FIRST, today))), t = totals(today);
  let h = head('Mi camino') + card(`<div class="so">Te quedan</div><div class="big ac">${n}</div><div>días hasta tu objetivo</div><div class="bar"><div style="width:${gone / all * 100}%"></div></div><div class="so">Recorrido: ${Math.round(gone / all * 100)} %</div>`);
  h += card(`<div class="row"><div><div class="so">Días cumplidos</div><h1 class="ok">${t.ok}</h1></div><div><div class="so">Mejor racha</div><h1>${t.best}</h1></div><div><div class="so">Horas</div><h1>${Math.round(t.hours)}</h1></div></div>`);
  const w = weekly().slice(-40);
  if (w.length > 1) {
    const y = s => 100 - s * 10, x = i => i * 300 / (w.length - 1), up = w[w.length - 1] - w[0];
    h += card(`<h2>Tu curva, semana a semana</h2><svg viewBox="-4 -6 308 112" width="100%"><line x1="0" x2="300" y1="${y(TARGET)}" y2="${y(TARGET)}" stroke="#3ddc84" stroke-dasharray="5 5"/>` +
      `<polyline fill="none" stroke="#ff5a36" stroke-width="3" points="${w.map((s, i) => x(i) + ',' + y(s)).join(' ')}"/>${w.map((s, i) => `<circle cx="${x(i)}" cy="${y(s)}" r="3.5" fill="${tone(s)}"/>`).join('')}</svg>` +
      `<div class="${up >= 0 ? 'ok' : 'am'}">${up >= 0 ? '▲ Has subido ' + fmt(up) : '▼ Has bajado ' + fmt(-up) + ': toca remontar'}</div>`);
  } else h += card('<h2>Tu curva, semana a semana</h2><div class="so">Aparece cuando tengas notas de dos semanas distintas.</div>');
  h += '<div class="so" style="margin-top:12px">Verde hecho · ámbar a medias · rojo nada · azul descanso · morado aplazado</div>';
  let m = date('2026-12-01');
  while (iso(m) <= END) {
    const y = m.getFullYear(), mo = m.getMonth(), len = new Date(y, mo + 1, 0).getDate();
    let g = '<div></div>'.repeat(dow(iso(m)));
    for (let i = 1; i <= len; i++) {
      const x = y + '-' + pad(mo + 1) + '-' + pad(i);
      g += x < FIRST || x > END ? '<div></div>' : `<div class="dot" style="background:${DOT[dayState(x, today)]}${x === today ? ';border:2px solid #fff' : ''}">${x === END ? '🎯' : i}</div>`;
    }
    if (iso(m) >= '2027-01-01' || today < '2027-01-01') h += card(`<h2>${MESES[mo]} ${y}</h2><div class="grid">${g}</div>`);
    m = new Date(y, mo + 1, 1, 12);
  }
  const list = trophies(t);
  h += card(`<h2>Logros · ${list.filter(a => a.have >= a.need).length} de ${list.length}</h2>` + list.map(a =>
    `<div class="row" style="margin-top:8px"><span class="${a.have >= a.need ? '' : 'so'}">${a.have >= a.need ? '🏅' : '🔒'} ${a.name}</span><span class="so">${a.have >= a.need ? '¡Conseguido!' : a.need > 1 ? a.have + ' / ' + a.need : ''}</span></div>`).join(''));
  return h;
}

/* ---------- armazón ---------- */
const SECTIONS = {
  tests: {tabs: [['Hoy', screenHoy], ['Objetivos', screenPuntos]]},
  study: {tabs: [['Progreso', screenProgreso], ['Temas', screenTemas], ['Diario', screenDiario]]},
  gym: {tabs: [['Hoy', screenGymHoy], ['Semana', screenGymSemana], ['Progreso', screenGymProgreso]]}
};
function render() {
  const y = window.scrollY, sec = SECTIONS[view];
  document.body.className = view;
  const body = session ? screenSession() : sec ? sec.tabs[tab][1]() : view === 'turnos' ? screenTurnos() : view === 'ajustes' ? screenAjustes() : view === 'camino' ? screenCamino() : screenHome();
  document.getElementById('app').innerHTML = body + (sec ? '<nav>' + sec.tabs.map((t, i) => `<button class="${i === tab ? 'on' : ''}" data-a="tab" data-v="${i}">${t[0]}</button>`).join('') + '</nav>' : '') + '<div id="timer"></div>';
  if (restEnd > Date.now()) restTimer((restEnd - Date.now()) / 1000);
  window.scrollTo(0, y);
}
const baseTab = acts.tab;
acts.tab = v => { open_ = 0; baseTab(v); };
const baseGo = acts.go;
acts.go = v => { open_ = 0; gweek = ''; baseGo(v); };

function showFail() {
  const d = T();
  if (isOff(S, d) || S.failShown === d) return;
  const msg = failMessage(...fails(S, d, events));
  if (!msg) return;
  S.failShown = d; save();
  note('Has fallado', msg);
}
window.appMessage = note;
window.appResume = () => { load(); save(); render(); showFail(); };
window.appCant = () => { view = 'tests'; tab = 0; session = null; render(); acts.cant(); };
window.appBack = () => {
  if (document.querySelector('.sheet')) { close(); return true; }
  if (session) { session = null; render(); return true; }
  if (open_) { open_ = 0; render(); return true; }
  if (view !== 'home') { view = 'home'; tab = 0; render(); return true; }
  return false;
};

const style = document.createElement('style');
style.textContent = css;
document.head.appendChild(style);
load();
const reset = resetPruebas(S, T());
if (!S.reset2) { S.reset2 = true; if (S.manual.week === '2026-12-28') S.manual = {week: '', topics: ''}; }
save(); render(); showFail();
if (reset) setTimeout(() => note(reset === 'ok' ? 'Empiezas de cero' : 'Aplazados quitados', reset === 'ok' ? 'He dejado solo tu test del 4. Estudio, gimnasio y horarios siguen igual.' : 'No he encontrado el test del 4, así que no he borrado ningún test.'), 1800);
const splash = document.createElement('div');
splash.id = 'splash';
splash.innerHTML = `<div class="big ac" style="font-size:72px">${daysLeft(T())}</div><h2 style="margin-top:8px">días para tu objetivo</h2><div class="so">Hoy también.</div>`;
document.body.appendChild(splash);
setTimeout(() => { splash.style.opacity = 0; setTimeout(() => splash.remove(), 400); }, 900);
if (window.appOK) window.appOK();
})();
