// Dados do "Pizza Meter" no Pentágono
const X = [1,   2,  3,  4,  5,  6,  7,  8,  9, 10];  // Nível de Crise (1 a 10)
const Y = [12,  18, 21, 33, 50, 68, 73, 83, 94, 125]; // Pizzas pedidas de madrugada

const n = X.length;

// --- 1. CÁLCULO DAS MÉDIAS ---
let somaX = 0, somaY = 0;
for (let i = 0; i < n; i++) {
    somaX += X[i];
    somaY += Y[i];
}
const mediaX = somaX / n;
const mediaY = somaY / n;

// --- 2. CÁLCULO DA RETA (y = ax + b) E PEARSON (r) ---
let numerador = 0; // Serve para o 'a' e para o Pearson
let somaQuadradosX = 0;
let somaQuadradosY = 0;

for (let i = 0; i < n; i++) {
    let difX = X[i] - mediaX;
    let difY = Y[i] - mediaY;
    
    numerador += (difX * difY);
    somaQuadradosX += (difX * difX);
    somaQuadradosY += (difY * difY);
}

// Equação da Reta
const a = numerador / somaQuadradosX;
const b = mediaY - (a * mediaX);

// Correlação de Pearson (r)
const rPearson = numerador / Math.sqrt(somaQuadradosX * somaQuadradosY);

// --- 3. CÁLCULO DO R² ---
let somaQuadradosTotal = 0;
let somaQuadradosResiduos = 0;

for (let i = 0; i < n; i++) {
    let yPrevisto = (a * X[i]) + b;
    let difTotal = Y[i] - mediaY;
    let difResiduo = Y[i] - yPrevisto;
    
    somaQuadradosTotal += (difTotal * difTotal);
    somaQuadradosResiduos += (difResiduo * difResiduo);
}

const rQuadrado = 1 - (somaQuadradosResiduos / somaQuadradosTotal);

// --- 4. EXIBINDO OS RESULTADOS ---
console.log("");
console.log("=== RELATÓRIO: O ÍNDICE DA PIZZA NO PENTÁGONO ===");
console.log("Equação da Reta: y = " + a.toFixed(2) + "x + " + b.toFixed(2));
console.log("");
console.log("-------------------------------------------------");
console.log("");
console.log("Correlação de Pearson (r): " + rPearson.toFixed(4));
console.log("Coeficiente de Determinação (R²): " + (rQuadrado * 100).toFixed(2) + "%");

// A prova real matemática para os alunos:
console.log("Curiosidade: r * r = " + (rPearson * rPearson).toFixed(4));
console.log("");
console.log("-------------------------------------------------");
console.log("");

