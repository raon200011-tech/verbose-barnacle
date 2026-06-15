/**
 * QuantumBalance - Chemistry Simulator Logic
 */

// 1. Stage Configurations & Molecule Geometry Profiles (Flat 2D Coordinates)
const MOLECULES_GEOMETRY = {
  'H2': {
    atoms: [
      { id: 1, type: 'H', label: 'H', x: -22, y: 0, size: 28 },
      { id: 2, type: 'H', label: 'H', x: 22, y: 0, size: 28 }
    ],
    bonds: [[1, 2]]
  },
  'O2': {
    atoms: [
      { id: 1, type: 'O', label: 'O', x: -24, y: 0, size: 40 },
      { id: 2, type: 'O', label: 'O', x: 24, y: 0, size: 40 }
    ],
    bonds: [[1, 2]]
  },
  'H2O': {
    atoms: [
      { id: 1, type: 'O', label: 'O', x: 0, y: -10, size: 40 },
      { id: 2, type: 'H', label: 'H', x: -28, y: 20, size: 28 },
      { id: 3, type: 'H', label: 'H', x: 28, y: 20, size: 28 }
    ],
    bonds: [[1, 2], [1, 3]]
  },
  'N2': {
    atoms: [
      { id: 1, type: 'N', label: 'N', x: -24, y: 0, size: 38 },
      { id: 2, type: 'N', label: 'N', x: 24, y: 0, size: 38 }
    ],
    bonds: [[1, 2]]
  },
  'NH3': {
    atoms: [
      { id: 1, type: 'N', label: 'N', x: 0, y: -10, size: 38 },
      { id: 2, type: 'H', label: 'H', x: -28, y: 15, size: 28 },
      { id: 3, type: 'H', label: 'H', x: 28, y: 15, size: 28 },
      { id: 4, type: 'H', label: 'H', x: 0, y: 32, size: 28 }
    ],
    bonds: [[1, 2], [1, 3], [1, 4]]
  },
  'CO': {
    atoms: [
      { id: 1, type: 'C', label: 'C', x: -22, y: 0, size: 38 },
      { id: 2, type: 'O', label: 'O', x: 22, y: 0, size: 40 }
    ],
    bonds: [[1, 2]]
  },
  'CO2': {
    atoms: [
      { id: 1, type: 'C', label: 'C', x: 0, y: 0, size: 38 },
      { id: 2, type: 'O', label: 'O', x: -38, y: 0, size: 40 },
      { id: 3, type: 'O', label: 'O', x: 38, y: 0, size: 40 }
    ],
    bonds: [[1, 2], [1, 3]]
  },
  'CH4': {
    atoms: [
      { id: 1, type: 'C', label: 'C', x: 0, y: 0, size: 38 },
      { id: 2, type: 'H', label: 'H', x: -26, y: -26, size: 28 },
      { id: 3, type: 'H', label: 'H', x: 26, y: -26, size: 28 },
      { id: 4, type: 'H', label: 'H', x: -26, y: 26, size: 28 },
      { id: 5, type: 'H', label: 'H', x: 26, y: 26, size: 28 }
    ],
    bonds: [[1, 2], [1, 3], [1, 4], [1, 5]]
  },
  'C3H8': {
    atoms: [
      { id: 1, type: 'C', label: 'C', x: -35, y: 0, size: 38 },
      { id: 2, type: 'C', label: 'C', x: 0, y: 0, size: 38 },
      { id: 3, type: 'C', label: 'C', x: 35, y: 0, size: 38 },
      // Hydrogens on C1
      { id: 4, type: 'H', label: 'H', x: -55, y: 0, size: 28 },
      { id: 5, type: 'H', label: 'H', x: -35, y: -28, size: 28 },
      { id: 6, type: 'H', label: 'H', x: -35, y: 28, size: 28 },
      // Hydrogens on C2
      { id: 7, type: 'H', label: 'H', x: 0, y: -28, size: 28 },
      { id: 8, type: 'H', label: 'H', x: 0, y: 28, size: 28 },
      // Hydrogens on C3
      { id: 9, type: 'H', label: 'H', x: 55, y: 0, size: 28 },
      { id: 10, type: 'H', label: 'H', x: 35, y: -28, size: 28 },
      { id: 11, type: 'H', label: 'H', x: 35, y: 28, size: 28 }
    ],
    bonds: [
      [1, 2], [2, 3],
      [1, 4], [1, 5], [1, 6],
      [2, 7], [2, 8],
      [3, 9], [3, 10], [3, 11]
    ]
  },
  'Fe': {
    atoms: [
      { id: 1, type: 'Fe', label: 'Fe', x: 0, y: 0, size: 48 }
    ],
    bonds: []
  },
  'Fe2O3': {
    atoms: [
      { id: 1, type: 'Fe', label: 'Fe', x: -28, y: -12, size: 48 },
      { id: 2, type: 'Fe', label: 'Fe', x: 28, y: -12, size: 48 },
      { id: 3, type: 'O', label: 'O', x: -50, y: 15, size: 40 },
      { id: 4, type: 'O', label: 'O', x: 0, y: 15, size: 40 },
      { id: 5, type: 'O', label: 'O', x: 50, y: 15, size: 40 }
    ],
    bonds: [
      [1, 3], [1, 4], [2, 4], [2, 5]
    ]
  }
};

const STAGES = [
  {
    id: 1,
    title: '물 분자 합성',
    description: '수소 분자와 산소 분자가 결합하여 물 분자를 합성하는 정밀 화학 방정식의 계수를 맞추세요.',
    formulaText: 'H₂ + O₂ ➔ H₂O',
    reactants: [
      { formula: 'H2', name: '수소 분자' },
      { formula: 'O2', name: '산소 분자' }
    ],
    products: [
      { formula: 'H2O', name: '물 분자' }
    ],
    correctCoeffs: [2, 1, 2], // 2 H2 + 1 O2 -> 2 H2O
    elements: { 'H': { color: '#ffffff' }, 'O': { color: '#ff3366' } }
  },
  {
    id: 2,
    title: '암모니아(하버법) 합성',
    description: '공기 중 질소와 수소를 반응시켜 비료의 원료가 되는 암모니아를 제조하는 반응식입니다.',
    formulaText: 'N₂ + H₂ ➔ NH₃',
    reactants: [
      { formula: 'N2', name: '질소 분자' },
      { formula: 'H2', name: '수소 분자' }
    ],
    products: [
      { formula: 'NH3', name: '암모니아' }
    ],
    correctCoeffs: [1, 3, 2], // N2 + 3 H2 -> 2 NH3
    elements: { 'N': { color: '#3b82f6' }, 'H': { color: '#ffffff' } }
  },
  {
    id: 3,
    title: '일산화탄소 완전 산화',
    description: '유독한 일산화탄소 기체가 산소와 반응하여 안정한 이산화탄소 기체로 변환되는 과정입니다.',
    formulaText: 'CO + O₂ ➔ CO₂',
    reactants: [
      { formula: 'CO', name: '일산화탄소' },
      { formula: 'O2', name: '산소 기체' }
    ],
    products: [
      { formula: 'CO2', name: '이산화탄소' }
    ],
    correctCoeffs: [2, 1, 2], // 2 CO + O2 -> 2 CO2
    elements: { 'C': { color: '#374151' }, 'O': { color: '#ff3366' } }
  },
  {
    id: 4,
    title: '메탄 가스의 연소 반응',
    description: '천연가스의 주성분인 메탄이 연소되어 이산화탄소와 물을 내보내는 대표적인 탄화수소 연소 반응식입니다.',
    formulaText: 'CH₄ + O₂ ➔ CO₂ + H₂O',
    reactants: [
      { formula: 'CH4', name: '메탄' },
      { formula: 'O2', name: '산소 분자' }
    ],
    products: [
      { formula: 'CO2', name: '이산화탄소' },
      { formula: 'H2O', name: '물 분자' }
    ],
    correctCoeffs: [1, 2, 1, 2], // CH4 + 2 O2 -> CO2 + 2 H2O
    elements: { 'C': { color: '#374151' }, 'H': { color: '#ffffff' }, 'O': { color: '#ff3366' } }
  },
  {
    id: 5,
    title: '프로판 연소 반응',
    description: '휴대용 버너 연료 등으로 쓰이는 프로판 가스의 강력한 발열 연소 반응식입니다.',
    formulaText: 'C₃H₈ + O₂ ➔ CO₂ + H₂O',
    reactants: [
      { formula: 'C3H8', name: '프로판' },
      { formula: 'O2', name: '산소 분자' }
    ],
    products: [
      { formula: 'CO2', name: '이산화탄소' },
      { formula: 'H2O', name: '물 분자' }
    ],
    correctCoeffs: [1, 5, 3, 4], // C3H8 + 5 O2 -> 3 CO2 + 4 H2O
    elements: { 'C': { color: '#374151' }, 'H': { color: '#ffffff' }, 'O': { color: '#ff3366' } }
  },
  {
    id: 6,
    title: '철의 산화 반응 (녹 생성)',
    description: '철이 대기 중의 산소와 오랜 시간 반응하여 붉은색 산화철(녹)을 만드는 산화 반응식입니다.',
    formulaText: 'Fe + O₂ ➔ Fe₂O₃',
    reactants: [
      { formula: 'Fe', name: '철 원자' },
      { formula: 'O2', name: '산소 분자' }
    ],
    products: [
      { formula: 'Fe2O3', name: '산화철' }
    ],
    correctCoeffs: [4, 3, 2], // 4 Fe + 3 O2 -> 2 Fe2O3
    elements: { 'Fe': { color: '#f59e0b' }, 'O': { color: '#ff3366' } }
  }
];

// 2. State Management
let currentStageIndex = 0;
let currentCoeffs = []; // User's input coefficients e.g., [1, 1, 1]
let completedStages = new Set();

// DOM elements
const stageListContainer = document.getElementById('stage-list-container');
const progressText = document.getElementById('progress-text');
const progressIndicator = document.getElementById('progress-indicator');
const stageDescription = document.getElementById('stage-description');
const equationDisplayContainer = document.getElementById('equation-display-container');
const reactantsGroup = document.getElementById('reactants-group');
const productsGroup = document.getElementById('products-group');
const reactantsBalanceList = document.getElementById('reactants-balance-list');
const productsBalanceList = document.getElementById('products-balance-list');
const successOverlay = document.getElementById('success-overlay');
const nextStageBtn = document.getElementById('next-stage-btn');
const resetCoeffBtn = document.getElementById('reset-coeff-btn');
const checkAnswerBtn = document.getElementById('check-answer-btn');

// Initialize App
function initApp() {
  loadStage(0);
  renderStageList();
  
  // Register globally interactive actions
  resetCoeffBtn.addEventListener('click', resetCoefficients);
  nextStageBtn.addEventListener('click', proceedToNextStage);
  checkAnswerBtn.addEventListener('click', checkUserAnswer);
}

// Render the stage list panel
function renderStageList() {
  stageListContainer.innerHTML = '';
  STAGES.forEach((stage, index) => {
    const btn = document.createElement('button');
    btn.className = `stage-btn ${index === currentStageIndex ? 'active' : ''} ${completedStages.has(index) ? 'completed' : ''}`;
    btn.innerHTML = `
      <div class="stage-info-meta">
        <span class="stage-title">${stage.id}. ${stage.title}</span>
        <span class="stage-formula">${stage.formulaText}</span>
      </div>
      <div class="status-dot"></div>
    `;
    btn.addEventListener('click', () => {
      loadStage(index);
    });
    stageListContainer.appendChild(btn);
  });
  
  // Progress Bar updates
  progressText.textContent = `${completedStages.size} / ${STAGES.length} 완료`;
  progressIndicator.style.width = `${(completedStages.size / STAGES.length) * 100}%`;
}

// Load chemistry stage details
function loadStage(stageIndex) {
  currentStageIndex = stageIndex;
  const stage = STAGES[stageIndex];
  
  stageDescription.textContent = stage.description;
  
  // Total reactant and product formulas length
  const totalItemsCount = stage.reactants.length + stage.products.length;
  currentCoeffs = Array(totalItemsCount).fill(1);
  
  successOverlay.classList.remove('show');
  
  renderEquationControls();
  updateSimulation();
  renderStageList();
}

// Render dynamic coefficients selection controls
function renderEquationControls() {
  const stage = STAGES[currentStageIndex];
  equationDisplayContainer.innerHTML = '';
  
  let coeffIndex = 0;
  
  // Helper to render molecule elements with controllers
  function appendMoleculeControls(list, parentContainer, isProductList) {
    list.forEach((item, index) => {
      if (index > 0) {
        const plus = document.createElement('span');
        plus.className = 'plus-sign';
        plus.textContent = '+';
        parentContainer.appendChild(plus);
      }
      
      const elDiv = document.createElement('div');
      elDiv.className = 'eq-element';
      
      const currentValIndex = coeffIndex; // capture closure value
      
      elDiv.innerHTML = `
        <div class="coeff-selector">
          <button class="coeff-btn val-down" data-idx="${currentValIndex}">−</button>
          <span class="coeff-value" id="coeff-${currentValIndex}">1</span>
          <button class="coeff-btn val-up" data-idx="${currentValIndex}">+</button>
        </div>
        <span>${formatFormula(item.formula)}</span>
      `;
      parentContainer.appendChild(elDiv);
      coeffIndex++;
    });
  }
  
  // Reactants controls
  appendMoleculeControls(stage.reactants, equationDisplayContainer, false);
  
  // Reaction Arrow
  const arrow = document.createElement('span');
  arrow.className = 'arrow-sign';
  arrow.textContent = '➔';
  equationDisplayContainer.appendChild(arrow);
  
  // Products controls
  appendMoleculeControls(stage.products, equationDisplayContainer, true);
  
  // Register click events to up/down arrows
  document.querySelectorAll('.coeff-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const idx = parseInt(e.target.dataset.idx);
      const isUp = e.target.classList.contains('val-up');
      
      if (isUp) {
        currentCoeffs[idx] = Math.min(currentCoeffs[idx] + 1, 9);
      } else {
        currentCoeffs[idx] = Math.max(currentCoeffs[idx] - 1, 1);
      }
      
      document.getElementById(`coeff-${idx}`).textContent = currentCoeffs[idx];
      updateSimulation();
    });
  });
}

// Reset coefficients to 1
function resetCoefficients() {
  currentCoeffs = currentCoeffs.map(() => 1);
  document.querySelectorAll('.coeff-value').forEach((el, index) => {
    el.textContent = '1';
  });
  updateSimulation();
}

// Convert numbers in formula text to subscripts (e.g. H2O -> H₂O)
function formatFormula(formula) {
  return formula.replace(/([A-Za-z]+)(\d+)/g, (match, element, count) => {
    const subscripts = {
      '0': '₀', '1': '₁', '2': '₂', '3': '₃', '4': '₄',
      '5': '₅', '6': '₆', '7': '₇', '8': '₈', '9': '₉'
    };
    const sub = count.split('').map(digit => subscripts[digit] || digit).join('');
    return element + sub;
  });
}

// Core Simulation loop updater
function updateSimulation() {
  const stage = STAGES[currentStageIndex];
  
  // Clear visual fields
  reactantsGroup.innerHTML = '';
  productsGroup.innerHTML = '';
  
  // Calculate element stats
  const reactantsStats = {};
  const productsStats = {};
  
  // Initialize elements structure
  Object.keys(stage.elements).forEach(el => {
    reactantsStats[el] = 0;
    productsStats[el] = 0;
  });
  
  let coeffCounter = 0;
  
  // Calculate counts for dynamic scaling
  let totalReactantMolecules = 0;
  stage.reactants.forEach((item, idx) => {
    totalReactantMolecules += currentCoeffs[idx];
  });
  // Scale dynamically: e.g. 1-2 molecules: scale 0.75, 3 molecules: 0.6, 4 molecules: 0.45, 5+ molecules: 0.35
  const reactantScale = Math.max(0.35, Math.min(0.75, 2.2 / totalReactantMolecules));
  
  // Render reactants molecules and count elements
  stage.reactants.forEach((item, idx) => {
    const qty = currentCoeffs[coeffCounter];
    countElements(item.formula, qty, reactantsStats);
    
    const colDiv = document.createElement('div');
    colDiv.className = 'molecule-column';
    reactantsGroup.appendChild(colDiv);
    
    for (let i = 0; i < qty; i++) {
      create3DMolecule(item.formula, colDiv, reactantScale);
    }
    coeffCounter++;
  });
  
  let totalProductMolecules = 0;
  stage.products.forEach((item, idx) => {
    totalProductMolecules += currentCoeffs[stage.reactants.length + idx];
  });
  const productScale = Math.max(0.35, Math.min(0.75, 2.2 / totalProductMolecules));
  
  // Render products molecules and count elements
  stage.products.forEach(item => {
    const qty = currentCoeffs[coeffCounter];
    countElements(item.formula, qty, productsStats);
    
    const colDiv = document.createElement('div');
    colDiv.className = 'molecule-column';
    productsGroup.appendChild(colDiv);
    
    for (let i = 0; i < qty; i++) {
      create3DMolecule(item.formula, colDiv, productScale);
    }
    coeffCounter++;
  });
  
  // Update UI Stats board
  renderStatsTable(reactantsStats, reactantsBalanceList, productsStats);
  renderStatsTable(productsStats, productsBalanceList, reactantsStats);
}

// Count elements helper
function countElements(formula, coefficient, stats) {
  // Regex to extract elements & counts, e.g. C3H8 -> C:3, H:8
  const regex = /([A-Z][a-z]*)(\d*)/g;
  let match;
  while ((match = regex.exec(formula)) !== null) {
    const el = match[1];
    const count = parseInt(match[2] || 1);
    if (stats[el] !== undefined) {
      stats[el] += count * coefficient;
    }
  }
}

// Create beautifully aligned, dynamic 2D flat structures
function create3DMolecule(formula, parentContainer, scaleFactor) {
  const geom = MOLECULES_GEOMETRY[formula];
  if (!geom) return;
  
  const molContainer = document.createElement('div');
  molContainer.className = 'molecule-3d';
  molContainer.style.transform = `scale(${scaleFactor})`;
  // Reduce container height margins if scaled down to stack closer
  if (scaleFactor < 0.6) {
    molContainer.style.margin = '-15px 0';
  } else if (scaleFactor < 0.45) {
    molContainer.style.margin = '-25px 0';
  }
  
  const orbit = document.createElement('div');
  orbit.className = 'molecule-orbit';
  
  // Render Atoms
  geom.atoms.forEach(atom => {
    const atomDiv = document.createElement('div');
    atomDiv.className = `atom atom-${atom.type}`;
    atomDiv.setAttribute('data-label', atom.label);
    
    // Scale size
    atomDiv.style.width = `${atom.size}px`;
    atomDiv.style.height = `${atom.size}px`;
    
    // 2D placement
    atomDiv.style.transform = `translate(${atom.x}px, ${atom.y}px)`;
    atomDiv.style.marginLeft = `-${atom.size/2}px`;
    atomDiv.style.marginTop = `-${atom.size/2}px`;
    
    orbit.appendChild(atomDiv);
  });
  
  // Render Bonds between atoms
  geom.bonds.forEach(([idA, idB]) => {
    const atomA = geom.atoms.find(a => a.id === idA);
    const atomB = geom.atoms.find(a => a.id === idB);
    if (!atomA || !atomB) return;
    
    const bondDiv = document.createElement('div');
    bondDiv.className = 'bond';
    
    // Compute distance and vector angles
    const dx = atomB.x - atomA.x;
    const dy = atomB.y - atomA.y;
    const dist = Math.sqrt(dx*dx + dy*dy);
    
    // Position of starting atom
    bondDiv.style.width = `${dist}px`;
    bondDiv.style.height = '4px';
    bondDiv.style.left = '50%';
    bondDiv.style.top = '50%';
    
    // Align with 2D rotation angle
    const rot = Math.atan2(dy, dx) * 180 / Math.PI;
    
    bondDiv.style.transform = `
      translate(${atomA.x}px, ${atomA.y}px)
      rotate(${rot}deg)
    `;
    
    orbit.appendChild(bondDiv);
  });
  
  molContainer.appendChild(orbit);
  parentContainer.appendChild(molContainer);
}

// Render balance count widgets
function renderStatsTable(stats, listContainer, targetStats) {
  listContainer.innerHTML = '';
  
  Object.keys(stats).forEach(el => {
    const count = stats[el];
    const targetCount = targetStats[el];
    const isBalanced = count === targetCount;
    
    const row = document.createElement('div');
    row.className = 'balance-item';
    
    const colors = {
      'H': '#ffffff',
      'O': '#ff3366',
      'C': '#374151',
      'N': '#3b82f6',
      'Fe': '#f59e0b'
    };
    
    row.innerHTML = `
      <div class="balance-label">
        <div class="mini-dot" style="background-color: ${colors[el] || '#fff'}"></div>
        <span>${el}</span>
      </div>
      <div class="balance-status">
        <span>${count}</span>
        ${isBalanced ? '<span class="status-check">✓</span>' : '<span class="status-cross">✗</span>'}
      </div>
    `;
    listContainer.appendChild(row);
  });
}

// Check matching correct coefficients or equal stats matching on button click
function checkUserAnswer() {
  const stage = STAGES[currentStageIndex];
  
  // Recalculate stats for reactants and products
  const rStats = {};
  const pStats = {};
  
  Object.keys(stage.elements).forEach(el => {
    rStats[el] = 0;
    pStats[el] = 0;
  });
  
  let coeffCounter = 0;
  
  stage.reactants.forEach(item => {
    const qty = currentCoeffs[coeffCounter];
    countElements(item.formula, qty, rStats);
    coeffCounter++;
  });
  
  stage.products.forEach(item => {
    const qty = currentCoeffs[coeffCounter];
    countElements(item.formula, qty, pStats);
    coeffCounter++;
  });
  
  let isPerfect = true;
  
  // Both left & right side element counts must match exactly
  Object.keys(rStats).forEach(el => {
    if (rStats[el] !== pStats[el]) {
      isPerfect = false;
    }
  });
  
  // Double-verify using predefined solution vectors to prevent coefficient multiples
  const solution = stage.correctCoeffs;
  let matchCorrect = true;
  for (let i = 0; i < solution.length; i++) {
    if (currentCoeffs[i] !== solution[i]) {
      matchCorrect = false;
    }
  }
  
  if (isPerfect && matchCorrect) {
    // Stage completed successfully
    completedStages.add(currentStageIndex);
    setTimeout(() => {
      successOverlay.classList.add('show');
      renderStageList();
    }, 100);
  } else {
    // Premium failure styling feedback (Red outline glow + screen shake)
    const container = document.querySelector('.visualizer-container');
    container.style.borderColor = 'var(--neon-magenta)';
    container.style.boxShadow = '0 0 30px var(--neon-magenta-glow)';
    container.style.animation = 'shake 0.5s ease-in-out';
    
    setTimeout(() => {
      container.style.borderColor = '';
      container.style.boxShadow = '';
      container.style.animation = '';
    }, 1000);
  }
}

// Stage transition handlers
function proceedToNextStage() {
  if (currentStageIndex + 1 < STAGES.length) {
    loadStage(currentStageIndex + 1);
  } else {
    // Final win screen!
    successOverlay.innerHTML = `
      <div class="success-icon">✨👑🏆👑✨</div>
      <div class="success-title">최종 시뮬레이션 완료!</div>
      <div class="success-desc">축하합니다! 모든 핵심 화학 반응식의 밸런스를 성공적으로 조율하셨습니다.</div>
      <button class="btn-primary" onclick="window.location.reload()">처음부터 다시하기 ➔</button>
    `;
    successOverlay.classList.add('show');
  }
}

// Boot up
window.onload = initApp;
