/* ============================================
   PolyEstadístico — Application Logic
   ============================================ */

/* ---------- Card Data ---------- */

const LOSS_CARDS = [
  { id: 'P1',  name: 'Fraude Estadístico',       consequence: 'Ve directamente a la cárcel.' },
  { id: 'P2',  name: 'Multa del Banco',           consequence: 'Debes pagar $200 al banco.' },
  { id: 'P3',  name: 'Cálculo mal Realizado',     consequence: 'Paga $150 a cada jugador.' },
  { id: 'P4',  name: 'Demanda Matemática',        consequence: 'Debes darle $250 al jugador que tenga más propiedades. Si hay empate o nadie tiene, dáselos al banco.' },
  { id: 'P5',  name: 'Datos Corruptos',           consequence: 'Pierdes una propiedad aleatoria. Si no tienes propiedad, paga $300 al banco.' },
  { id: 'P6',  name: 'Impuestos Probabilísticos', consequence: 'Por cada propiedad que tengas debes pagar $100 al banco.' },
  { id: 'P7',  name: 'Colapso Financiero',        consequence: 'Debes elegir entre perder $300 o perder una propiedad.' },
  { id: 'P8',  name: 'Auditoría',                 consequence: 'Si tienes más de tres propiedades debes pagar $600; si tienes menos, pagas $200.' },
  { id: 'P9',  name: 'Demanda Estadística',       consequence: 'Debes pagar $350 al jugador con más dinero.' },
  { id: 'P10', name: 'Inversión Fallida',         consequence: 'Debes vender una propiedad al banco a mitad de precio o darle $500.' },
  { id: 'P11', name: 'Error de Simulación',       consequence: 'Debes intercambiar una propiedad con otro jugador o darle $400.' },
  { id: 'P12', name: 'Pago Inesperado',           consequence: 'Lanza un dado; el número obtenido × 200 es lo que pagas al banco.' },
  { id: 'P13', name: 'Evasión de Impuestos',      consequence: 'Ve directamente a la cárcel.' },
  { id: 'P14', name: 'Lavado Estadístico',        consequence: 'Ve directamente a la cárcel y paga el doble de lo que cuesta.' }
];

const EVENT_CARDS = [
  { id: 'E1',  name: 'Doble Corona',            question: 'Se lanzan dos monedas. ¿Probabilidad de sacar dos caras?',       answer: '0.25',                     prize: 'Gana $600',                            penalty: 'Paga $300 al banco' },
  { id: 'E2',  name: 'Avalancha Poisson',       question: '¿Qué distribución modela llegadas por tiempo?',                 answer: 'Poisson',                  prize: 'Avanza 2 casillas',                    penalty: 'Retrocede 2 casillas' },
  { id: 'E3',  name: 'Intervalo Crítico',       question: '¿Qué distribución modela el tiempo entre eventos?',            answer: 'Exponencial',              prize: 'Gana $450',                            penalty: 'Paga $250 al banco' },
  { id: 'E4',  name: 'Pozo sin Fondo',          question: '¿Qué distribución aplica cuando el muestreo es sin reemplazo?', answer: 'Hipergeométrica',           prize: 'Lanza el dado otra vez',               penalty: 'Pierde un turno' },
  { id: 'E5',  name: 'Punto de Equilibrio',     question: 'Tenemos los siguientes datos: 4, 6, 8. ¿Cuál es la media?',    answer: '6',                        prize: 'Gana $400',                            penalty: 'Paga $200 al banco' },
  { id: 'E6',  name: 'Posición Central',        question: 'Tenemos los siguientes datos: 2, 5, 7. ¿Cuál es la mediana?',  answer: '5',                        prize: 'Avanza 1 casilla y recibe $300',       penalty: 'Retrocede 1 casilla' },
  { id: 'E7',  name: 'Eco Numérico',            question: 'Tenemos los siguientes datos: 3, 3, 5, 7. ¿Cuál es la moda?',  answer: '3',                        prize: 'Gana $650',                            penalty: 'Paga $300 al banco' },
  { id: 'E8',  name: 'Salto Máximo',            question: 'Tenemos los siguientes datos: 2, 9, 5. ¿Cuál es el rango?',    answer: '7',                        prize: 'Cobra $200 a cada jugador',            penalty: 'Paga $100 a cada jugador' },
  { id: 'E9',  name: 'Dispersión Total',        question: '¿La varianza mide dispersión o tendencia central?',            answer: 'Dispersión',               prize: 'Gana $1000',                           penalty: 'Paga $500 al banco' },
  { id: 'E10', name: 'Alejamiento Estándar',    question: '¿La desviación estándar mide qué tan alejados están los datos?', answer: 'Sí',                       prize: 'Gana $200',                            penalty: 'Elige 2 jugadores y dales $100 a cada uno' },
  { id: 'E11', name: 'Desviación Z',            question: '¿Qué mide el coeficiente estándar?',                              answer: 'Cuántas desviaciones se aleja un dato de la media', prize: 'Avanza 2 casillas y recibe $600', penalty: 'Retrocede 2 casillas y paga $600 al banco' },
  { id: 'E12', name: 'Conteo Entero',           question: 'Se realizan 5 lanzamientos de una moneda. ¿La variable es discreta o continua?', answer: 'Discreta', prize: 'Gana $600', penalty: 'Paga $300 al banco' },
  { id: 'E13', name: 'Centro Numérico',         question: 'Tenemos los siguientes datos: 10, 20, 30. ¿Cuál es la media?',  answer: '20',                       prize: 'Recibe $2000',                         penalty: 'Paga $1000 al banco' },
  { id: 'E14', name: 'Mitad de los Datos',      question: 'Tenemos los siguientes datos: 1, 3, 9. ¿Cuál es la mediana?',  answer: '3',                        prize: 'Avanza hasta la siguiente propiedad y recibe $200', penalty: 'Retrocede hasta la propiedad anterior' },
  { id: 'E15', name: 'Ganador de Repeticiones', question: 'Tenemos los siguientes datos: 5, 5, 2, 1. ¿Cuál es la moda?',  answer: '5',                        prize: 'Lanza nuevamente el dado',             penalty: 'Pierde el siguiente turno' },
  { id: 'E16', name: 'Brecha de Datos',         question: 'Tenemos los siguientes datos: 4, 10. ¿Cuál es el rango?',      answer: '6',                        prize: 'Gana $700',                            penalty: 'Paga $350 al banco' },
  { id: 'E17', name: 'Suerte del Seis',         question: '¿Probabilidad de sacar 6 en un dado?',                          answer: '1/6',                      prize: 'Avanza 1 casilla',                     penalty: 'Retrocede 1 casilla' },
  { id: 'E18', name: 'Ritmo de Llegadas',       question: '¿Poisson trabaja eventos por tiempo?',                          answer: 'Sí',                       prize: 'Cobra $500',                           penalty: 'Paga $250 al banco y retrocede 2 casillas' },
  { id: 'E19', name: 'Continuidad Infinita',    question: '¿La distribución exponencial es continua?',                     answer: 'Sí',                       prize: 'Avanza 4 casillas',                    penalty: 'Retrocede 4 casillas y paga $200 al banco' },
  { id: 'E20', name: 'Campeón de Frecuencia',   question: '¿Qué medida representa el valor más frecuente?',                answer: 'Moda',                     prize: 'Gana $1500',                           penalty: 'Paga $750 al banco' },
  { id: 'E21', name: 'Binomio del Azar',        question: 'Se lanza una moneda justa 4 veces. ¿Probabilidad de obtener exactamente 2 caras? (Usa fórmula binomial)', answer: '0.375 o 3/8', prize: 'Gana $1000', penalty: 'Paga $500 al banco' },
  { id: 'E22', name: 'Índice de Variación',     question: '¿Cuál es la fórmula del coeficiente de variación?',             answer: '(Desviación estándar / Media) × 100', prize: 'Recibe $800', penalty: 'Paga $400 al banco' },
  { id: 'E23', name: 'Número del Medio',        question: 'Tenemos los siguientes datos: 2, 4, 6, 8, 10. ¿Cuál es la mediana?', answer: '6', prize: 'Avanza 3 casillas y recibe $500', penalty: 'Retrocede 3 casillas' },
  { id: 'E24', name: 'Expectativa Cumplida',    question: 'Si lanzas un dado justo 60 veces, ¿cuántos 3 esperas obtener en promedio?', answer: '10', prize: 'Gana $500', penalty: 'Paga $350 al banco' },
  { id: 'E25', name: 'Éxitos Bernoulli',        question: '¿Qué distribución modela el número de éxitos en n ensayos independientes con probabilidad p?', answer: 'Binomial', prize: 'Cobra $400 a cada jugador', penalty: 'Paga $600 al banco' },
  { id: 'E26', name: 'Núcleo del Conjunto',     question: 'Tenemos los siguientes datos: 12, 15, 18, 21. ¿Cuál es la media?', answer: '16.5', prize: 'Recibe $1000', penalty: 'Paga $500 al banco' },
  { id: 'E27', name: 'Varianza Descubierta',    question: 'Tenemos los siguientes datos: 5, 7, 9, 11, 13. ¿Cuál es la varianza?', answer: '8', prize: 'Gana $600', penalty: 'Paga $400 al banco' },
  { id: 'E28', name: 'Cartas Condicionadas',    question: 'Si sacamos un as de una baraja y luego un corazón de la misma baraja, ¿son eventos independientes?', answer: 'No', prize: 'Gana $500', penalty: 'Vuelve a la casilla de inicio' },
  { id: 'E29', name: 'As bajo la Manga',        question: 'En una baraja de 52 cartas, ¿cuál es la probabilidad de sacar un as?', answer: '4/52 o 1/13', prize: 'Gana $1000', penalty: 'Paga $500 al banco' },
  { id: 'E30', name: 'Raíz del Caos',           question: 'Tenemos los siguientes datos: 3, 6, 9, 12, 15. ¿Cuál es la desviación estándar aproximada?', answer: '4.24 (o √18)', prize: 'Gana $2000', penalty: 'Paga $1000 al banco' }
];

const RANDOM_CARDS = [
  { id: 'A1',  name: 'Excelente Análisis',           description: 'Recibes $500 del banco.',                                isQuestion: false, consequence: 'Recibes $500 del banco.' },
  { id: 'A2',  name: 'Predicción Correcta',          description: 'Avanza 3 casillas.',                                     isQuestion: false, consequence: 'Avanza 3 casillas.' },
  { id: 'A3',  name: 'Datos extra encontrados',      description: 'Cobra $200 a cada jugador.',                             isQuestion: false, consequence: 'Cobra $200 a cada jugador.' },
  { id: 'A4',  name: 'Modelo Estadístico Exitoso',   description: 'Puedes lanzar el dado otra vez.',                        isQuestion: false, consequence: 'Puedes lanzar el dado otra vez.' },
  { id: 'A5',  name: 'Bonificación Probabilística',  description: 'Recibe $500 y avanza 1 casilla.',                        isQuestion: false, consequence: 'Recibe $500 y avanza 1 casilla.' },
  { id: 'A6',  name: 'Apoyo del Banco',              description: 'Recibes $350.',                                         isQuestion: false, consequence: 'Recibes $350.' },
  { id: 'A7',  name: 'Descubrimiento Importante',    description: 'Escoge un jugador para cobrarle $300.',                  isQuestion: false, consequence: 'Escoge un jugador y cóbrale $300.' },
  { id: 'A8',  name: 'Buena Estrategia',             description: 'Avanza 2 propiedades.',                                 isQuestion: false, consequence: 'Avanza 2 propiedades.' },
  { id: 'A9',  name: 'Error Menor',                  description: 'Retrocede dos casillas.',                                isQuestion: false, consequence: 'Retrocede dos casillas.' },
  { id: 'A10', name: 'Distracción Matemática',       description: 'Pierdes un turno.',                                     isQuestion: false, consequence: 'Pierdes un turno.' },
  { id: 'A11', name: 'Resultado Inesperado',         description: 'Paga $200 al banco.',                                   isQuestion: false, consequence: 'Paga $200 al banco.' },
  { id: 'A12', name: 'Mala Interpretación',          description: 'Retrocede 1 casilla.',                                  isQuestion: false, consequence: 'Retrocede 1 casilla.' },
  { id: 'A13', name: 'Evento Improbable',            description: 'Lanza un dado: 1-3 ganas $500, 4-6 ganas $1000.',       isQuestion: false, consequence: 'Lanza un dado. 1-3 → $500, 4-6 → $1000.' },
  { id: 'A14', name: 'Simulación Perfecta',          description: 'Duplica la renta de una propiedad o avanza 3 casillas.', isQuestion: false, consequence: 'Duplica la renta de una propiedad durante una ronda o avanza 3 casillas.' },
  { id: 'A15', name: 'Problema Técnico',             description: 'Retrocede a la casilla en la que estabas.',              isQuestion: false, consequence: 'Retrocede a la casilla en la que estabas antes de tu turno.' },
  { id: 'A16', name: 'Intercambio Estratégico',      description: 'Intercambia propiedad con otro o róbale $300.',          isQuestion: false, consequence: 'Intercambia una propiedad con otro jugador o róbale $300.' },
  { id: 'A17', name: 'Premio de Laboratorio',        description: 'Recibes $550.',                                         isQuestion: false, consequence: 'Recibes $550.' },
  { id: 'A18', name: 'Fallo de Realidad',            description: 'Ve directamente a la cárcel.',                          isQuestion: false, consequence: 'Ve directamente a la cárcel.' },
  { id: 'A19', name: 'Premio Mayor',                 description: 'Ganas $4000.',                                          isQuestion: false, consequence: 'Ganas $4000.' },
  { id: 'A20', name: 'Suerte Probable',              description: 'Lanza un dado × 200. Eso recibes.',                     isQuestion: false, consequence: 'Lanza un dado. Resultado × $200 = lo que recibes.' },
  { id: 'A21', name: 'Distribución con Reemplazo',   question: '¿Qué distribución se usa cuando hay reemplazo?',            answer: 'Binomial',            prize: 'Recibe $300',                  penalty: 'Paga $300 al banco',              isQuestion: true },
  { id: 'A22', name: 'Población y Muestra',          question: '¿Qué distribución usa la población y la muestra a la vez?', answer: 'Hipergeométrica',     prize: 'Avanza 2 casillas',             penalty: 'Retrocede 2 casillas',            isQuestion: true },
  { id: 'A23', name: 'Varianza Negativa',            question: '¿La varianza puede ser negativa?',                          answer: 'No',                  prize: 'Ganas $1000',                    penalty: 'Paga $500 al banco',              isQuestion: true },
  { id: 'A24', name: 'Desviación Estándar',          question: 'Si la desviación estándar es pequeña, ¿los datos están más juntos o dispersos?', answer: 'Más juntos', prize: 'Avanza 5 casillas', penalty: 'Retrocede 3 casillas', isQuestion: true },
  { id: 'A25', name: 'Media Aritmética',             question: 'Con estos datos: 5, 5, 10, ¿cuál es la media?',            answer: '6.67',                prize: 'Recibe $650',                    penalty: 'Paga $300 al banco',              isQuestion: true },
  { id: 'A26', name: 'Coeficiente de Variación',     question: 'Si el coeficiente de varianza es igual a 0, ¿el dato está en la media?', answer: 'Sí', prize: 'Recibe $100', penalty: 'Pagas $200 al banco', isQuestion: true }
];

/* ---------- Reference Colors for Bill Detection ---------- */

const BILL_REFERENCES = {
  50:  { name: '$50',  hsv: [46, 73, 82], file: 'img/50.png'  },
  100: { name: '$100', hsv: [201, 55, 77], file: 'img/100.png' },
  200: { name: '$200', hsv: [281, 27, 82], file: 'img/200.png' },
  500: { name: '$500', hsv: [75, 42, 81], file: 'img/500.png' },
  1000: { name: '$1000', hsv: [7, 59, 78], file: 'img/1000.png' }
};

const BILL_VALUES = [50, 100, 200, 500, 1000];

const BILL_PROFILES = {
  50: {
    range: [30, 65],
    colors: [
      { h: 46, s: 73, v: 82 },
      { h: 202, s: 88, v: 31 }
    ]
  },
  100: {
    range: [170, 230],
    colors: [
      { h: 201, s: 55, v: 77 },
      { h: 215, s: 89, v: 30 }
    ]
  },
  200: {
    range: [250, 310],
    colors: [
      { h: 281, s: 27, v: 82 },
      { h: 263, s: 67, v: 45 }
    ]
  },
  500: {
    range: [65, 130],
    colors: [
      { h: 75, s: 42, v: 81 },
      { h: 100, s: 74, v: 43 }
    ]
  },
  1000: {
    range: [340, 25],
    colors: [
      { h: 7, s: 59, v: 78 },
      { h: 203, s: 86, v: 36 }
    ]
  }
};

/* ============================================
   PlayerManager
   ============================================ */

class PlayerManager {
  constructor() {
    this.players = {};
    for (let i = 1; i <= 4; i++) {
      this.players[i] = {
        id: i,
        name: `Jugador ${i}`,
        money: 1850
      };
    }
    this.renderAll();
  }

  get(playerId) {
    return this.players[playerId];
  }

  updateMoney(playerId, amount, animate = true) {
    const p = this.players[playerId];
    p.money = p.money + amount;
    this.renderMoney(playerId, animate);
  }

  setMoney(playerId, amount) {
    this.players[playerId].money = amount;
    this.renderMoney(playerId, true);
  }

  setName(playerId, name) {
    this.players[playerId].name = name;
  }

  renderMoney(playerId, animate = true) {
    const el = document.getElementById(`p${playerId}-money`);
    if (el) {
      el.textContent = `$ ${this.players[playerId].money.toLocaleString()}`;
      if (animate) {
        el.classList.remove('animate-change');
        void el.offsetWidth;
        el.classList.add('animate-change');
      }
    }
  }

  renderAll() {
    for (let i = 1; i <= 4; i++) {
      this.renderMoney(i, false);
    }
  }

  addMoney(playerId, amount) {
    this.updateMoney(playerId, amount);
  }

  subMoney(playerId, amount) {
    const p = this.players[playerId];
    const actual = Math.min(amount, p.money);
    if (actual > 0) {
      this.updateMoney(playerId, -actual);
    }
  }

  manualUpdate(playerId, direction) {
    const input = document.getElementById(`p${playerId}-input`);
    const amount = parseInt(input.value, 10);
    if (isNaN(amount) || amount <= 0 || amount % 50 !== 0) {
      input.value = '';
      input.placeholder = 'Invalido (multiplo de 50)';
      return;
    }
    this.updateMoney(playerId, direction * amount);
    input.value = '';
  }

  getRanking() {
    const arr = Object.values(this.players);
    arr.sort((a, b) => b.money - a.money);
    return arr;
  }
}

/* ============================================
   CardSystem
   ============================================ */

class CardSystem {
  constructor() {
    this.currentType = null;
  }

  getCards(type) {
    switch (type) {
      case 'loss': return LOSS_CARDS;
      case 'event': return EVENT_CARDS;
      case 'random': return RANDOM_CARDS;
      default: return [];
    }
  }

  getTypeLabel(type) {
    switch (type) {
      case 'loss': return 'Cartas de Pérdida';
      case 'event': return 'Cartas de Eventos';
      case 'random': return 'Cartas Aleatorias';
      default: return 'Cartas';
    }
  }

  getTypeClass(type) {
    switch (type) {
      case 'loss': return 'type-loss';
      case 'event': return 'type-event';
      case 'random': return 'type-random';
      default: return '';
    }
  }

  openCardsModal(type) {
    this.currentType = type;
    this._cachedCards = this.getCards(type);
    const modal = document.getElementById('modal-cards');
    const title = document.getElementById('cards-modal-title');
    const searchInput = document.getElementById('cards-search-input');

    title.textContent = this.getTypeLabel(type);
    searchInput.value = '';
    this.renderCards(this._cachedCards);

    modal.classList.add('active');
    setTimeout(() => searchInput.focus(), 300);
  }

  closeCardsModal() {
    document.getElementById('modal-cards').classList.remove('active');
  }

  renderCards(cards) {
    const grid = document.getElementById('cards-grid-container');
    grid.innerHTML = '';
    cards.forEach(card => {
      const el = this.createCardElement(card, this.currentType);
      grid.appendChild(el);
    });
  }

  filterCards() {
    const query = document.getElementById('cards-search-input').value.trim().toLowerCase();
    if (!this._cachedCards) return;
    if (!query) {
      this.renderCards(this._cachedCards);
      return;
    }
    const filtered = this._cachedCards.filter(card =>
      card.id.toLowerCase().includes(query)
    );
    if (filtered.length) {
      this.renderCards(filtered);
    } else {
      const grid = document.getElementById('cards-grid-container');
      grid.innerHTML = `<div class="no-debts-text" style="grid-column:1/-1;padding:40px;">Sin resultados para "${query}"</div>`;
    }
  }

  createCardElement(card, type) {
    const isQuestionCard = card.isQuestion || type === 'event';

    const container = document.createElement('div');
    container.className = 'flashcard-container';

    const flashcard = document.createElement('div');
    flashcard.className = 'flashcard';

    // --- Front ---
    const front = document.createElement('div');
    front.className = `flashcard-face flashcard-front ${this.getTypeClass(type)}`;

    const code = document.createElement('div');
    code.className = 'flashcard-code';
    code.textContent = card.id;
    front.appendChild(code);

    const title = document.createElement('div');
    title.className = 'flashcard-title';
    title.textContent = card.name;
    front.appendChild(title);

    if (isQuestionCard) {
      const q = document.createElement('div');
      q.className = 'flashcard-question';
      q.textContent = card.question || card.name;
      front.appendChild(q);

      const rewardRow = document.createElement('div');
      rewardRow.style.cssText = 'margin-top: auto; display: flex; flex-direction: column; gap: 3px;';

      if (card.prize) {
        const p = document.createElement('div');
        p.className = 'flashcard-reward positive';
        p.textContent = `✅ Premio: ${card.prize}`;
        rewardRow.appendChild(p);
      }

      if (card.penalty) {
        const pn = document.createElement('div');
        pn.className = 'flashcard-reward negative';
        pn.textContent = `❌ Penalización: ${card.penalty}`;
        rewardRow.appendChild(pn);
      }

      front.appendChild(rewardRow);
    }

    const hint = document.createElement('div');
    hint.className = 'flashcard-flip-hint';
    hint.textContent = '🔄 Haz clic para voltear';
    front.appendChild(hint);

    // --- Back ---
    const back = document.createElement('div');
    back.className = 'flashcard-face flashcard-back';

    const backLabel = document.createElement('div');
    backLabel.className = 'flashcard-back-label';
    backLabel.textContent = isQuestionCard ? 'Respuesta' : 'Consecuencia';
    back.appendChild(backLabel);

    const answer = document.createElement('div');
    answer.className = 'flashcard-answer';

    if (isQuestionCard) {
      answer.textContent = card.answer || '—';
    } else {
      answer.textContent = card.consequence || card.description || '—';
    }
    back.appendChild(answer);

    flashcard.appendChild(front);
    flashcard.appendChild(back);
    container.appendChild(flashcard);

    flashcard.addEventListener('click', () => {
      flashcard.classList.toggle('flipped');
    });

    return container;
  }
}

/* ============================================
   CameraScanner
   ============================================ */

class CameraScanner {
  constructor() {
    this.currentPlayer = null;
    this.stream = null;
    this.detectedValue = null;
    this.selectedValue = null;
  }

  async openScanner(playerId) {
    this.currentPlayer = playerId;
    this.detectedValue = null;
    this.selectedValue = null;

    const modal = document.getElementById('modal-camera');
    const title = document.getElementById('camera-modal-title');
    const video = document.getElementById('camera-video');
    const captureActions = document.getElementById('camera-initial-actions');
    const billResult = document.getElementById('bill-result-container');

    const pName = gameController.playerManager.get(playerId).name;
    title.textContent = `Escanear Billete — ${pName}`;

    captureActions.style.display = 'flex';
    billResult.classList.remove('active');
    document.getElementById('detected-bill-img').style.display = 'none';
    document.getElementById('detected-bill-value').textContent = '$ ---';
    this.clearManualSelection();

    modal.classList.add('active');

    try {
      this.stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'environment', width: { ideal: 640 }, height: { ideal: 480 } }
      });
      video.srcObject = this.stream;
    } catch (err) {
      alert('No se pudo acceder a la cámara. Usa la selección manual de billetes.');
      captureActions.style.display = 'none';
      billResult.classList.add('active');
    }
  }

  closeScanner() {
    if (this.stream) {
      this.stream.getTracks().forEach(t => t.stop());
      this.stream = null;
    }
    document.getElementById('modal-camera').classList.remove('active');
    this.currentPlayer = null;
  }

  captureAndDetect() {
    const video = document.getElementById('camera-video');
    const canvas = document.getElementById('camera-canvas');
    const ctx = canvas.getContext('2d');

    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

    const match = this.detectBill(canvas, ctx);

    const captureActions = document.getElementById('camera-initial-actions');
    const billResult = document.getElementById('bill-result-container');
    const detectedImg = document.getElementById('detected-bill-img');
    const detectedValue = document.getElementById('detected-bill-value');

    captureActions.style.display = 'none';

    this.detectedValue = match;
    this.selectedValue = match;
    if (match) {
      detectedImg.src = BILL_REFERENCES[match].file;
      detectedImg.style.display = 'block';
      detectedValue.textContent = `$ ${match.toLocaleString()}`;
    } else {
      detectedImg.src = '';
      detectedImg.style.display = 'none';
      detectedValue.textContent = '❌ No se pudo identificar';
    }
    this.markManualSelected(match);

    billResult.classList.add('active');
  }

  rgbToHsv(r, g, b) {
    r /= 255; g /= 255; b /= 255;
    const mx = Math.max(r, g, b), mn = Math.min(r, g, b);
    const d = mx - mn;
    let h = 0;
    if (d !== 0) {
      if (mx === r) h = ((g - b) / d + (g < b ? 6 : 0)) * 60;
      else if (mx === g) h = ((b - r) / d + 2) * 60;
      else h = ((r - g) / d + 4) * 60;
    }
    const s = mx === 0 ? 0 : (d / mx) * 100;
    const v = mx * 100;
    return [Math.round(h), Math.round(s), Math.round(v)];
  }

  detectBill(canvas, ctx) {
    const w = canvas.width, h = canvas.height;
    const marginX = Math.round(w * 0.1), marginY = Math.round(h * 0.1);
    const cw = Math.round(w * 0.8), ch = Math.round(h * 0.8);
    const imageData = ctx.getImageData(marginX, marginY, cw, ch);
    const data = imageData.data;

    const sampleSize = 2000;
    const step = Math.max(1, Math.floor(data.length / 4 / sampleSize));
    const samples = [];
    let sumSin = 0, sumCos = 0, sumS = 0, sumV = 0, count = 0;

    for (let i = 0; i < data.length; i += step * 4) {
      const [h, s, v] = this.rgbToHsv(data[i], data[i+1], data[i+2]);
      if (s < 15 || v < 15) continue;
      samples.push({ h, s, v });
      const rad = h * Math.PI / 180;
      sumSin += Math.sin(rad);
      sumCos += Math.cos(rad);
      sumS += s;
      sumV += v;
      count++;
    }

    if (count < 30) return null;

    // Build weighted hue histogram (36 bins x 10 deg) weighted by saturation
    const hist = new Array(36).fill(0);
    for (const s of samples) {
      hist[Math.floor(s.h / 10) % 36] += s.s;
    }

    // Smooth histogram with neighbors
    const smooth = hist.map((v, i) =>
      hist[i] + hist[(i - 1 + 36) % 36] * 0.5 + hist[(i + 1) % 36] * 0.5
    );

    // Find dominant peak
    let maxVal = 0, maxIdx = 0;
    for (let i = 0; i < 36; i++) {
      if (smooth[i] > maxVal) { maxVal = smooth[i]; maxIdx = i; }
    }
    if (maxVal <= 0) return null;

    // Circular mean hue
    const avgH = (Math.atan2(sumSin / count, sumCos / count) * 180 / Math.PI + 360) % 360;

    // Match by dominant hue bin
    const dominantHue = maxIdx * 10;
    for (const value of BILL_VALUES) {
      const p = BILL_PROFILES[value];
      if (!this._hueMatch(dominantHue, p.range)) continue;
      if (this._colorMatch(samples, p.colors) > 0.35) return value;
    }

    // Fallback: match by average hue
    for (const value of BILL_VALUES) {
      const p = BILL_PROFILES[value];
      if (!this._hueMatch(avgH, p.range)) continue;
      if (this._colorMatchAvg({ h: avgH, s: sumS / count, v: sumV / count }, p.colors) > -60) return value;
    }

    return null;
  }

  _hueMatch(h, range) {
    const [s, e] = range;
    return s <= e ? (h >= s && h <= e) : (h >= s || h <= e);
  }

  _colorMatch(samples, refs) {
    let close = 0;
    for (const s of samples) {
      let minD = Infinity;
      for (const r of refs) {
        const dh = Math.min(Math.abs(s.h - r.h), 360 - Math.abs(s.h - r.h));
        const d = dh * 2 + Math.abs(s.s - r.s) * 0.8 + Math.abs(s.v - r.v) * 0.4;
        if (d < minD) minD = d;
      }
      if (minD < 60) close++;
    }
    return close / samples.length;
  }

  _colorMatchAvg(hsv, refs) {
    let minD = Infinity;
    for (const r of refs) {
      const dh = Math.min(Math.abs(hsv.h - r.h), 360 - Math.abs(hsv.h - r.h));
      const d = dh * 2 + Math.abs(hsv.s - r.s) * 0.8 + Math.abs(hsv.v - r.v) * 0.4;
      if (d < minD) minD = d;
    }
    return -minD;
  }

  selectManualBill(value) {
    this.selectedValue = value;
    this.detectedValue = value;
    document.getElementById('detected-bill-value').textContent = `$ ${value.toLocaleString()}`;
    this.markManualSelected(value);
  }

  markManualSelected(value) {
    document.querySelectorAll('.bill-option').forEach(el => {
      el.classList.toggle('selected', parseInt(el.dataset.value) === value);
    });
  }

  clearManualSelection() {
    document.querySelectorAll('.bill-option').forEach(el => {
      el.classList.remove('selected');
    });
  }

  applyBill(direction) {
    const value = this.selectedValue || this.detectedValue;
    if (!value) {
      alert('Primero selecciona o captura un billete.');
      return;
    }

    const amount = direction * value;
    const pName = gameController.playerManager.get(this.currentPlayer).name;

    if (direction > 0) {
      gameController.playerManager.updateMoney(this.currentPlayer, value);
    } else {
      gameController.playerManager.updateMoney(this.currentPlayer, -value);
    }

    this.closeScanner();
  }
}

/* ============================================
   DebtTracker
   ============================================ */

class DebtTracker {
  constructor() {
    this.debts = {};
    for (let i = 1; i <= 4; i++) {
      this.debts[i] = [];
    }
    this.currentPlayer = 1;
    this.nextId = 1;
  }

  openDebts(playerId) {
    this.currentPlayer = playerId;
    const modal = document.getElementById('modal-debts');
    const title = document.getElementById('debts-modal-title');
    const pName = gameController.playerManager.get(playerId).name;
    title.textContent = `Deudas — ${pName}`;

    this.renderDebtList();
    this.updateCreditorOptions(playerId);
    document.getElementById('new-debt-amount').value = '';

    modal.classList.add('active');
  }

  closeDebts() {
    document.getElementById('modal-debts').classList.remove('active');
  }

  renderDebtList() {
    const container = document.getElementById('debt-list-container');
    const debts = this.debts[this.currentPlayer];

    if (debts.length === 0) {
      container.innerHTML = '<div class="no-debts-text">✅ Sin deudas activas</div>';
      return;
    }

    container.innerHTML = '';
    debts.forEach((debt, index) => {
      if (debt.paid) return;

      const item = document.createElement('div');
      item.className = 'debt-item';

      const info = document.createElement('div');
      info.className = 'debt-item-info';

      const label = document.createElement('div');
      label.className = 'debt-item-label';
      const creditorName = debt.creditor === 'banco' ? 'Banco' : gameController.playerManager.get(parseInt(debt.creditor)).name;
      label.textContent = `Acreedor: ${creditorName}`;
      info.appendChild(label);

      const amount = document.createElement('div');
      amount.className = 'debt-item-amount';
      amount.textContent = `$${debt.amount.toLocaleString()}`;
      info.appendChild(amount);

      item.appendChild(info);

      const payBtn = document.createElement('button');
      payBtn.className = 'btn-pay-debt';
      payBtn.textContent = 'Pagar ✓';
      payBtn.addEventListener('click', () => this.payDebt(index));
      item.appendChild(payBtn);

      container.appendChild(item);
    });

    this.updateDebtBadges();
  }

  addDebt() {
    const amountInput = document.getElementById('new-debt-amount');
    const creditorSelect = document.getElementById('new-debt-creditor');
    const amount = parseInt(amountInput.value, 10);
    const creditor = creditorSelect.value;

    if (isNaN(amount) || amount <= 0) {
      alert('Ingresa un monto válido.');
      return;
    }

    this.debts[this.currentPlayer].push({
      id: this.nextId++,
      amount,
      creditor,
      paid: false
    });

    amountInput.value = '';
    this.renderDebtList();
    this.updateDebtBadges();
  }

  payDebt(index) {
    const debt = this.debts[this.currentPlayer][index];
    if (!debt || debt.paid) return;

    const pMoney = gameController.playerManager.get(this.currentPlayer).money;
    if (pMoney < debt.amount) {
      alert(`No tienes suficiente dinero. Saldo actual: $${pMoney.toLocaleString()}`);
      return;
    }

    debt.paid = true;

    if (debt.creditor !== 'banco') {
      const creditorId = parseInt(debt.creditor);
      gameController.playerManager.updateMoney(creditorId, debt.amount);
    }

    gameController.playerManager.updateMoney(this.currentPlayer, -debt.amount);
    this.renderDebtList();
    this.updateDebtBadges();
  }

  hasActiveDebts(playerId) {
    return (this.debts[playerId] || []).some(d => !d.paid);
  }

  updateDebtBadges() {
    for (let i = 1; i <= 4; i++) {
      const badge = document.getElementById(`p${i}-debt-badge`);
      if (badge) {
        badge.classList.toggle('visible', this.hasActiveDebts(i));
      }
    }
  }

  updateCreditorOptions(playerId) {
    const select = document.getElementById('new-debt-creditor');
    const options = select.querySelectorAll('option');
    options.forEach(opt => {
      if (opt.value !== 'banco' && parseInt(opt.value) === playerId) {
        opt.disabled = true;
        opt.textContent = '⚠️ Tú mismo';
      } else if (opt.value !== 'banco') {
        opt.disabled = false;
        const pid = parseInt(opt.value);
        opt.textContent = gameController.playerManager.get(pid).name;
      }
    });
  }
}

/* ============================================
   GameController
   ============================================ */

class GameController {
  constructor() {
    this.playerManager = new PlayerManager();
    this.cardSystem = new CardSystem();
    this.cameraScanner = new CameraScanner();
    this.debtTracker = new DebtTracker();

    this.setupNameListeners();
    this.setupKeyboardShortcuts();
    this.setupClickOutsideToClose();
    this.timerRunning = false;
    this.timerSeconds = 0;
  }

  toggleTimer() {
    const el = document.getElementById('game-timer');
    if (this.timerRunning) {
      clearInterval(this.timerInterval);
      this.timerRunning = false;
      this.timerSeconds = 0;
      el.textContent = '⏱ 00:00';
      el.className = '';
      el.classList.add('timer-idle');
    } else {
      this.timerSeconds = 0;
      this.timerRunning = true;
      el.className = '';
      this.timerInterval = setInterval(() => {
        this.timerSeconds++;
        if (this.timerSeconds > 300) {
          clearInterval(this.timerInterval);
          this.timerRunning = false;
          el.textContent = '⏱ ¡TIME!';
          el.className = '';
          el.classList.add('timer-timeup');
          return;
        }
        const mins = Math.floor(this.timerSeconds / 60);
        const secs = this.timerSeconds % 60;
        el.textContent = `⏱ ${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
        const pct = this.timerSeconds / 300;
        el.className = '';
        if (pct > 0.95) {
          el.classList.add('timer-red');
        } else if (pct > 0.7) {
          el.classList.add('timer-orange');
        } else if (pct > 0.4) {
          el.classList.add('timer-yellow');
        } else {
          el.classList.add('timer-green');
        }
      }, 1000);
    }
  }

  setupNameListeners() {
    for (let i = 1; i <= 4; i++) {
      const input = document.getElementById(`p${i}-name`);
      if (input) {
        input.addEventListener('change', () => {
          const name = input.value.trim() || `Jugador ${i}`;
          input.value = name;
          this.playerManager.setName(i, name);
        });
      }
    }
  }

  setupKeyboardShortcuts() {
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        if (document.getElementById('modal-cards').classList.contains('active')) {
          this.cardSystem.closeCardsModal();
        } else if (document.getElementById('modal-camera').classList.contains('active')) {
          this.cameraScanner.closeScanner();
        } else if (document.getElementById('modal-debts').classList.contains('active')) {
          this.debtTracker.closeDebts();
        } else if (document.getElementById('modal-winner').classList.contains('active')) {
          this.closeWinnerModal();
        }
      }
    });
  }

  setupClickOutsideToClose() {
    document.querySelectorAll('.modal-overlay').forEach(modal => {
      modal.addEventListener('click', (e) => {
        if (e.target === modal) {
          if (modal.id === 'modal-cards') this.cardSystem.closeCardsModal();
          else if (modal.id === 'modal-camera') this.cameraScanner.closeScanner();
          else if (modal.id === 'modal-debts') this.debtTracker.closeDebts();
          else if (modal.id === 'modal-winner') this.closeWinnerModal();
        }
      });
    });
  }

  closeWinnerModal() {
    document.getElementById('modal-winner').classList.remove('active');
  }

  stopTimer() {
    if (this.timerInterval) {
      clearInterval(this.timerInterval);
      this.timerInterval = null;
    }
  }

  settleAllDebts() {
    for (let i = 1; i <= 4; i++) {
      const debts = this.debtTracker.debts[i] || [];
      let totalDebt = 0;
      for (const debt of debts) {
        if (!debt.paid) totalDebt += debt.amount;
      }
      if (totalDebt === 0) continue;
      const p = this.playerManager.get(i);
      const money = p.money;
      if (money >= totalDebt) {
        this.playerManager.setMoney(i, money - totalDebt);
        for (const debt of debts) {
          if (!debt.paid) {
            if (debt.creditor !== 'banco') {
              this.playerManager.updateMoney(parseInt(debt.creditor), debt.amount);
            }
            debt.paid = true;
          }
        }
      } else {
        let remaining = money;
        for (const debt of debts) {
          if (debt.paid) continue;
          const payment = Math.min(debt.amount, remaining);
          if (payment > 0) {
            debt.amount -= payment;
            if (debt.creditor !== 'banco') {
              this.playerManager.updateMoney(parseInt(debt.creditor), payment);
            }
            remaining -= payment;
          }
          if (debt.amount <= 0) debt.paid = true;
        }
        this.playerManager.setMoney(i, 0);
      }
    }
    this.debtTracker.updateDebtBadges();
  }

  endGame() {
    this.stopTimer();
    this.settleAllDebts();
    const ranking = this.playerManager.getRanking();
    const winner = ranking[0];
    const isTie = ranking.length > 1 && ranking[1].money === winner.money;

    const modal = document.getElementById('modal-winner');
    const nameDisplay = document.getElementById('winner-name-display');
    const amountDisplay = document.getElementById('winner-amount-display');
    const rankingContainer = document.getElementById('ranking-list-container');

    if (isTie) {
      const tied = ranking.filter(p => p.money === winner.money);
      nameDisplay.textContent = tied.map(p => p.name).join(' y ');
      nameDisplay.innerHTML += ' — ¡Empate!';
    } else {
      nameDisplay.textContent = `🏆 ${winner.name}`;
    }

    amountDisplay.textContent = `$${winner.money.toLocaleString()}`;

    rankingContainer.innerHTML = '';
    ranking.forEach((player, index) => {
      const item = document.createElement('div');
      item.className = 'ranking-item';
      if (player.money === winner.money) {
        item.classList.add('winner-item');
      }

      const pos = document.createElement('div');
      pos.className = 'ranking-position';
      if (index === 0) pos.textContent = '🥇';
      else if (index === 1) pos.textContent = '🥈';
      else if (index === 2) pos.textContent = '🥉';
      else pos.textContent = `#${index + 1}`;
      item.appendChild(pos);

      const name = document.createElement('div');
      name.className = 'ranking-name';
      name.textContent = player.name;
      item.appendChild(name);

      const money = document.createElement('div');
      money.className = 'ranking-money';
      money.textContent = `$${player.money.toLocaleString()}`;
      item.appendChild(money);

      rankingContainer.appendChild(item);
    });

    modal.classList.add('active');
    this.spawnConfetti();
  }

  spawnConfetti() {
    const colors = ['#ff6b6b', '#ffd93d', '#6bcb77', '#4d96ff', '#ff6bff', '#ff9f43', '#00d2d3', '#ff4081', '#76ff03', '#ffab00'];
    const container = document.body;

    for (let i = 0; i < 80; i++) {
      const piece = document.createElement('div');
      piece.className = 'confetti-piece';
      piece.style.left = `${Math.random() * 100}vw`;
      piece.style.background = colors[Math.floor(Math.random() * colors.length)];
      piece.style.width = `${6 + Math.random() * 8}px`;
      piece.style.height = `${6 + Math.random() * 8}px`;
      piece.style.borderRadius = Math.random() > 0.5 ? '50%' : '2px';
      piece.style.animationDuration = `${2 + Math.random() * 3}s`;
      piece.style.animationDelay = `${Math.random() * 2}s`;

      container.appendChild(piece);

      setTimeout(() => {
        if (piece.parentNode) piece.remove();
      }, 6000);
    }
  }
}

/* ============================================
   Initialize
   ============================================ */

const gameController = new GameController();
