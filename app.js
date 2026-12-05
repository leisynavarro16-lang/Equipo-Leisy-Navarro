const STORAGE_KEY = "entel-calculadora-diseno-v5";

const NON_CLIENT_PRICES = [3990, 13990, 16990, 19990, 23990, 29990, 39990];
const CLIENT_PRICES = [14990, 16990, 18990, 19990, 21990, 22990, 23990, 24990, 25990, 28990, 32990, 37990, 39940];
const DISCOUNT_OPTIONS = [0, 15, 20, 25, 30, 38, 40, 50, 60, 70];
const ALLOWED_REGIONS = [
  "Tarapacá",
  "Antofagasta",
  "Atacama",
  "Coquimbo",
  "La Araucanía",
  "Metropolitana de Santiago",
  "Valparaíso",
  "Libertador General Bernardo O'Higgins",
  "Maule",
  "Biobío",
  "Los Lagos",
  "Aysén del General Carlos Ibáñez del Campo",
  "Magallanes y de la Antártica Chilena",
  "Los Ríos",
  "Arica y Parinacota",
];
const ALLOWED_COMUNAS = `
Alto Hospicio
Camiña
Colchane
Huara
Iquique
Pica
Pozo Almonte
Antofagasta
Calama
María Elena
Mejillones
Ollagüe
San Pedro de Atacama
Sierra Gorda
Taltal
Tocopilla
Alto del Carmen
Caldera
Chañaral
Copiapo
Diego de Almagro
Freirina
Huasco
Tierra Amarilla
Vallenar
Andacollo
Canela
Combarbalá
Coquimbo
Illapel
La Higuera
La Serena
Los Vilos
Monte Patria
Ovalle
Paihuano
Punitaqui
Río Hurtado
Salamanca
Vicuña
Angol
Carahue
Cholchol
Collipulli
Cunco
Curacautin
Curarrehue
Ercilla
Freire
Galvarino
Gorbea
Lautaro
Loncoche
Lonquimay
Los Sauces
Lumaco
Melipeuco
Nueva Imperial
Padre Las Casas
Perquenco
Pitrufquén
Pucon
Purén
Renaico
Saavedra
Temuco
Teodoro Schmidt
Toltén
Traiguén
Victoria
Vilcún
Villarrica
Alhué
Buin
Calera de Tango
Cerrillos
Cerro Navia
Colina
Conchalí
Curacaví
El Bosque
El Monte
Estación Central
Huechuraba
Independencia
Isla de Maipo
La Cisterna
La Florida
La Granja
La Pintana
La Reina
Lampa
Las Condes
Lo Barnechea
Lo Espejo
Lo Prado
Macul
Maipu
María Pinto
Melipilla
Ñuñoa
Padre Hurtado
Paine
Pedro Aguirre Cerda
Peñaflor
Peñalolén
Pirque
Providencia
Pudahuel
Puente Alto
Quilicura
Quinta Normal
Recoleta
Renca
San Bernardo
San Joaquín
San José de Maipo
San Miguel
San Pedro
San Ramón
Santiago
Talagante
Tiltil
Vitacura
Algarrobo
Cabildo
Calera
Calle Larga
Cartagena
Casablanca
Catemu
Concon
El Quisco
El Tabo
Hijuelas
Isla de Pascua
Juan Fernández
La Cruz
La Ligua
Limache
Llaillay
Los Andes
Nogales
Olmue
Panquehue
Papudo
Petorca
Puchuncaví
Putaendo
Quillota
Quilpue
Quintero
Rinconada
San Antonio
San Esteban
San Felipe
Santa María
Santo Domingo
Valparaiso
Villa Alemana
Viña del Mar
Zapallar
Chépica
Chimbarongo
Codegua
Coinco
Coltauco
Doñihue
Graneros
La Estrella
Las Cabras
Litueche
Lolol
Machalí
Malloa
Marchihue
Mostazal
Nancagua
Navidad
Olivar
Palmilla
Paredones
Peralillo
Peumo
Pichidegua
Pichilemu
Placilla
Pumanque
Quinta de Tilcoco
Rancagua
Rengo
Requínoa
San Fernando
San Vicente
Santa Cruz
Cauquenes
Chanco
Colbún
Constitucion
Curepto
Curico
Empedrado
Hualañé
Licantén
Linares
Longaví
Maule
Molina
Parral
Pelarco
Pelluhue
Pencahue
Rauco
Retiro
Río Claro
Romeral
Sagrada Familia
San Clemente
San Javier
San Rafael
Talca
Teno
Vichuquén
Villa Alegre
Yerbas Buenas
Alto Biobío
Antuco
Arauco
Bulnes
Cabrero
Canete
Chiguayante
Chillan
Chillan Viejo
Cobquecura
Coelemu
Coihueco
Concepcion
Contulmo
Coronel
Curanilahue
El Carmen
Florida
Hualpen
Hualqui
Laja
Lebu
Los Álamos
Los Angeles
Lota
Mulchen
Nacimiento
Negrete
Ninhue
Ñiquén
Pemuco
Penco
Pinto
Portezuelo
Quilaco
Quilleco
Quillon
Quirihue
Ránquil
San Carlos
San Fabián
San Nicolás
San Pedro de la Paz
San Rosendo
Santa Bárbara
Santa Juana
Talcahuano
Tirúa
Tome
Treguaco
Tucapel
Yumbel
Yungay
Ancud
Calbuco
Castro
Chaitén
Chonchi
Cochamó
Curaco de Vélez
Dalcahue
Fresia
Frutillar
Futaleufú
Hualaihué
Llanquihue
Los Muermos
Maullin
Osorno
Palena
Puerto Montt
Puerto Octay
Puerto Varas
Puqueldón
Purranque
Puyehue
Queilén
Quellon
Quemchi
Quinchao
Rio Negro
San Juan de la Costa
San Pablo
Aysen
Chile Chico
Cisnes
Cochrane
Coyhaique
Guaitecas
Lago Verde
O’Higgins
Río Ibáñez
Tortel
Antártica
Cabo de Hornos
Laguna Blanca
Natales
Porvenir
Primavera
Punta Arenas
Río Verde
San Gregorio
Timaukel
Torres del Paine
Corral
Futrono
La Unión
Lago Ranco
Lanco
Los Lagos
Mafil
Paillaco
Panguipulli
Rio Bueno
San Jose de la Mariquina
Valdivia
Arica
Camarones
General Lagos
Putre
`.split("\n").map((item) => item.trim()).filter(Boolean);

const CYCLES = {
  50: {
    chargedDaysClient: 20,
    chargedDaysNoClient: 23,
    divisorDays: 31,
    detail: "El ciclo inicia y termina a los 1 y termina el 30/31 del mismo mes",
    bill: "Emisión de boleta: 1 o 15 de cada mes",
    due: "Fecha de vencimiento de boleta: entre 21 y 25 del mismo mes",
  },
  51: {
    chargedDaysClient: 20,
    chargedDaysNoClient: 23,
    divisorDays: 31,
    detail: "El ciclo inicia y termina a los 1 y termina el 30/31 del mismo mes",
    bill: "Emisión de boleta: 15 de cada mes",
    due: "Fecha de vencimiento de boleta: 5, 8, 13 o 15 del siguiente mes",
  },
  52: {
    chargedDaysClient: 27,
    chargedDaysNoClient: 30,
    divisorDays: 31,
    detail: "El ciclo inicia y termina a los 8 y termina el 7 del siguiente mes",
    bill: "Emisión de boleta: 8 de cada mes",
    due: "Fecha de vencimiento de boleta: hasta el 28 del mismo mes",
  },
  53: {
    chargedDaysClient: 4,
    chargedDaysNoClient: 7,
    divisorDays: 30,
    detail: "El ciclo inicia y termina a los 16 y termina el 15 del siguiente mes",
    bill: "Emisión de boleta: 16 de cada mes",
    due: "Fecha de vencimiento de boleta: hasta el 6 del siguiente mes",
  },
  54: {
    chargedDaysClient: 11,
    chargedDaysNoClient: 14,
    divisorDays: 30,
    detail: "El ciclo inicia y termina a los 23 y termina el 22 del siguiente mes",
    bill: "Emisión de boleta: 23 de cada mes",
    due: "Fecha de vencimiento de boleta: hasta el 13 del siguiente mes",
  },
};

const NON_CLIENT_ADDITIONAL_PRICING = {
  3990: 0,
  13990: 13990,
  16990: 10990,
  19990: 11990,
  23990: 11990,
  29990: 11990,
  39990: 11990,
};

const CLIENT_ADDITIONAL_PRICING = {
  14990: 14990,
  16990: 10990,
  18990: 11990,
  19990: 11990,
  21990: 11990,
  22990: 11990,
  23990: 11990,
  24990: 11990,
  25990: 11990,
  28990: 11990,
  32990: 11990,
  37990: 11990,
  39940: 11990,
};

const state = loadState();

const planField = document.querySelector("#plan");
const totalLinesField = document.querySelector("#total-lines");
const discountPercentField = document.querySelector("#discount-percent");
const billingCycleField = document.querySelector("#billing-cycle");
const activationDateField = document.querySelector("#activation-date");
const calculatorTopStrip = document.querySelector("#calculator-top-strip");
const clientToggleButton = document.querySelector("#client-toggle");
const maintenanceToggleButton = document.querySelector("#maintenance-toggle");
const deliveryButton = document.querySelector("#delivery-button");
const deliveryPanel = document.querySelector("#delivery-panel");
const deliveryCalculatorButton = document.querySelector("#delivery-calculator");
const deliveryMaintenanceToggle = document.querySelector("#delivery-maintenance-toggle");
const deliveryMaintenancePanel = document.querySelector("#delivery-maintenance-panel");
const deliveryMaintenanceType = document.querySelector("#delivery-maintenance-type");
const deliveryMaintenancePdv = document.querySelector("#delivery-maintenance-pdv");
const deliveryMaintenanceMessage = document.querySelector("#delivery-maintenance-message");
const deliveryMaintenanceSave = document.querySelector("#delivery-maintenance-save");
const deliveryMaintenanceClear = document.querySelector("#delivery-maintenance-clear");
const deliveryMaintenanceFeedback = document.querySelector("#delivery-maintenance-feedback");
const deliverySearchRow = document.querySelector(".delivery-search-row");
const deliveryRegionField = document.querySelector("#delivery-region");
const deliveryComunaField = document.querySelector("#delivery-comuna");
const deliveryRegionOptions = document.querySelector("#delivery-region-options");
const deliveryComunaOptions = document.querySelector("#delivery-comuna-options");
const deliveryRegionToggle = document.querySelector("#delivery-region-toggle");
const deliveryComunaToggle = document.querySelector("#delivery-comuna-toggle");
const deliveryRegularStatus = document.querySelector("#delivery-regular-status");
const deliveryExpressStatus = document.querySelector("#delivery-express-status");
const retiroStatus = document.querySelector("#retiro-status");
const calculatorContent = document.querySelector("#calculator-content");
const cycleContent = document.querySelector("#cycle-content");
const plansConfig = document.querySelector("#plans-config");
const plansList = document.querySelector("#plans-list");
const plansEditor = document.querySelector("#plans-editor");
const additionalPricesEditor = document.querySelector("#additional-prices-editor");
const saveConfigButton = document.querySelector("#save-config");
const resetConfigButton = document.querySelector("#reset-config");
const configFeedback = document.querySelector("#config-feedback");
const additionalColumns = document.querySelector("#additional-columns");
const MAINTENANCE_PASSWORD = "NAVARRO20260324";
const DELIVERY_EXPRESS_OVERRIDE_KEY = "entel-delivery-express-override-v1";
let deliveryData = window.DELIVERY_DATA || { delivery: [], tienda: [] };
let firebaseSync = null;
let appStateUnsubscribe = null;
let deliveryOverridesUnsubscribe = null;
let suppressRemoteStateSave = false;
let suppressRemoteOverridesSave = false;
let cloudStateReady = false;
let cloudOverridesReady = false;
let pendingCloudStateSync = false;
let deliveryExpressOverrides = loadDeliveryExpressOverrides().filter((entry) => {
  if (entry.comuna && normalizeText(entry.comuna) === normalizeText("Rancagua")) {
    return false;
  }
  return true;
});
saveDeliveryExpressOverrides();

function loadState() {
  const fallback = {
    isClient: false,
    clientPrices: [...CLIENT_PRICES],
    nonClientPrices: [...NON_CLIENT_PRICES],
    clientDiscountPercent: 25,
    nonClientDiscountPercent: 50,
    clientAdditionalPrices: { ...CLIENT_ADDITIONAL_PRICING },
    nonClientAdditionalPrices: { ...NON_CLIENT_ADDITIONAL_PRICING },
    updatedAt: 0,
  };

  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
    return saved
      ? {
          ...fallback,
          ...saved,
          clientAdditionalPrices: { ...fallback.clientAdditionalPrices, ...saved.clientAdditionalPrices },
          nonClientAdditionalPrices: { ...fallback.nonClientAdditionalPrices, ...saved.nonClientAdditionalPrices },
        }
      : fallback;
  } catch {
    return fallback;
  }
}

function saveState() {
  if (!suppressRemoteStateSave) {
    state.updatedAt = Date.now();
  }
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  if (!suppressRemoteStateSave && firebaseSync?.enabled) {
    // A save must not wait for the real-time listener: some networks block it.
    pendingCloudStateSync = true;
    return firebaseSync.saveAppState({ ...state })
      .then(() => {
        pendingCloudStateSync = false;
        setConfigFeedback("Cambios guardados y sincronizados.", "success");
        return true;
      })
      .catch((error) => {
        console.warn("No se pudo sincronizar el estado compartido.", error);
        setConfigFeedback("Guardado solo en este navegador. Firebase bloqueó la sincronización.", "warning");
        return false;
      });
  }

  if (!suppressRemoteStateSave) {
    pendingCloudStateSync = true;
  }
  return Promise.resolve(false);
}

function loadDeliveryExpressOverrides() {
  try {
    return JSON.parse(localStorage.getItem(DELIVERY_EXPRESS_OVERRIDE_KEY) || "[]");
  } catch {
    return [];
  }
}

function saveDeliveryExpressOverrides() {
  localStorage.setItem(DELIVERY_EXPRESS_OVERRIDE_KEY, JSON.stringify(deliveryExpressOverrides));
  if (!suppressRemoteOverridesSave && firebaseSync?.enabled && cloudOverridesReady) {
    firebaseSync.saveDeliveryOverrides(deliveryExpressOverrides).catch((error) => {
      console.warn("No se pudieron sincronizar los overrides de delivery.", error);
    });
  }
}

function setConfigFeedback(message, type = "success") {
  if (!configFeedback) {
    return;
  }
  configFeedback.textContent = message;
  configFeedback.className = `config-feedback${type === "success" ? "" : ` is-${type}`}`;
}

function applyRemoteAppState(remoteState) {
  if (!remoteState) {
    return;
  }

  suppressRemoteStateSave = true;
  Object.assign(state, {
    isClient: typeof remoteState.isClient === "boolean" ? remoteState.isClient : state.isClient,
    clientPrices: Array.isArray(remoteState.clientPrices) && remoteState.clientPrices.length ? remoteState.clientPrices : state.clientPrices,
    nonClientPrices: Array.isArray(remoteState.nonClientPrices) && remoteState.nonClientPrices.length ? remoteState.nonClientPrices : state.nonClientPrices,
    clientDiscountPercent: Number.isFinite(remoteState.clientDiscountPercent) ? remoteState.clientDiscountPercent : state.clientDiscountPercent,
    nonClientDiscountPercent: Number.isFinite(remoteState.nonClientDiscountPercent) ? remoteState.nonClientDiscountPercent : state.nonClientDiscountPercent,
    clientAdditionalPrices: {
      ...state.clientAdditionalPrices,
      ...(remoteState.clientAdditionalPrices || {}),
    },
    nonClientAdditionalPrices: {
      ...state.nonClientAdditionalPrices,
      ...(remoteState.nonClientAdditionalPrices || {}),
    },
    updatedAt: Number(remoteState.updatedAt || 0),
  });
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  syncAll();
  suppressRemoteStateSave = false;
}

function applyRemoteDeliveryOverrides(items) {
  suppressRemoteOverridesSave = true;
  deliveryExpressOverrides = Array.isArray(items)
    ? items.filter((entry) => !(entry.comuna && normalizeText(entry.comuna) === normalizeText("Rancagua")))
    : [];
  localStorage.setItem(DELIVERY_EXPRESS_OVERRIDE_KEY, JSON.stringify(deliveryExpressOverrides));
  renderDeliveryLookup();
  suppressRemoteOverridesSave = false;
}

function setupFirebaseSync() {
  if (!window.entelFirebaseSync?.enabled || firebaseSync?.enabled) {
    return;
  }

  firebaseSync = window.entelFirebaseSync;
  appStateUnsubscribe?.();
  deliveryOverridesUnsubscribe?.();

  const reconcileRemoteAppState = (remoteState) => {
    const remoteUpdatedAt = Number(remoteState?.updatedAt || 0);
    const localUpdatedAt = Number(state.updatedAt || 0);
    // The newest saved state wins, even if the real-time connection arrives late.
    const shouldKeepLocalState = localUpdatedAt > remoteUpdatedAt;

    cloudStateReady = true;
    if (remoteState && !shouldKeepLocalState) {
      applyRemoteAppState(remoteState);
    }

    if (!remoteState || shouldKeepLocalState) {
      saveState();
    }
  };

  // Load once with a normal request. This also works when real-time listeners
  // are delayed or restricted by an incognito browser or corporate network.
  firebaseSync.loadAppState()
    .then(reconcileRemoteAppState)
    .catch((error) => {
      console.warn("No se pudo cargar el estado compartido.", error);
    });

  appStateUnsubscribe = firebaseSync.subscribeAppState(reconcileRemoteAppState, (error) => {
    console.warn("No se pudo leer el estado compartido.", error);
    setConfigFeedback("Firebase no está habilitado; los cambios quedan solo en este navegador.", "warning");
  });

  deliveryOverridesUnsubscribe = firebaseSync.subscribeDeliveryOverrides((items) => {
    applyRemoteDeliveryOverrides(items);
    cloudOverridesReady = true;
  }, (error) => {
    console.warn("No se pudieron leer los cambios compartidos de Delivery.", error);
  });
}

function setDeliveryMaintenanceMode(active) {
  deliveryMaintenancePanel.classList.toggle("hidden", !active);
  deliverySearchRow?.classList.toggle("hidden", active);
  if (active) {
    deliveryRegionOptions.classList.add("hidden");
    deliveryComunaOptions.classList.add("hidden");
  }
  renderDeliveryLookup();
}

function resetDeliveryView() {
  deliveryRegionField.value = "";
  deliveryComunaField.value = "";
  resetDeliveryMaintenanceFields();
  deliveryRegionOptions.classList.add("hidden");
  deliveryComunaOptions.classList.add("hidden");
  setDeliveryMaintenanceMode(false);
}

function resetDeliveryMaintenanceFields() {
  deliveryMaintenanceType.value = "pdv";
  deliveryMaintenancePdv.value = "";
  deliveryMaintenanceMessage.value = "TIENDA INHABILITADA POR HOY!";
  deliveryMaintenancePdv.placeholder = "Buscar por PDV";
  deliveryMaintenanceFeedback.textContent = "";
}

function formatMoney(value) {
  return `$ ${Math.round(Number(value) || 0).toLocaleString("es-CL")}`;
}

function getActivePrices() {
  return state.isClient ? state.clientPrices : state.nonClientPrices;
}

function getCurrentDiscountPercent() {
  return state.isClient ? state.clientDiscountPercent : state.nonClientDiscountPercent;
}

function fillDiscountOptions() {
  discountPercentField.innerHTML = "";
  DISCOUNT_OPTIONS.forEach((value) => {
    const option = document.createElement("option");
    option.value = value;
    option.textContent = `${value.toFixed(2)}%`;
    discountPercentField.append(option);
  });
}

function fillCycles() {
  billingCycleField.innerHTML = "";
  Object.keys(CYCLES).forEach((cycle) => {
    const option = document.createElement("option");
    option.value = cycle;
    option.textContent = cycle;
    billingCycleField.append(option);
  });
  billingCycleField.value = "54";
}

function fillPlans() {
  const previous = Number(planField.value);
  const activePrices = getActivePrices();
  planField.innerHTML = "";
  activePrices.forEach((price) => {
    const option = document.createElement("option");
    option.value = price;
    option.textContent = formatMoney(price);
    planField.append(option);
  });
  planField.value = String(activePrices.includes(previous) ? previous : activePrices[0]);
}

function renderPlansList() {
  const activePrices = getActivePrices();
  const additionalPrices = state.isClient ? state.clientAdditionalPrices : state.nonClientAdditionalPrices;
  plansList.innerHTML = "";
  activePrices.forEach((price) => {
    const item = document.createElement("div");
    item.className = "plans-list-item";
    item.textContent = formatMoney(price);
    plansList.append(item);
  });
  plansEditor.value = activePrices.join("\n");
  additionalPricesEditor.value = activePrices
    .map((price) => `${price}; ${additionalPrices[price] ?? getDefaultAdditionalUnitPrice(price)}`)
    .join("\n");
}

function syncClientButton() {
  clientToggleButton.textContent = `¿ES CLIENTE? ${state.isClient ? "SI" : "NO"}`;
}

function syncDiscountField() {
  discountPercentField.value = String(getCurrentDiscountPercent());
}

function setDefaultDate() {
  const today = new Date();
  activationDateField.value = new Date(today.getTime() - today.getTimezoneOffset() * 60000)
    .toISOString()
    .slice(0, 10);
}

function inferCycleFromDate(dateValue) {
  if (!dateValue) {
    return "54";
  }
  const date = new Date(`${dateValue}T12:00:00`);
  const day = date.getDate();
  if (day >= 8 && day <= 17) {
    return "52";
  }
  if (day >= 18 && day <= 27) {
    return "53";
  }
  return "54";
}

function getChargedDays() {
  const cycle = CYCLES[billingCycleField.value] || CYCLES[54];
  return state.isClient ? cycle.chargedDaysClient : cycle.chargedDaysNoClient;
}

function endOfMonthDay(date) {
  return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
}

function previousMonthEndDay(date) {
  return new Date(date.getFullYear(), date.getMonth(), 0).getDate();
}

function computeCycleMetrics(date, cycleCode) {
  const day = date.getDate();
  const cut =
    cycleCode === "52" ? 7 :
    cycleCode === "53" ? 15 :
    cycleCode === "54" ? 22 :
    Number(cycleCode) <= 51 ? 31 : 0;

  return {
    por: cut >= day ? cut - day : 31 - day + cut,
    divisor: 30,
    cut,
  };
}

function enforceSpecialPlanRules() {
  const currentPlan = Number(planField.value || 0);
  const isSpecial = !state.isClient && currentPlan === 3990;
  if (isSpecial) {
    totalLinesField.value = 1;
    discountPercentField.value = "0";
    totalLinesField.disabled = true;
    discountPercentField.disabled = true;
  } else {
    totalLinesField.disabled = false;
    discountPercentField.disabled = false;
  }
}

function renderAdditionalColumns(totalLines) {
  const additionalLines = Math.max(0, totalLines - 1);
  additionalColumns.innerHTML = "";

  for (let index = 0; index < 4; index += 1) {
    const active = index < additionalLines;
    const column = document.createElement("div");
    column.className = "plan-column additional-plan";
    column.innerHTML = `
      <div class="column-title">PLAN ADICIONAL</div>
      <div class="cell-value" data-role="charge">${active ? "$ 0" : "$ 0"}</div>
      <div class="cell-value" data-role="discount">${active ? "$ 0" : "$ 0"}</div>
      <div class="cell-value soft-cell" data-role="six">${active ? "$ 0" : "$ 0"}</div>
      <div class="cell-value green-cell" data-role="later">${active ? "$ 0" : "$ 0"}</div>
    `;
    if (!active) {
      column.style.opacity = "0.45";
    }
    additionalColumns.append(column);
  }
}

function getBenefits(planPrice) {
  if (planPrice === 3990) {
    return { minutes: "300", sms: "50", gb: "12", initialBalance: "$ 0" };
  }
  if (state.isClient) {
    return { minutes: "Libre", sms: "187", gb: "140", initialBalance: "$ 0" };
  }
  return { minutes: "Libre", sms: "400", gb: "300", initialBalance: "$ 0" };
}

function getDefaultAdditionalUnitPrice(planPrice) {
  return state.isClient
    ? CLIENT_ADDITIONAL_PRICING[planPrice] ?? 11990
    : NON_CLIENT_ADDITIONAL_PRICING[planPrice] ?? 10990;
}

function getAdditionalUnitPrice(planPrice) {
  const additionalPrices = state.isClient ? state.clientAdditionalPrices : state.nonClientAdditionalPrices;
  return Number(additionalPrices[planPrice] ?? getDefaultAdditionalUnitPrice(planPrice));
}

function updateCalculation() {
  const planPrice = Number(planField.value || 0);
  const totalLines = Math.max(1, Math.min(5, Number(totalLinesField.value || 1)));
  const additionalLines = Math.max(0, totalLines - 1);
  const additionalUnitPrice = getAdditionalUnitPrice(planPrice);
  const discountPercent = Number(discountPercentField.value || 0);
  const discountRate = discountPercent / 100;
  const cycle = CYCLES[billingCycleField.value] || CYCLES[54];
  const activationDate = activationDateField.value
    ? new Date(`${activationDateField.value}T12:00:00`)
    : new Date();
  const cycleMetrics = computeCycleMetrics(activationDate, billingCycleField.value);
  const chargedDays = cycleMetrics.por;

  const mainDiscount = state.isClient ? 0 : planPrice * discountRate;
  const mainSixMonths = state.isClient ? planPrice : planPrice - mainDiscount;
  const mainLater = planPrice;

  const additionalCharge = additionalLines * additionalUnitPrice;
  const additionalDiscount = additionalCharge * discountRate;
  const additionalSixMonths = additionalCharge - additionalDiscount;
  const additionalLater = additionalCharge;

  const totalCharge = state.isClient ? additionalCharge : planPrice + additionalCharge;
  const totalDiscount = state.isClient ? additionalDiscount : mainDiscount + additionalDiscount;
  const totalSixMonths = state.isClient ? additionalSixMonths : mainSixMonths + additionalSixMonths;
  const totalLater = state.isClient ? additionalLater : mainLater + additionalLater;
  const firstBill = totalSixMonths / cycleMetrics.divisor * chargedDays;

  renderAdditionalColumns(totalLines);
  const columns = additionalColumns.querySelectorAll(".additional-plan");
  columns.forEach((column, index) => {
    const isActive = index < additionalLines;
    const charge = isActive ? additionalUnitPrice : 0;
    const discount = isActive ? additionalUnitPrice * discountRate : 0;
    const six = isActive ? additionalUnitPrice - (additionalUnitPrice * discountRate) : 0;
    const later = isActive ? additionalUnitPrice : 0;
    column.style.opacity = isActive ? "1" : "0.45";
    column.querySelector('[data-role="charge"]').textContent = formatMoney(charge);
    column.querySelector('[data-role="discount"]').textContent = formatMoney(discount);
    column.querySelector('[data-role="six"]').textContent = formatMoney(six);
    column.querySelector('[data-role="later"]').textContent = formatMoney(later);
  });

  document.querySelector("#main-discount").textContent = formatMoney(mainDiscount);
  document.querySelector("#main-six-months").textContent = formatMoney(mainSixMonths);
  document.querySelector("#main-later").textContent = formatMoney(mainLater);
  document.querySelector("#total-charge").textContent = formatMoney(totalCharge);
  document.querySelector("#total-discount").textContent = formatMoney(totalDiscount);
  document.querySelector("#total-six-months").textContent = formatMoney(totalSixMonths);
  document.querySelector("#month-7-value").textContent = formatMoney(totalLater);
  document.querySelector("#first-bill").textContent = formatMoney(firstBill);
  document.querySelector("#months-1-6").textContent = formatMoney(totalSixMonths);
  document.querySelector("#later-total").textContent = formatMoney(totalLater);
  document.querySelector("#charged-days").textContent = chargedDays;
  document.querySelector("#period-days").textContent = cycleMetrics.divisor;
  document.querySelector("#cycle-detail").textContent = cycle.detail;
  document.querySelector("#cycle-bill").textContent = cycle.bill;
  document.querySelector("#cycle-due").textContent = cycle.due;
}

async function applyEditedPlans() {
  const prices = plansEditor.value
    .split(/\r?\n/)
    .map((line) => line.replace(/[^\d]/g, ""))
    .filter(Boolean)
    .map(Number)
    .filter((value) => value > 0);

  if (!prices.length) {
    return;
  }

  const additionalPrices = {};
  additionalPricesEditor.value
    .split(/\r?\n/)
    .forEach((line) => {
      const [planValue, additionalValue] = line.split(/[;,]/).map((value) => Number(value.replace(/[^\d]/g, "")));
      if (planValue > 0 && Number.isFinite(additionalValue)) {
        additionalPrices[planValue] = additionalValue;
      }
    });

  const completedAdditionalPrices = Object.fromEntries(
    prices.map((price) => [price, additionalPrices[price] ?? getDefaultAdditionalUnitPrice(price)])
  );

  if (state.isClient) {
    state.clientPrices = [...new Set(prices)].sort((a, b) => a - b);
    state.clientAdditionalPrices = completedAdditionalPrices;
  } else {
    state.nonClientPrices = [...new Set(prices)].sort((a, b) => a - b);
    state.nonClientAdditionalPrices = completedAdditionalPrices;
  }
  const synchronized = await saveState();
  syncAll();
  if (synchronized) {
    plansConfig.classList.add("hidden");
    return;
  }

  setConfigFeedback("No se pudo guardar para otros dispositivos. Revisa tu conexión e inténtalo nuevamente.", "warning");
}

function resetAll() {
  state.isClient = false;
  state.clientPrices = [...CLIENT_PRICES];
  state.nonClientPrices = [...NON_CLIENT_PRICES];
  state.clientDiscountPercent = 25;
  state.nonClientDiscountPercent = 50;
  state.clientAdditionalPrices = { ...CLIENT_ADDITIONAL_PRICING };
  state.nonClientAdditionalPrices = { ...NON_CLIENT_ADDITIONAL_PRICING };
  saveState();
  fillCycles();
  setDefaultDate();
  syncAll();
}

function syncAll() {
  syncClientButton();
  fillPlans();
  renderPlansList();
  syncDiscountField();
  billingCycleField.value = inferCycleFromDate(activationDateField.value);
  enforceSpecialPlanRules();
  updateCalculation();
}

function setDeliveryMode(active) {
  deliveryPanel.classList.toggle("hidden", !active);
  calculatorTopStrip.classList.toggle("hidden", active);
  calculatorContent.classList.toggle("hidden", active);
  cycleContent.classList.toggle("hidden", active);
  if (!active) {
    plansConfig.classList.add("hidden");
  }
}

function normalizeText(value) {
  return String(value || "").toLowerCase().normalize("NFD").replace(/\p{Diacritic}/gu, "").trim();
}

function uniqueSorted(values) {
  return [...new Set(values.filter(Boolean))].sort((a, b) => a.localeCompare(b, "es"));
}

function isAllowedRegion(value) {
  const normalized = normalizeText(value);
  return ALLOWED_REGIONS.some((item) => normalizeText(item) === normalized);
}

function isAllowedComuna(value) {
  const normalized = normalizeText(value);
  return ALLOWED_COMUNAS.some((item) => normalizeText(item) === normalized);
}

function renderComboOptions(container, values, targetInput) {
  container.innerHTML = values
    .map((value) => `<button type="button" class="combo-option" data-value="${value.replace(/"/g, "&quot;")}">${value}</button>`)
    .join("");

  container.querySelectorAll(".combo-option").forEach((button) => {
    button.addEventListener("click", () => {
      targetInput.value = button.dataset.value;
      container.classList.add("hidden");
      renderDeliveryLookup();
    });
  });
}

function syncDeliveryOptions() {
  const regionQuery = normalizeText(deliveryRegionField.value);
  const filteredRegions = ALLOWED_REGIONS.filter((item) => !regionQuery || normalizeText(item).includes(regionQuery));
  renderComboOptions(deliveryRegionOptions, filteredRegions, deliveryRegionField);

  const comunasFromData = uniqueSorted([
    ...deliveryData.delivery
      .filter((item) => isAllowedComuna(item.comuna))
      .filter((item) => !regionQuery || normalizeText(item.region) === regionQuery)
      .map((item) => item.comuna),
    ...deliveryData.tienda
      .filter((item) => isAllowedComuna(item.comuna))
      .filter((item) => !regionQuery || normalizeText(item.region) === regionQuery)
      .map((item) => item.comuna),
  ]);

  const comunas = regionQuery
    ? ALLOWED_COMUNAS.filter((item) => comunasFromData.some((value) => normalizeText(value) === normalizeText(item)))
    : ALLOWED_COMUNAS;
  const comunaQuery = normalizeText(deliveryComunaField.value);
  const filteredComunas = comunas.filter((item) => !comunaQuery || normalizeText(item).includes(comunaQuery));
  renderComboOptions(deliveryComunaOptions, filteredComunas, deliveryComunaField);
}

function summarizeList(values, emptyLabel) {
  const cleaned = uniqueSorted(values.filter((item) => item && item !== "SIN COBERTURA"));
  if (!cleaned.length) {
    return { text: emptyLabel, ok: false };
  }
  if (cleaned.length === 1) {
    return { text: cleaned[0], ok: true };
  }
  return { text: `${cleaned[0]} y ${cleaned.length - 1} más`, ok: true };
}

function getExpressOverride(item) {
  return deliveryExpressOverrides.find((entry) => {
    const entryValue = normalizeText(entry.value);
    const itemPdv = normalizeText(item.pdv);
    const itemComuna = normalizeText(item.comuna);
    const byPdv = entry.type === "pdv" && entryValue && itemPdv.includes(entryValue);
    const byComuna =
      entry.type === "comuna" &&
      entryValue &&
      (itemComuna.includes(entryValue) || entryValue.includes(itemComuna));
    return byPdv || byComuna;
  });
}

function getActiveDeliveryFilters() {
  const maintenanceActive = !deliveryMaintenancePanel.classList.contains("hidden");
  const maintenanceType = deliveryMaintenanceType.value;
  const maintenanceValue = deliveryMaintenancePdv.value.trim();
  const maintenanceQuery = normalizeText(maintenanceValue);

  return {
    maintenanceActive,
    maintenanceType,
    maintenanceValue,
    maintenanceQuery,
    regionQuery: maintenanceActive && maintenanceType === "comuna" && maintenanceQuery ? "" : normalizeText(deliveryRegionField.value),
    comunaQuery: maintenanceActive && maintenanceType === "comuna" && maintenanceQuery ? maintenanceQuery : normalizeText(deliveryComunaField.value),
  };
}

function getExpressMatches(deliveryMatches, filters) {
  const { maintenanceActive, maintenanceType, maintenanceQuery } = filters;

  return deliveryMatches
    .filter((item) => item.pdv && item.pdv !== "SIN COBERTURA")
    .filter((item) => {
      if (!maintenanceActive || !maintenanceQuery) {
        return true;
      }
      if (maintenanceType === "pdv") {
        return normalizeText(item.pdv).includes(maintenanceQuery);
      }
      return normalizeText(item.comuna).includes(maintenanceQuery);
    })
    .map((item) => ({ ...item, override: getExpressOverride(item) }));
}

function renderDeliveryLookup() {
  syncDeliveryOptions();
  const filters = getActiveDeliveryFilters();
  const { regionQuery, comunaQuery, maintenanceActive, maintenanceType, maintenanceQuery } = filters;

  const deliveryMatches = deliveryData.delivery.filter((item) => {
    const allowedRegion = isAllowedRegion(item.region);
    const allowedComuna = isAllowedComuna(item.comuna);
    const matchRegion = !regionQuery || normalizeText(item.region).includes(regionQuery);
    const matchComuna = !comunaQuery || normalizeText(item.comuna).includes(comunaQuery);
    return allowedRegion && allowedComuna && matchRegion && matchComuna;
  });

  const storeMatches = deliveryData.tienda.filter((item) => {
    const allowedRegion = isAllowedRegion(item.region);
    const allowedComuna = isAllowedComuna(item.comuna);
    const matchRegion = !regionQuery || normalizeText(item.region).includes(regionQuery);
    const matchComuna = !comunaQuery || normalizeText(item.comuna).includes(comunaQuery);
    return allowedRegion && allowedComuna && matchRegion && matchComuna;
  });
  const expressItems = getExpressMatches(deliveryMatches, filters);

  if (!regionQuery && !comunaQuery) {
    if (maintenanceActive && maintenanceQuery) {
      renderExpressResults(expressItems, "Sin cobertura");
      deliveryRegularStatus.textContent = "Sin búsqueda";
      retiroStatus.textContent = "Sin búsqueda";
      deliveryRegularStatus.className = "";
      retiroStatus.className = "";
      return;
    }
    deliveryRegularStatus.textContent = "Sin búsqueda";
    deliveryExpressStatus.textContent = "Sin búsqueda";
    retiroStatus.textContent = "Sin búsqueda";
    deliveryRegularStatus.className = "";
    deliveryExpressStatus.className = "";
    retiroStatus.className = "";
    return;
  }

  const regularItems = deliveryMatches.filter((item) => item.delivery_regular && item.delivery_regular !== "SIN COBERTURA");
  const regularSummary = summarizeList(deliveryMatches.map((item) => item.delivery_regular), "Sin cobertura");
  const expressSummary = summarizeList(
    expressItems.map((item) => item.nombre_pdv ? `${item.nombre_pdv} / ${item.lunes_viernes}` : ""),
    "Sin cobertura"
  );
  const retiroSummary = summarizeList(
    storeMatches
      .filter((item) => item.operacion === "SI")
      .map((item) => `${item.nombre_tienda} / ${item.direccion}`),
    "Sin cobertura"
  );
  const hasStore = storeMatches.length > 0;

  if (regularItems.length) {
    deliveryRegularStatus.className = "delivery-detail-text";
    deliveryRegularStatus.innerHTML = regularItems
      .map((item) => `
        <div class="store-detail delivery-detail-blue">
          <strong>${item.delivery_regular}</strong>
        </div>
      `)
      .join("");
  } else {
    deliveryRegularStatus.textContent = regularSummary.text;
    deliveryRegularStatus.className = "status-no";
  }

  renderExpressResults(expressItems, expressSummary.text);

  if (hasStore) {
    retiroStatus.className = "delivery-detail-text";
    retiroStatus.innerHTML = storeMatches
      .filter((item) => item.operacion === "SI")
      .map((item) => `
        <div class="store-detail delivery-detail-blue">
          <strong>${item.nombre_tienda}</strong>
          <div>PDV: ${item.pdv}</div>
          <div>Dirección: ${item.direccion || "Sin información"}</div>
          <div>Horario: ${item.lunes_viernes || "Sin información"} - ${item.sabado || "Sin información"} - ${item.domingo || "Sin información"}</div>
        </div>
      `)
      .join("");
  } else {
    const noCoverage = /sin cobertura/i.test(retiroSummary.text);
    retiroStatus.className = "status-no";
    retiroStatus.textContent = retiroSummary.text;
    if (noCoverage) {
      retiroStatus.classList.add("coverage-none");
    }
  }
}

function renderExpressResults(expressItems, emptyText) {
  if (expressItems.length) {
    deliveryExpressStatus.className = "status-ok";
    deliveryExpressStatus.innerHTML = expressItems
      .map((item) => `
        <div class="store-detail">
          <strong>${item.nombre_pdv}</strong>
          <div>PDV: ${item.pdv}</div>
          <div>L-V: ${item.lunes_viernes || "Sin información"}</div>
          <div>Sábado: ${item.sabado || "Sin información"}</div>
          ${item.override?.message ? `<div class="coverage-none">${item.override.message}</div>` : ""}
        </div>
      `)
      .join("");
    return;
  }

  const noCoverage = /sin cobertura/i.test(emptyText);
  deliveryExpressStatus.textContent = emptyText;
  deliveryExpressStatus.className = noCoverage ? "status-no coverage-none" : "status-no";
}

function saveDeliveryMaintenanceOverride() {
  const type = deliveryMaintenanceType.value;
  const value = deliveryMaintenancePdv.value.trim();
  const message = "TIENDA INHABILITADA POR HOY!";

  if (!value) {
    deliveryMaintenanceFeedback.textContent = "Ingresa un valor para buscar.";
    return;
  }

  deliveryExpressOverrides = deliveryExpressOverrides.filter((entry) => {
    return !(entry.type === type && normalizeText(entry.value) === normalizeText(value));
  });

  deliveryExpressOverrides.push({ type, value, message });
  saveDeliveryExpressOverrides();
  deliveryMaintenanceFeedback.textContent = "Mensaje guardado para Delivery Express.";
  renderDeliveryLookup();
}

function clearDeliveryMaintenanceOverride() {
  const type = deliveryMaintenanceType.value;
  const value = deliveryMaintenancePdv.value.trim();

  if (!value) {
    deliveryMaintenanceFeedback.textContent = "Ingresa el PDV o comuna que deseas restaurar.";
    return;
  }

  const previousLength = deliveryExpressOverrides.length;
  deliveryExpressOverrides = deliveryExpressOverrides.filter((entry) => {
    if (entry.type !== type) {
      return true;
    }
    const savedValue = normalizeText(entry.value);
    const currentValue = normalizeText(value);
    if (type === "pdv") {
      return !(savedValue.includes(currentValue) || currentValue.includes(savedValue));
    }
    return !(savedValue.includes(currentValue) || currentValue.includes(savedValue));
  });
  saveDeliveryExpressOverrides();

  deliveryMaintenanceFeedback.textContent =
    deliveryExpressOverrides.length === previousLength
      ? "No había un bloqueo guardado para ese valor."
      : "Se restauró la información de Delivery Express.";
  renderDeliveryLookup();
}

async function init() {
  deliveryData = window.DELIVERY_DATA || { delivery: [], tienda: [] };
  syncDeliveryOptions();
  fillDiscountOptions();
  fillCycles();
  setDefaultDate();
  syncAll();
  if (window.entelFirebaseSync?.enabled) {
    setupFirebaseSync();
  }
}

planField.addEventListener("change", () => {
  enforceSpecialPlanRules();
  updateCalculation();
});

totalLinesField.addEventListener("input", updateCalculation);
billingCycleField.addEventListener("change", updateCalculation);
activationDateField.addEventListener("change", () => {
  billingCycleField.value = inferCycleFromDate(activationDateField.value);
  updateCalculation();
});
discountPercentField.addEventListener("change", () => {
  if (state.isClient) {
    state.clientDiscountPercent = Number(discountPercentField.value || 0);
  } else {
    state.nonClientDiscountPercent = Number(discountPercentField.value || 0);
  }
  saveState();
  updateCalculation();
});

clientToggleButton.addEventListener("click", () => {
  state.isClient = !state.isClient;
  saveState();
  syncAll();
});

maintenanceToggleButton.addEventListener("click", () => {
  const password = window.prompt("Ingrese la contraseña de mantenimiento");
  if (password === null) {
    return;
  }
  if (password !== MAINTENANCE_PASSWORD) {
    window.alert("Contraseña incorrecta");
    return;
  }
  plansConfig.classList.toggle("hidden");
});

saveConfigButton.addEventListener("click", applyEditedPlans);
resetConfigButton.addEventListener("click", resetAll);

deliveryButton.addEventListener("click", () => {
  resetDeliveryView();
  setDeliveryMode(true);
});

deliveryCalculatorButton.addEventListener("click", () => {
  resetDeliveryView();
  setDeliveryMode(false);
});
deliveryMaintenanceToggle.addEventListener("click", () => {
  if (!deliveryMaintenancePanel.classList.contains("hidden")) {
    resetDeliveryMaintenanceFields();
    setDeliveryMaintenanceMode(false);
    return;
  }
  const password = window.prompt("Ingrese la contraseña de mantenimiento");
  if (password === null) {
    return;
  }
  if (password !== MAINTENANCE_PASSWORD) {
    window.alert("Contraseña incorrecta");
    return;
  }
  deliveryRegionField.value = "";
  deliveryComunaField.value = "";
  resetDeliveryMaintenanceFields();
  setDeliveryMaintenanceMode(true);
});
deliveryMaintenanceSave.addEventListener("click", saveDeliveryMaintenanceOverride);
deliveryMaintenanceClear.addEventListener("click", () => {
  clearDeliveryMaintenanceOverride();
  deliveryMaintenanceType.value = "pdv";
  deliveryMaintenancePdv.value = "";
  deliveryMaintenanceMessage.value = "TIENDA INHABILITADA POR HOY!";
  deliveryMaintenancePdv.placeholder = "Buscar por PDV";
  renderDeliveryLookup();
});

deliveryMaintenanceType.addEventListener("change", () => {
  deliveryMaintenancePdv.placeholder =
    deliveryMaintenanceType.value === "pdv" ? "Buscar por PDV" : "Buscar por comuna";
  renderDeliveryLookup();
});
deliveryMaintenancePdv.addEventListener("input", renderDeliveryLookup);

deliveryRegionField.addEventListener("input", renderDeliveryLookup);
deliveryComunaField.addEventListener("input", renderDeliveryLookup);
deliveryRegionField.addEventListener("focus", () => {
  syncDeliveryOptions();
  deliveryRegionOptions.classList.remove("hidden");
});
deliveryComunaField.addEventListener("focus", () => {
  syncDeliveryOptions();
  deliveryComunaOptions.classList.remove("hidden");
});
deliveryRegionToggle.addEventListener("click", () => {
  syncDeliveryOptions();
  deliveryRegionOptions.classList.toggle("hidden");
});
deliveryComunaToggle.addEventListener("click", () => {
  syncDeliveryOptions();
  deliveryComunaOptions.classList.toggle("hidden");
});
document.addEventListener("click", (event) => {
  if (!event.target.closest('[data-combo="region"]')) {
    deliveryRegionOptions.classList.add("hidden");
  }
  if (!event.target.closest('[data-combo="comuna"]')) {
    deliveryComunaOptions.classList.add("hidden");
  }
});

window.addEventListener("entel-firebase-ready", () => {
  setupFirebaseSync();
});

init();
