import type { PageFaq, PageSection } from "./pages";
import { pagePath } from "./site";

function htmlToPlain(html: string): string {
  return html
    .replace(/<li>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/\s+/g, " ")
    .trim();
}

function section(title: string, html: string): PageSection {
  return { title, body: htmlToPlain(html), html };
}

const pFiniquito = pagePath("calculadora-finiquito");
const pLiquidacion = pagePath("calculadora-liquidacion");
const pAguinaldo = pagePath("calculadora-aguinaldo");
const pVacaciones = pagePath("calculadora-vacaciones");
const pSdi = pagePath("calculadora-sueldo-diario-integrado");
const pMetodologia = pagePath("metodologia");
const pDiferencia = pagePath("diferencia-finiquito-liquidacion");
const pRecibo = pagePath("recibo-finiquito-que-debe-incluir");
const pChecklist = pagePath("checklist-antes-firmar-finiquito");
const pSdiEjemplo = pagePath("salario-diario-integrado-ejemplo");
const pVacRenuncio = pagePath("vacaciones-si-renuncio");

export function finiquitoSections(): PageSection[] {
  return [
    section(
      "Qué incluye el finiquito",
      `<p>El finiquito suele incluir salarios pendientes, aguinaldo proporcional, vacaciones proporcionales y prima vacacional. PROFEDET también menciona la prima de antigüedad cuando proceda, por ejemplo en renuncia con 15 años o más de servicio.</p>
<p>En <strong>Calculadoras Laborales MX</strong>, el desglose bruto separa tres partidas principales —<strong>Salarios pendientes</strong>, <strong>Aguinaldo proporcional</strong> y <strong>Vacaciones y prima vacacional</strong>— para que puedas cotejar línea por línea el recibo que te entregue la empresa.</p>`,
    ),
    section(
      "Cómo usar la calculadora",
      `<p>Usa tu salario diario bruto, la fecha de ingreso, la fecha de salida y los días ya trabajados que aún no se pagaron. El resultado se muestra en pesos mexicanos.</p>
<ol class="steps">
  <li><strong>Captura tu salario diario bruto</strong> (si cobras por mes, divide el salario mensual bruto entre 30; si cobras por semana, entre 7).</li>
  <li><strong>Indica fecha de ingreso y fecha de salida o cálculo.</strong> La calculadora cuenta los días inclusivos del año calendario para el aguinaldo proporcional y los días del ciclo de servicio actual para vacaciones.</li>
  <li><strong>Escribe los días de salario pendientes</strong> de pago que ya trabajaste y aún no aparecen en nómina (si ya te cubrieron hasta el último día, captura 0).</li>
  <li><strong>Pulsa «Calcular estimación»</strong> y, si quieres guardar o compartir el borrador, utiliza el botón «Copiar desglose» debajo del resultado.</li>
</ol>`,
    ),
    section(
      "Ejemplo 1: finiquito con 2 años completos (valores iniciales de la calculadora)",
      `<p>Con los datos precargados del formulario puedes verificar cómo arma el total la herramienta:</p>
<ul>
  <li>Salario diario bruto: <strong>$500.00</strong></li>
  <li>Fecha de ingreso: <strong>2024-01-15</strong> · Fecha de salida: <strong>2026-06-15</strong> (883 días considerados, 2 años completos)</li>
  <li>Días de salario pendientes: <strong>5</strong></li>
</ul>
<div class="table-wrap">
<table>
  <thead>
    <tr><th scope="col">Concepto en pantalla</th><th scope="col">Base aplicada por la herramienta</th><th scope="col">Monto bruto</th></tr>
  </thead>
  <tbody>
    <tr><td>Salarios pendientes</td><td>$500 × 5 días</td><td>$2,500.00</td></tr>
    <tr><td>Aguinaldo proporcional</td><td>$500 × 15 × 166 ÷ 365 (del 1 ene al 15 jun 2026)</td><td>$3,410.96</td></tr>
    <tr><td>Vacaciones y prima vacacional</td><td>14 días (2 años) × 152 ÷ 365 × $500 × 1.25</td><td>$3,643.84</td></tr>
    <tr><td><strong>Total estimado</strong></td><td>Suma exacta antes de redondeo visible</td><td><strong>$9,554.79</strong></td></tr>
  </tbody>
</table>
</div>
<p><em>Nota de redondeo:</em> la suma de las tres líneas redondeadas a dos decimales da $9,554.80, pero la herramienta suma los importes completos antes de formatear, por eso muestra <strong>$9,554.79</strong>. Puedes revisar la regla completa en <a href="${pMetodologia}">Metodología de cálculo</a>.</p>`,
    ),
    section(
      "Ejemplo 2: renuncia con menos de un año y salario mínimo general 2026",
      `<ul>
  <li>Salario mínimo general 2026: <strong>$315.04</strong> diarios (CONASAMI 2026; Zona Libre de la Frontera Norte: $440.87)</li>
  <li>Periodo trabajado: <strong>2026-01-01</strong> a <strong>2026-06-30</strong> (181 días inclusivos, 0 años completos)</li>
  <li>Días de salario pendientes: <strong>7</strong></li>
</ul>
<div class="table-wrap">
<table>
  <thead>
    <tr><th scope="col">Concepto en pantalla</th><th scope="col">Base aplicada</th><th scope="col">Monto bruto</th></tr>
  </thead>
  <tbody>
    <tr><td>Salarios pendientes</td><td>$315.04 × 7 días</td><td>$2,205.28</td></tr>
    <tr><td>Aguinaldo proporcional</td><td>$315.04 × 15 × 181 ÷ 365</td><td>$2,343.38</td></tr>
    <tr><td>Vacaciones y prima vacacional</td><td>12 días (primer año) × 181 ÷ 365 × $315.04 × 1.25</td><td>$2,343.38</td></tr>
    <tr><td><strong>Total estimado</strong></td><td>Estimación bruta en MXN</td><td><strong>$6,892.04</strong></td></tr>
  </tbody>
</table>
</div>
<p>En el primer año con prestaciones mínimas (12 días de vacaciones + 25% de prima vacacional = 15 días equivalentes), el bloque de vacaciones y prima coincide con el aguinaldo proporcional cuando la fecha de ingreso cae el mismo 1 de enero.</p>`,
    ),
    section(
      "Qué revisar antes de firmar un recibo de finiquito",
      `<ul>
  <li>Confirma que el documento separe salarios pendientes, <a href="${pAguinaldo}">aguinaldo proporcional</a>, <a href="${pVacaciones}">vacaciones proporcionales</a> y prima vacacional.</li>
  <li>Verifica si la salida corresponde a renuncia o despido: si existió despido sin causa, revisa la <a href="${pDiferencia}">diferencia entre finiquito y liquidación</a> antes de firmar.</li>
  <li>Consulta también nuestra guía de <a href="${pRecibo}">qué debe incluir el recibo de finiquito</a> y el <a href="${pChecklist}">checklist antes de firmar</a>.</li>
</ul>`,
    ),
    section(
      "Limitaciones del estimador",
      `<p>La herramienta no descuenta ISR, no calcula comisiones variables y asume prestaciones mínimas. Si tienes vacaciones acumuladas de años anteriores, bonos o prestaciones superiores, agrega esos conceptos por separado antes de aceptar un pago.</p>`,
    ),
  ];
}

export function liquidacionSections(): PageSection[] {
  return [
    section(
      "Conceptos estimados",
      `<p>En un despido, PROFEDET indica que la persona trabajadora puede solicitar reinstalación o indemnización de tres meses, además de prestaciones adeudadas como vacaciones, prima vacacional y aguinaldo. Esta calculadora muestra un escenario estimado con indemnización. La calculadora suma los conceptos del desglose sin preguntar por la causa de separación ni excluir automáticamente los que no correspondan a tu caso. Verifica cuáles son aplicables antes de usar el total como referencia.</p>`,
    ),
    section(
      "Prima de antigüedad",
      `<p>La estimación usa 12 días por año y aplica un tope de dos salarios mínimos diarios para el salario base de antigüedad. La calculadora completa el salario mínimo automáticamente según la fecha de salida y la zona seleccionada, pero siempre puedes editar el campo manualmente.</p>
<ul>
  <li><strong>Tope general 2026:</strong> 2 × $315.04 = <strong>$630.08 diarios</strong> · <strong>Tope ZLFN 2026:</strong> 2 × $440.87 = <strong>$881.74 diarios</strong>.</li>
  <li><strong>Tope general 2027 (desde el 1 de enero de 2027):</strong> 2 × $348.12 = <strong>$696.24 diarios</strong> · <strong>Tope ZLFN 2027:</strong> 2 × $462.91 = <strong>$925.82 diarios</strong>.</li>
</ul>
<p>Si tu salario diario bruto es menor al tope, se usa tu salario diario real; si lo supera, la calculadora limita esta partida al doble del salario mínimo capturado.</p>`,
    ),
    section(
      "Ejemplo 1: salario debajo del tope de dos salarios mínimos (valores iniciales)",
      `<ul>
  <li>Salario diario bruto: <strong>$500.00</strong> (menor al tope de $630.08)</li>
  <li>Ingreso: <strong>2024-01-15</strong> · Salida: <strong>2026-06-15</strong> (2 años completos, 883 días considerados)</li>
  <li>Días de salario pendientes: <strong>5</strong> · Salario mínimo tope: <strong>$315.04</strong></li>
</ul>
<div class="table-wrap">
<table>
  <thead>
    <tr><th scope="col">Partida en pantalla</th><th scope="col">Cálculo aplicado</th><th scope="col">Monto bruto</th></tr>
  </thead>
  <tbody>
    <tr><td>Indemnización constitucional estimada</td><td>$500 × 90 días</td><td>$45,000.00</td></tr>
    <tr><td>20 días por año trabajado</td><td>$500 × 20 × 2 años completos</td><td>$20,000.00</td></tr>
    <tr><td>Prima de antigüedad estimada</td><td>$500 × 12 × 2 años completos</td><td>$12,000.00</td></tr>
    <tr><td>Finiquito estimado</td><td>Salarios pendientes + aguinaldo + vacaciones y prima</td><td>$9,554.79</td></tr>
    <tr><td><strong>Total estimado</strong></td><td>Suma bruta de todas las partidas mostradas</td><td><strong>$86,554.79</strong></td></tr>
  </tbody>
</table>
</div>`,
    ),
    section(
      "Ejemplo 2: salario superior al tope de prima de antigüedad",
      `<p>Cuando el salario diario supera $630.08 (doble del salario mínimo general 2026), la prima de antigüedad se topa automáticamente:</p>
<ul>
  <li>Salario diario bruto: <strong>$1,000.00</strong> · Salario base topado para prima de antigüedad: <strong>$630.08</strong></li>
  <li>Ingreso: <strong>2023-01-01</strong> · Salida: <strong>2026-06-30</strong> (3 años completos, 1,277 días considerados)</li>
  <li>Días de salario pendientes: <strong>0</strong> · Salario mínimo tope: <strong>$315.04</strong></li>
</ul>
<div class="table-wrap">
<table>
  <thead>
    <tr><th scope="col">Partida en pantalla</th><th scope="col">Cálculo aplicado</th><th scope="col">Monto bruto</th></tr>
  </thead>
  <tbody>
    <tr><td>Indemnización constitucional estimada</td><td>$1,000 × 90 días</td><td>$90,000.00</td></tr>
    <tr><td>20 días por año trabajado</td><td>$1,000 × 20 × 3 años completos</td><td>$60,000.00</td></tr>
    <tr><td>Prima de antigüedad estimada</td><td>$630.08 (topado) × 12 × 3 años completos</td><td>$22,682.88</td></tr>
    <tr><td>Finiquito estimado</td><td>Aguinaldo proporcional + vacaciones y prima del ciclo</td><td>$17,356.16</td></tr>
    <tr><td><strong>Total estimado</strong></td><td>Estimación bruta en MXN</td><td><strong>$190,039.04</strong></td></tr>
  </tbody>
</table>
</div>`,
    ),
    section(
      "Finiquito vs. liquidación al revisar tu cálculo",
      `<div class="table-wrap">
<table>
  <thead>
    <tr><th scope="col">Concepto</th><th scope="col">Renuncia voluntaria (<a href="${pFiniquito}">Finiquito</a>)</th><th scope="col">Despido injustificado (Liquidación)</th></tr>
  </thead>
  <tbody>
    <tr><td>Salarios pendientes, aguinaldo y vacaciones proporcionales</td><td>Sí</td><td>Sí (en la línea de finiquito)</td></tr>
    <tr><td>Indemnización de 3 meses (90 días)</td><td>No</td><td>Sí, salvo acuerdo o reinstalación</td></tr>
    <tr><td>20 días por año</td><td>No</td><td>Solo en supuestos específicos de ley o convenio</td></tr>
    <tr><td>Prima de antigüedad (12 días/año topados)</td><td>Solo con 15 años o más de servicio</td><td>Sí, con tope de 2 salarios mínimos</td></tr>
  </tbody>
</table>
</div>
<p>Amplía esta comparación en <a href="${pDiferencia}">Diferencia entre finiquito y liquidación</a> y verifica los supuestos de cálculo en <a href="${pMetodologia}">Metodología</a>.</p>`,
    ),
    section(
      "Cuándo pedir asesoría",
      `<p>Si el patrón argumenta una causa de rescisión, si firmaste documentos bajo presión o si hay salarios caídos, convenio o juicio, no uses solo esta cifra. Toma el resultado como una base para revisar tu caso con PROFEDET o un especialista.</p>`,
    ),
  ];
}

export function vacacionesSections(): PageSection[] {
  return [
    section(
      "Días de vacaciones",
      `<p>La tabla inicia con 12 días el primer año, sube dos días por año hasta el quinto y después aumenta dos días por cada cinco años de servicio.</p>
<div class="table-wrap">
<table>
  <thead>
    <tr><th scope="col">Antigüedad</th><th scope="col">Días mínimos de vacaciones</th></tr>
  </thead>
  <tbody>
    <tr><td>Año 1</td><td>12 días</td></tr>
    <tr><td>Año 2</td><td>14 días</td></tr>
    <tr><td>Año 3</td><td>16 días</td></tr>
    <tr><td>Año 4</td><td>18 días</td></tr>
    <tr><td>Año 5</td><td>20 días</td></tr>
    <tr><td>Años 6 a 10</td><td>22 días</td></tr>
    <tr><td>Años 11 a 15</td><td>24 días</td></tr>
    <tr><td>Años 16 a 20</td><td>26 días</td></tr>
    <tr><td>Años 21 a 25</td><td>28 días</td></tr>
  </tbody>
</table>
</div>`,
    ),
    section(
      "Prima vacacional",
      `<p>La prima vacacional mínima se estima como 25% del importe de vacaciones. Si tu contrato o política interna otorga un porcentaje mayor (por ejemplo 30% o 50%), ajusta únicamente la segunda línea del desglose multiplicando el importe de vacaciones por tu porcentaje real.</p>`,
    ),
    section(
      "Ejemplo 1: primer año con periodo parcial",
      `<ul>
  <li>Salario diario bruto: <strong>$500.00</strong></li>
  <li>Ingreso: <strong>2026-01-01</strong> · Salida o cálculo: <strong>2026-06-30</strong> (181 días del ciclo actual, base de 12 días)</li>
</ul>
<div class="table-wrap">
<table>
  <thead>
    <tr><th scope="col">Concepto en pantalla</th><th scope="col">Cálculo aplicado</th><th scope="col">Monto bruto</th></tr>
  </thead>
  <tbody>
    <tr><td>Vacaciones proporcionales</td><td>12 × (181 ÷ 365) × $500</td><td>$2,975.34</td></tr>
    <tr><td>Prima vacacional mínima</td><td>$2,975.34 × 25%</td><td>$743.84</td></tr>
    <tr><td><strong>Total estimado</strong></td><td>Vacaciones + prima vacacional</td><td><strong>$3,719.18</strong></td></tr>
  </tbody>
</table>
</div>`,
    ),
    section(
      "Ejemplo 2: 3 años completos y ciclo en curso",
      `<ul>
  <li>Salario diario bruto: <strong>$600.00</strong></li>
  <li>Ingreso: <strong>2023-01-15</strong> · Salida o cálculo: <strong>2026-06-15</strong> (3 años completos → base de 16 días; 152 días transcurridos desde el aniversario del 15 de enero de 2026)</li>
</ul>
<div class="table-wrap">
<table>
  <thead>
    <tr><th scope="col">Concepto en pantalla</th><th scope="col">Cálculo aplicado</th><th scope="col">Monto bruto</th></tr>
  </thead>
  <tbody>
    <tr><td>Vacaciones proporcionales</td><td>16 × (152 ÷ 365) × $600</td><td>$3,997.81</td></tr>
    <tr><td>Prima vacacional mínima</td><td>$3,997.81 × 25%</td><td>$999.45</td></tr>
    <tr><td><strong>Total estimado</strong></td><td>Vacaciones + prima vacacional</td><td><strong>$4,997.26</strong></td></tr>
  </tbody>
</table>
</div>`,
    ),
    section(
      "Qué periodo estima",
      `<p>La calculadora estima vacaciones proporcionales del ciclo de servicio actual. Si tienes días devengados de ciclos anteriores que no se han pagado o disfrutado, revísalos por separado con tus recibos y contrato. Para ver cómo encajan estas partidas en una renuncia, consulta <a href="${pVacRenuncio}">Vacaciones si renuncio</a> o la <a href="${pFiniquito}">calculadora de finiquito</a>.</p>`,
    ),
  ];
}

export function sdiSections(): PageSection[] {
  return [
    section(
      "Factor de integración",
      `<p>El factor suma salario base, aguinaldo mínimo proporcional diario y la parte diaria de vacaciones con prima vacacional mínima. Es una aproximación común para prestaciones mínimas.</p>
<blockquote>
  <p><strong>Fórmula aplicada:</strong> Factor aproximado = 1 + (15 ÷ 365) + (días de vacaciones × 0.25 ÷ 365).</p>
</blockquote>
<p>La pantalla muestra únicamente el monto de <strong>SDI estimado en MXN</strong> (no imprime el factor). Esta tabla de referencia muestra el factor aproximado y el SDI resultante para un salario diario de <strong>$500.00</strong>:</p>
<div class="table-wrap">
<table>
  <thead>
    <tr><th scope="col">Años completos</th><th scope="col">Días de vacaciones</th><th scope="col">Factor aproximado</th><th scope="col">SDI estimado ($500 diarios)</th></tr>
  </thead>
  <tbody>
    <tr><td>1 año</td><td>12 días</td><td>1.049315</td><td>$524.66</td></tr>
    <tr><td>2 años</td><td>14 días</td><td>1.050685</td><td>$525.34</td></tr>
    <tr><td>3 años</td><td>16 días</td><td>1.052055</td><td>$526.03</td></tr>
    <tr><td>4 años</td><td>18 días</td><td>1.053425</td><td>$526.71</td></tr>
    <tr><td>5 años</td><td>20 días</td><td>1.054795</td><td>$527.40</td></tr>
    <tr><td>6 a 10 años</td><td>22 días</td><td>1.056164</td><td>$528.08</td></tr>
  </tbody>
</table>
</div>`,
    ),
    section(
      "Ejemplos rápidos para verificar en la calculadora",
      `<ul>
  <li><strong>Ejemplo 1 (año 1):</strong> captura salario diario bruto <strong>500</strong> y «Años de antigüedad completos» <strong>1</strong>. La calculadora aplica 12 días de vacaciones y devuelve <strong>$524.66</strong>. Revisa el paso a paso completo en <a href="${pSdiEjemplo}">Salario diario integrado: ejemplo 2026</a>.</li>
  <li><strong>Ejemplo 2 (año 5):</strong> mantén salario diario bruto <strong>500</strong> y cambia «Años de antigüedad completos» a <strong>5</strong>. Al subir a 20 días de vacaciones, el SDI estimado sube a <strong>$527.40</strong>.</li>
</ul>`,
    ),
    section(
      "Cómo usar el campo «Años de antigüedad completos»",
      `<p>En esta pantalla el cálculo lee directamente el número capturado en <strong>«Años de antigüedad completos»</strong> junto con el salario diario bruto. Cambiar las fechas de ingreso o salida no modifica automáticamente el campo de años, así que ajusta ese número manualmente según tu antigüedad antes de pulsar «Calcular estimación».</p>`,
    ),
    section(
      "Uso práctico",
      `<p>El resultado es orientativo. Empresas y sistemas de nómina pueden usar prestaciones superiores, variables salariales o reglas de seguridad social adicionales. Si necesitas estimar un pago de salida o indemnización, compara este dato con la <a href="${pFiniquito}">calculadora de finiquito</a>, la <a href="${pLiquidacion}">calculadora de liquidación</a> y nuestra <a href="${pMetodologia}">metodología</a>.</p>`,
    ),
  ];
}

export const extraToolFaqs: Record<"finiquito" | "liquidacion" | "vacaciones" | "sdi", PageFaq> = {
  finiquito: {
    question: "¿Qué hago si mi empresa da más de 15 días de aguinaldo o más de 25% de prima?",
    answer:
      "Esta calculadora usa los mínimos de ley (15 días de aguinaldo y 25% de prima vacacional). Si tu contrato ofrece prestaciones superiores, toma cada partida del desglose y ajústala proporcionalmente con el dato de tu contrato antes de comparar el total.",
  },
  liquidacion: {
    question: "¿Por qué la prima de antigüedad se topa a dos salarios mínimos?",
    answer:
      "La herramienta limita el salario base de la prima de antigüedad al doble del salario mínimo diario capturado ($630.08 con el mínimo general 2026 de $315.04 u $881.74 en ZLFN con $440.87; y desde el 1 de enero de 2027, $696.24 en zona general con $348.12 o $925.82 en ZLFN con $462.91). El campo se rellena según la fecha de salida y la zona, y admite edición manual.",
  },
  vacaciones: {
    question: "¿La calculadora descuenta automáticamente los días de vacaciones que ya tomé?",
    answer:
      "No. La calculadora estima el total proporcional del ciclo actual sin descontar vacaciones disfrutadas ni sumar saldos pendientes de años previos. Si ya tomaste parte de tus días o tienes ciclos anteriores sin disfrutar, ajústalo con tus recibos.",
  },
  sdi: {
    question: "¿Por qué el SDI no cambia cuando modifico las fechas de ingreso o salida?",
    answer:
      "En la calculadora de SDI la fórmula toma únicamente el salario diario bruto y el campo manual «Años de antigüedad completos». Ajusta directamente ese campo al año de servicio que quieres revisar y pulsa «Calcular estimación».",
  },
};
