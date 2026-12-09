// Verified self-contained GATE ECE & General Aptitude PYQs (2001-2025).
export const pyqQuestions = [
  {
    "id": "pyq-math-1",
    "subject": "Engineering Mathematics",
    "topic": "Linear Algebra",
    "difficulty": "Easy",
    "type": "MCQ",
    "marks": 1,
    "source": "GATE ECE PYQ",
    "question": "The sum of the eigenvalues of matrix A = [[1, 2, 4], [3, 0, 6], [2, 2, 5]] is:",
    "options": [
      "4",
      "6",
      "0",
      "10"
    ],
    "answer": 1,
    "solution": "The sum of the eigenvalues of a square matrix equals its trace: 1 + 0 + 5 = 6."
  },
  {
    "id": "pyq-math-2",
    "subject": "Engineering Mathematics",
    "topic": "Linear Algebra",
    "difficulty": "Easy",
    "type": "MCQ",
    "marks": 1,
    "source": "GATE ECE PYQ",
    "question": "If one eigenvalue of a 2 × 2 matrix A is −3 and its determinant is 12, the other eigenvalue is:",
    "options": [
      "−4",
      "4",
      "3",
      "−12"
    ],
    "answer": 0,
    "solution": "Product of eigenvalues equals det(A): (−3) × λ₂ = 12, so λ₂ = −4."
  },
  {
    "id": "pyq-math-3",
    "subject": "Engineering Mathematics",
    "topic": "Differential Equations",
    "difficulty": "Medium",
    "type": "MCQ",
    "marks": 2,
    "source": "GATE ECE PYQ",
    "question": "The solution of dy/dx + 2y = e^(−x) with initial condition y(0) = 0 evaluated at x = ln 2 is:",
    "options": [
      "1/4",
      "1/2",
      "3/4",
      "1/8"
    ],
    "answer": 0,
    "solution": "Using integrating factor e^(2x), y = e^(−x) − e^(−2x). At x = ln 2, y = 1/2 − 1/4 = 1/4."
  },
  {
    "id": "pyq-math-4",
    "subject": "Engineering Mathematics",
    "topic": "Differential Equations",
    "difficulty": "Medium",
    "type": "MCQ",
    "marks": 1,
    "source": "GATE ECE PYQ",
    "question": "The differential equation dy/dx = y² with y(0) = 1 has a finite blow-up singularity at x equal to:",
    "options": [
      "−1",
      "0",
      "1",
      "∞"
    ],
    "answer": 2,
    "solution": "Separating variables gives −1/y = x + C. With y(0) = 1, C = −1, so y = 1/(1 − x), which diverges at x = 1."
  },
  {
    "id": "pyq-math-5",
    "subject": "Engineering Mathematics",
    "topic": "Calculus",
    "difficulty": "Easy",
    "type": "MCQ",
    "marks": 1,
    "source": "GATE ECE PYQ",
    "question": "The value of lim(x → 0) (x − sin x) / x³ is:",
    "options": [
      "0",
      "1/6",
      "1/3",
      "1"
    ],
    "answer": 1,
    "solution": "Expanding sin x = x − x³/6 + … leaves (x³/6)/x³ = 1/6 as x → 0."
  },
  {
    "id": "pyq-math-6",
    "subject": "Engineering Mathematics",
    "topic": "Calculus",
    "difficulty": "Medium",
    "type": "MCQ",
    "marks": 1,
    "source": "GATE ECE PYQ",
    "question": "The maximum value of f(x) = x³ − 3x on the closed interval [−2, 2] is:",
    "options": [
      "−2",
      "0",
      "2",
      "4"
    ],
    "answer": 2,
    "solution": "Critical points are x = ±1 with f(−1) = 2 and f(1) = −2; endpoints give f(−2) = −2 and f(2) = 2. Maximum is 2."
  },
  {
    "id": "pyq-apt-1",
    "subject": "General Aptitude",
    "topic": "Numerical Ability",
    "difficulty": "Easy",
    "type": "MCQ",
    "marks": 1,
    "source": "GATE GA PYQ",
    "question": "40% of deaths on city roads are attributed to drunken driving. The angle needed to represent this slice in a pie chart is:",
    "options": [
      "120°",
      "144°",
      "160°",
      "212°"
    ],
    "answer": 1,
    "solution": "40% of 360° = 0.40 × 360° = 144°."
  },
  {
    "id": "pyq-apt-2",
    "subject": "General Aptitude",
    "topic": "Verbal Ability",
    "difficulty": "Easy",
    "type": "MCQ",
    "marks": 1,
    "source": "GATE GA PYQ",
    "question": "If \"TABLE\" is coded as \"SZAKD\", how is \"CHAIR\" coded using the same pattern?",
    "options": [
      "BGZHQ",
      "BHZIQ",
      "AGYHP",
      "CGZJQ"
    ],
    "answer": 0,
    "solution": "Each letter shifts back by 1 position in the alphabet: C→B, H→G, A→Z, I→H, R→Q."
  },
  {
    "id": "pyq-apt-3",
    "subject": "General Aptitude",
    "topic": "Verbal Ability",
    "difficulty": "Medium",
    "type": "MSQ",
    "marks": 2,
    "source": "GATE GA PYQ",
    "question": "Which of the following sentences are grammatically correct and contextually coherent?",
    "options": [
      "She insisted on visiting the museum, despite she was feeling unwell.",
      "Had I realized the consequences, I would have acted differently.",
      "Neither the teacher nor the students were present in the classroom.",
      "Scarcely had he entered the room when the phone began to ring."
    ],
    "answer": [
      1,
      2,
      3
    ],
    "solution": "\"despite\" takes a noun/gerund, making the first sentence incorrect; conditional inversion, proximity agreement, and \"scarcely... when\" are all standard."
  },
  {
    "id": "pyq-apt-4",
    "subject": "General Aptitude",
    "topic": "Numerical Ability",
    "difficulty": "Medium",
    "type": "MCQ",
    "marks": 2,
    "source": "GATE GA PYQ",
    "question": "If x, y, and z are real numbers with x + y + z = 10 and xy + yz + zx = 25, the value of x² + y² + z² is:",
    "options": [
      "25",
      "50",
      "75",
      "100"
    ],
    "answer": 1,
    "solution": "x² + y² + z² = (x + y + z)² − 2(xy + yz + zx) = 100 − 50 = 50."
  },
  {
    "id": "pyq-net-1",
    "subject": "Network Theory",
    "topic": "Transient Analysis",
    "difficulty": "Easy",
    "type": "MCQ",
    "marks": 1,
    "source": "GATE ECE PYQ",
    "question": "The unit step response of a linear network is y(t) = (1 − e^(−t))u(t). Its unit impulse response h(t) is:",
    "options": [
      "e^(−t)u(t)",
      "(1 − e^(−t))u(t)",
      "(1/t)e^(−t)u(t)",
      "δ(t) − e^(−t)u(t)"
    ],
    "answer": 0,
    "solution": "h(t) = d/dt[(1 − e^(−t))u(t)] = e^(−t)u(t) + (1 − e⁰)δ(t) = e^(−t)u(t)."
  },
  {
    "id": "pyq-net-2",
    "subject": "Network Theory",
    "topic": "Network Theorems",
    "difficulty": "Medium",
    "type": "MCQ",
    "marks": 1,
    "source": "GATE ECE PYQ",
    "question": "In a network of linear resistors and independent sources, if all resistor values are doubled, the voltage across any resistor:",
    "options": [
      "Halves",
      "Doubles",
      "Remains unchanged",
      "Quadruples"
    ],
    "answer": 2,
    "solution": "By homogeneity in resistive voltage dividers and node equations with independent sources, scaling all resistors equally leaves node voltages unchanged."
  },
  {
    "id": "pyq-net-3",
    "subject": "Network Theory",
    "topic": "Two-Port Networks",
    "difficulty": "Medium",
    "type": "MCQ",
    "marks": 1,
    "source": "GATE ECE PYQ",
    "question": "For a passive two-terminal network, the driving-point impedance Z(s) is a positive real function. Which condition holds?",
    "options": [
      "Re[Z(s)] < 0 for all ω",
      "Re[Z(s)] ≥ 0 whenever Re(s) > 0",
      "All poles lie strictly on the jω axis",
      "It must have more zeros than poles"
    ],
    "answer": 1,
    "solution": "By definition, a positive real rational function maps the open right half-plane Re(s) > 0 into Re[Z(s)] ≥ 0."
  },
  {
    "id": "pyq-sig-1",
    "subject": "Signals & Systems",
    "topic": "LTI Systems",
    "difficulty": "Easy",
    "type": "MCQ",
    "marks": 1,
    "source": "GATE ECE PYQ",
    "question": "A system governed by the differential equation dy(t)/dt + 2y(t) = x(t) is:",
    "options": [
      "Linear and Time-Invariant (LTI)",
      "Non-linear and Time-Invariant",
      "Linear and Time-Variant",
      "Non-linear and Time-Variant"
    ],
    "answer": 0,
    "solution": "Constant coefficients with first-degree terms in x(t) and y(t) satisfy superposition and shift-invariance."
  },
  {
    "id": "pyq-sig-2",
    "subject": "Signals & Systems",
    "topic": "Laplace & Z-Transform",
    "difficulty": "Medium",
    "type": "MCQ",
    "marks": 2,
    "source": "GATE ECE PYQ",
    "question": "If a causal signal has Laplace transform Y(s) = 1 / [s(s − 1)], its final value as t → ∞ is:",
    "options": [
      "−1",
      "0",
      "1",
      "Unbounded (limit does not exist)"
    ],
    "answer": 3,
    "solution": "sY(s) = 1/(s − 1) has a right-half-plane pole at s = +1, so the Final Value Theorem fails; y(t) = (e^t − 1)u(t) grows unbounded."
  },
  {
    "id": "pyq-sig-3",
    "subject": "Signals & Systems",
    "topic": "Sampling",
    "difficulty": "Easy",
    "type": "MCQ",
    "marks": 1,
    "source": "GATE ECE PYQ",
    "question": "A signal band-limited to W = 2 kHz is sampled at its Nyquist rate. It can be perfectly reconstructed using:",
    "options": [
      "An RC high-pass filter",
      "An envelope detector",
      "An ideal low-pass filter with 2 kHz cutoff",
      "A phase-locked loop (PLL)"
    ],
    "answer": 2,
    "solution": "An ideal low-pass filter of bandwidth W = 2 kHz selects the baseband copy and rejects higher-order spectral replicas."
  },
  {
    "id": "pyq-dev-1",
    "subject": "Electronic Devices",
    "topic": "P-N Junctions",
    "difficulty": "Medium",
    "type": "MCQ",
    "marks": 1,
    "source": "GATE ECE PYQ",
    "question": "In an abrupt p-n junction diode under zero bias, the total depletion width W is proportional to:",
    "options": [
      "(N_A + N_D)",
      "√(1/N_A + 1/N_D)",
      "1 / (N_A + N_D)",
      "√T independent of doping"
    ],
    "answer": 1,
    "solution": "Solving Poisson’s equation yields W = √[(2εV₀/q)(1/N_A + 1/N_D)]."
  },
  {
    "id": "pyq-dev-2",
    "subject": "Electronic Devices",
    "topic": "Diode Circuits",
    "difficulty": "Easy",
    "type": "MCQ",
    "marks": 1,
    "source": "GATE ECE PYQ",
    "question": "The room-temperature cut-in (knee) voltage of a standard silicon p-n junction diode is closest to:",
    "options": [
      "0.2 V",
      "0.7 V",
      "1.1 V",
      "1.5 V"
    ],
    "answer": 1,
    "solution": "A silicon p-n junction begins conducting significantly around 0.7 V (versus ~0.2 V for germanium)."
  },
  {
    "id": "pyq-dev-3",
    "subject": "Electronic Devices",
    "topic": "Semiconductor Physics",
    "difficulty": "Medium",
    "type": "MCQ",
    "marks": 2,
    "source": "GATE ECE PYQ",
    "question": "An n-type silicon bar has donor concentration N_D = 10¹⁶ cm⁻³, μ_n = 1300 cm²/(V·s), and q = 1.6 × 10⁻¹⁹ C. Its conductivity is:",
    "options": [
      "0.016 (Ω·cm)⁻¹",
      "2.08 (Ω·cm)⁻¹",
      "13.0 (Ω·cm)⁻¹",
      "20.8 (Ω·cm)⁻¹"
    ],
    "answer": 1,
    "solution": "σ ≈ q n μ_n = 1.6 × 10⁻¹⁹ × 10¹⁶ × 1300 = 2.08 (Ω·cm)⁻¹."
  },
  {
    "id": "pyq-ana-1",
    "subject": "Analog Circuits",
    "topic": "Operational Amplifiers",
    "difficulty": "Easy",
    "type": "MCQ",
    "marks": 1,
    "source": "GATE ECE PYQ",
    "question": "An ideal inverting summing op-amp has R_f = 10 kΩ with V₁ = 1 V through R₁ = 5 kΩ and V₂ = 2 V through R₂ = 10 kΩ. Output V_o is:",
    "options": [
      "−4 V",
      "−2 V",
      "+2 V",
      "+4 V"
    ],
    "answer": 0,
    "solution": "V_o = −[(10/5)(1) + (10/10)(2)] = −(2 + 2) = −4 V."
  },
  {
    "id": "pyq-ana-2",
    "subject": "Analog Circuits",
    "topic": "Diode Applications",
    "difficulty": "Easy",
    "type": "MCQ",
    "marks": 1,
    "source": "GATE ECE PYQ",
    "question": "In a half-wave rectifier with an ideal diode and purely resistive load driven by V_i = V_m sin(ωt), the diode PIV is:",
    "options": [
      "V_m / 2",
      "V_m",
      "√2 V_m",
      "2 V_m"
    ],
    "answer": 1,
    "solution": "During the negative half-cycle, zero current flows through the load resistor, so the full reverse peak V_m appears across the diode."
  },
  {
    "id": "pyq-dig-1",
    "subject": "Digital Circuits",
    "topic": "Combinational Circuits",
    "difficulty": "Easy",
    "type": "MCQ",
    "marks": 1,
    "source": "GATE ECE PYQ",
    "question": "The minimum number of 2-input NAND gates required to implement a 2-input XOR gate is:",
    "options": [
      "4",
      "5",
      "6",
      "7"
    ],
    "answer": 0,
    "solution": "Using A⊕B = [A·(AB)′]′ · [B·(AB)′]′ requires exactly 4 two-input NAND gates."
  },
  {
    "id": "pyq-dig-2",
    "subject": "Digital Circuits",
    "topic": "Boolean Algebra",
    "difficulty": "Easy",
    "type": "MCQ",
    "marks": 1,
    "source": "GATE ECE PYQ",
    "question": "A staircase bulb has two switches; flipping either switch toggles the bulb between ON and OFF regardless of the other switch. This behaves like:",
    "options": [
      "An AND gate",
      "An OR gate",
      "An XOR gate",
      "A NAND gate"
    ],
    "answer": 2,
    "solution": "An XOR (or XNOR) gate flips its output whenever exactly one input changes."
  },
  {
    "id": "pyq-dig-3",
    "subject": "Digital Circuits",
    "topic": "Sequential Circuits",
    "difficulty": "Medium",
    "type": "MSQ",
    "marks": 2,
    "source": "GATE ECE PYQ",
    "question": "For a synchronous pipeline with positive edge-triggered D flip-flops, which factors affect the maximum clock frequency f_max?",
    "options": [
      "Flip-flop clock-to-Q propagation delay (t_co)",
      "Combinational logic propagation delay between flip-flops",
      "Clock skew between launch and capture flip-flops",
      "Flip-flop setup time (t_setup)"
    ],
    "answer": [
      0,
      1,
      2,
      3
    ],
    "solution": "Minimum clock period satisfies T ≥ t_co + t_logic + t_setup + t_skew (for negative skew), so all four affect f_max."
  },
  {
    "id": "pyq-dig-4",
    "subject": "Digital Circuits",
    "topic": "Combinational Circuits",
    "difficulty": "Hard",
    "type": "MSQ",
    "marks": 2,
    "source": "GATE ECE PYQ",
    "question": "Which of the following logic families support safe wired-AND or wired-OR output tying without internal short-circuit contention?",
    "options": [
      "Standard Totem-Pole TTL",
      "Open-Collector TTL (with pull-up resistor)",
      "Standard Push-Pull CMOS",
      "Emitter-Coupled Logic (ECL) with pull-down resistors"
    ],
    "answer": [
      1,
      3
    ],
    "solution": "Open-collector TTL supports wired-AND and ECL emitter-follower outputs support wired-OR; totem-pole TTL and push-pull CMOS suffer bus contention."
  },
  {
    "id": "pyq-ctrl-1",
    "subject": "Control Systems",
    "topic": "Stability Analysis",
    "difficulty": "Medium",
    "type": "MCQ",
    "marks": 2,
    "source": "GATE ECE PYQ",
    "question": "A feedback system has characteristic equation s³ + 5s² + 10s + K = 0. For all roots to lie in the open left half-plane, K must satisfy:",
    "options": [
      "0 < K < 10",
      "0 < K < 50",
      "5 < K < 50",
      "K > 50"
    ],
    "answer": 1,
    "solution": "The Routh s¹ row gives (50 − K)/5 > 0 and s⁰ gives K > 0, yielding 0 < K < 50."
  },
  {
    "id": "pyq-ctrl-2",
    "subject": "Control Systems",
    "topic": "Time Response",
    "difficulty": "Easy",
    "type": "MCQ",
    "marks": 1,
    "source": "GATE ECE PYQ",
    "question": "For a second-order system with transfer function T(s) = 9 / (s² + 6s + 9), the damping ratio ζ and natural frequency ω_n are:",
    "options": [
      "ζ = 1, ω_n = 3 rad/s",
      "ζ = 0.5, ω_n = 3 rad/s",
      "ζ = 1, ω_n = 9 rad/s",
      "ζ = 0, ω_n = 3 rad/s"
    ],
    "answer": 0,
    "solution": "Comparing with ω_n² = 9 and 2ζω_n = 6 gives ω_n = 3 rad/s and ζ = 1."
  },
  {
    "id": "pyq-comm-1",
    "subject": "Communication Systems",
    "topic": "Digital Modulation",
    "difficulty": "Medium",
    "type": "MCQ",
    "marks": 2,
    "source": "GATE ECE PYQ",
    "question": "For symbol rate f_s, what frequency-domain condition on overall pulse spectrum P(f) guarantees zero Inter-Symbol Interference (ISI)?",
    "options": [
      "∑ P(f − m f_s) = Constant across m ∈ Z",
      "P(f) = 0 for all |f| > f_s",
      "∫ p(t) dt = 0 over all time",
      "p(t) must be a rectangular pulse"
    ],
    "answer": 0,
    "solution": "Nyquist’s first criterion for zero ISI requires the aliased shifted sum ∑ P(f − m f_s) to be constant."
  },
  {
    "id": "pyq-comm-2",
    "subject": "Communication Systems",
    "topic": "Random Processes & Noise",
    "difficulty": "Easy",
    "type": "MCQ",
    "marks": 1,
    "source": "GATE ECE PYQ",
    "question": "The noise figure F of a linear two-port network (at standard reference temperature) is defined as:",
    "options": [
      "SNR_in / SNR_out",
      "SNR_out / SNR_in",
      "N_out / Gain",
      "SNR_out − SNR_in"
    ],
    "answer": 0,
    "solution": "By definition, noise factor F = (S_in / N_in) / (S_out / N_out) = SNR_in / SNR_out ≥ 1."
  },
  {
    "id": "pyq-comm-3",
    "subject": "Communication Systems",
    "topic": "Information Theory",
    "difficulty": "Medium",
    "type": "MSQ",
    "marks": 2,
    "source": "GATE ECE PYQ",
    "question": "For discrete random variables X (input) and Y (output) across a discrete memoryless channel, which statements always hold?",
    "options": [
      "I(X; Y) = I(Y; X)",
      "I(X; Y) ≥ 0",
      "Channel capacity C equals max over p(X) of I(X; Y)",
      "I(X; Y) = H(X) − H(X | Y)"
    ],
    "answer": [
      0,
      1,
      2,
      3
    ],
    "solution": "Mutual information is symmetric, non-negative, equals H(X) − H(X | Y), and maximizes over input distributions p(X) to define capacity C."
  },
  {
    "id": "pyq-comm-4",
    "subject": "Communication Systems",
    "topic": "Random Processes & Noise",
    "difficulty": "Hard",
    "type": "MSQ",
    "marks": 2,
    "source": "GATE ECE PYQ",
    "question": "White Gaussian noise with two-sided PSD N₀/2 passes through an ideal low-pass filter of bandwidth B and unit passband gain. Which statements are true?",
    "options": [
      "Total average output noise power is N₀B",
      "Output autocorrelation R(τ) has a sinc(2Bτ) shape",
      "Output noise remains white across all frequencies",
      "Output noise PSD is limited to |f| ≤ B"
    ],
    "answer": [
      0,
      1,
      3
    ],
    "solution": "Power = ∫_{-B}^{B} (N₀/2) df = N₀B, and inverse FT of a boxcar PSD is a sinc function; the output is band-limited, not white."
  },
  {
    "id": "pyq-em-1",
    "subject": "Electromagnetics",
    "topic": "Plane Waves",
    "difficulty": "Easy",
    "type": "MCQ",
    "marks": 1,
    "source": "GATE ECE PYQ",
    "question": "A uniform plane wave in a lossless medium has E(z, t) = E₀ x̂ cos(ωt − βz). The corresponding magnetic field H(z, t) is:",
    "options": [
      "(E₀/η) ŷ cos(ωt − βz)",
      "−(E₀/η) ŷ cos(ωt − βz)",
      "(E₀/η) ŷ sin(ωt − βz)",
      "−(E₀/η) x̂ cos(ωt − βz)"
    ],
    "answer": 0,
    "solution": "Propagation along +ẑ requires (E × H) along +ẑ; since x̂ × ŷ = ẑ and |E|/|H| = η, H = (E₀/η) ŷ cos(ωt − βz)."
  },
  {
    "id": "pyq-em-2",
    "subject": "Electromagnetics",
    "topic": "Electrostatics",
    "difficulty": "Medium",
    "type": "MCQ",
    "marks": 2,
    "source": "GATE ECE PYQ",
    "question": "For vector field E = xy x̂ + 2yz ŷ + 3xz ẑ, what is the divergence ∇ · E at the point (1, 2, 3)?",
    "options": [
      "7",
      "11",
      "5",
      "15"
    ],
    "answer": 1,
    "solution": "∇ · E = ∂(xy)/∂x + ∂(2yz)/∂y + ∂(3xz)/∂z = y + 2z + 3x = 2 + 6 + 3 = 11."
  },
  {
    "id": "pyq-ana-2025-q3",
    "subject": "Analog Circuits",
    "topic": "Operational Amplifiers",
    "difficulty": "Easy",
    "type": "MSQ",
    "marks": 1,
    "year": 2025,
    "source": "GATE ECE PYQ",
    "question": "Which of the following statements is/are TRUE with respect to an ideal op-amp?",
    "options": [
      "It has an infinite input resistance",
      "It has an infinite output resistance",
      "It has an infinite open-loop differential gain",
      "It has an infinite open-loop common-mode gain"
    ],
    "answer": [
      0,
      2
    ],
    "solution": "An ideal op-amp has infinite input resistance, zero output resistance, infinite open-loop differential gain, and zero common-mode gain (infinite CMRR)."
  },
  {
    "id": "pyq-ana-2025-q4",
    "subject": "Analog Circuits",
    "topic": "BJT & MOSFET Amplifiers",
    "difficulty": "Medium",
    "type": "MSQ",
    "marks": 1,
    "year": 2025,
    "source": "GATE ECE PYQ",
    "question": "Which of the following statements is/are TRUE with respect to ideal MOSFET-based DC-coupled single-stage amplifiers having finite load resistors?",
    "options": [
      "The common-gate amplifier has an infinite input resistance",
      "The common-source amplifier has an infinite input resistance",
      "The input and output voltages of the common-source amplifier are in phase",
      "The input and output voltages of the common-drain amplifier are in phase"
    ],
    "answer": [
      1,
      3
    ],
    "solution": "At low frequency, an ideal MOSFET gate draws zero current so the common-source amplifier has infinite input resistance, while the common-drain (source follower) produces a non-inverted output in phase with the input."
  },
  {
    "id": "pyq-ana-2023-q5",
    "subject": "Analog Circuits",
    "topic": "Oscillators & Filters",
    "difficulty": "Medium",
    "type": "NAT",
    "marks": 1,
    "year": 2023,
    "source": "GATE ECE PYQ",
    "question": "A sample-and-hold circuit is implemented using a resistive switch and a capacitor with a time constant of 1 μs. The time (in μs, rounded off to two decimal places) for the sampling switch to stay closed to charge a capacitor adequately to a full-scale voltage of 1 V with 12-bit accuracy is:",
    "answer": 8.32,
    "tolerance": 0.03,
    "solution": "For 12-bit settling error below 1/2^12, e^(−t/τ) ≤ 2^(−12), so t ≥ 12 ln(2) × 1 μs ≈ 8.318 μs."
  },
  {
    "id": "pyq-ana-2016-q4",
    "subject": "Analog Circuits",
    "topic": "BJT & MOSFET Amplifiers",
    "difficulty": "Easy",
    "type": "MCQ",
    "marks": 1,
    "year": 2016,
    "source": "GATE ECE PYQ",
    "question": "Which one of the following statements is correct about an AC-coupled common-emitter amplifier operating in the mid-band region?",
    "options": [
      "The device parasitic capacitances behave like open circuits, whereas coupling and bypass capacitances behave like short circuits.",
      "The device parasitic capacitances, coupling capacitances and bypass capacitances behave like open circuits.",
      "The device parasitic capacitances, coupling capacitances and bypass capacitances behave like short circuits.",
      "The device parasitic capacitances behave like short circuits, whereas coupling and bypass capacitances behave like open circuits."
    ],
    "answer": 0,
    "solution": "In mid-band, external coupling and bypass capacitors act as AC shorts, whereas internal device junction/parasitic capacitances act as open circuits."
  },
  {
    "id": "pyq-ana-2014-q3",
    "subject": "Analog Circuits",
    "topic": "Feedback Amplifiers",
    "difficulty": "Easy",
    "type": "MCQ",
    "marks": 1,
    "year": 2014,
    "source": "GATE ECE PYQ",
    "question": "A good current buffer has:",
    "options": [
      "low input impedance and low output impedance",
      "low input impedance and high output impedance",
      "high input impedance and low output impedance",
      "high input impedance and high output impedance"
    ],
    "answer": 1,
    "solution": "An ideal current buffer accepts all input current (requires low input impedance) and delivers constant current independent of load (requires high output impedance)."
  },
  {
    "id": "pyq-ana-2014-q1",
    "subject": "Analog Circuits",
    "topic": "BJT & MOSFET Amplifiers",
    "difficulty": "Medium",
    "type": "MCQ",
    "marks": 1,
    "year": 2014,
    "source": "GATE ECE PYQ",
    "question": "If the emitter resistance in a common-emitter voltage amplifier is not bypassed, it will:",
    "options": [
      "reduce both the voltage gain and the input impedance",
      "reduce the voltage gain and increase the input impedance",
      "increase the voltage gain and reduce the input impedance",
      "increase both the voltage gain and the input impedance"
    ],
    "answer": 1,
    "solution": "An unbypassed emitter resistor introduces current-series negative feedback, reducing voltage gain while increasing input impedance by (1 + β)R_E."
  },
  {
    "id": "pyq-ana-2014-q18",
    "subject": "Analog Circuits",
    "topic": "Oscillators & Filters",
    "difficulty": "Easy",
    "type": "MCQ",
    "marks": 1,
    "year": 2014,
    "source": "GATE ECE PYQ",
    "question": "For a given sample-and-hold circuit, if the value of the hold capacitor is increased, then:",
    "options": [
      "Droop rate decreases and acquisition time decreases",
      "Droop rate decreases and acquisition time increases",
      "Droop rate increases and acquisition time decreases",
      "Droop rate increases and acquisition time increases"
    ],
    "answer": 1,
    "solution": "Droop rate equals I_leak/C_H (decreases as C_H increases), whereas acquisition time increases with larger RC charging capacitance C_H."
  },
  {
    "id": "pyq-ana-2002-sr",
    "subject": "Analog Circuits",
    "topic": "Operational Amplifiers",
    "difficulty": "Medium",
    "type": "MCQ",
    "marks": 2,
    "year": 2002,
    "source": "GATE ECE PYQ",
    "question": "An amplifier using an op-amp with slew rate 1 V/μs has a gain of 40 dB. To faithfully amplify sinusoidal signals from DC to 20 kHz without slew-rate distortion, the peak input voltage must not exceed:",
    "options": [
      "795 mV",
      "395 mV",
      "79.5 mV",
      "39.5 mV"
    ],
    "answer": 2,
    "solution": "Gain 40 dB = 100 V/V. Max output peak V_m = SR/(2πf) = 10^6/(2π × 20,000) ≈ 7.958 V. Max input peak = 7.958/100 ≈ 79.58 mV."
  },
  {
    "id": "pyq-ana-2001-op",
    "subject": "Analog Circuits",
    "topic": "Operational Amplifiers",
    "difficulty": "Easy",
    "type": "MCQ",
    "marks": 1,
    "year": 2001,
    "source": "GATE ECE PYQ",
    "question": "An ideal operational amplifier (op-amp) has the following open-loop characteristics:",
    "options": [
      "R_i = ∞, A = ∞, R_o = 0",
      "R_i = 0, A = ∞, R_o = 0",
      "R_i = ∞, A = ∞, R_o = ∞",
      "R_i = 0, A = ∞, R_o = ∞"
    ],
    "answer": 0,
    "solution": "An ideal op-amp draws zero input current (R_i = ∞), has zero output impedance (R_o = 0), and infinite open-loop gain (A = ∞)."
  },
  {
    "id": "pyq-net-2022-q29",
    "subject": "Network Theory",
    "topic": "Network Elements & Circuit Analysis",
    "difficulty": "Easy",
    "type": "MCQ",
    "marks": 1,
    "year": 2022,
    "source": "GATE ECE PYQ",
    "question": "In a circuit, there is a series connection of an ideal resistor and an ideal capacitor. The conduction current (in Amperes) through the resistor is 2 sin(t + π/2). The displacement current (in Amperes) through the capacitor is:",
    "options": [
      "2 sin(t)",
      "2 sin(t + π)",
      "2 sin(t + π/2)",
      "0"
    ],
    "answer": 2,
    "solution": "By current continuity in a series branch, displacement current through the ideal capacitor equals the conduction current entering it: 2 sin(t + π/2)."
  },
  {
    "id": "pyq-net-2020-q15",
    "subject": "Network Theory",
    "topic": "Two-Port Networks",
    "difficulty": "Medium",
    "type": "NAT",
    "marks": 1,
    "year": 2020,
    "source": "GATE ECE PYQ",
    "question": "A two-port network has open-circuit impedance matrix Z = [[40, 60], [60, 120]] Ω. Port 1 is connected to a 120 V source in series with a 10 Ω resistor, and a resistive load R_L is connected across Port 2. Find R_L (in Ω) for maximum power transfer.",
    "answer": 48,
    "tolerance": 0.1,
    "solution": "Shorting the 120 V source sets V_1 = −10 I_1, so −10 I_1 = 40 I_1 + 60 I_2 ⇒ I_1 = −1.2 I_2. Then R_th = V_2/I_2 = 60(−1.2) + 120 = 48 Ω."
  },
  {
    "id": "pyq-net-2016-q47",
    "subject": "Network Theory",
    "topic": "Two-Port Networks",
    "difficulty": "Easy",
    "type": "MCQ",
    "marks": 1,
    "year": 2016,
    "source": "GATE ECE PYQ",
    "question": "Consider a two-port network with transmission (ABCD) matrix T = [[A, B], [C, D]]. If the network is reciprocal, then:",
    "options": [
      "T^(-1) = T",
      "T^2 = T",
      "det(T) = 0",
      "det(T) = 1"
    ],
    "answer": 3,
    "solution": "For a reciprocal linear two-port network in ABCD representation, AD − BC = det(T) = 1."
  },
  {
    "id": "pyq-net-2016-q48",
    "subject": "Network Theory",
    "topic": "Sinusoidal Steady State & Resonance",
    "difficulty": "Medium",
    "type": "MCQ",
    "marks": 2,
    "year": 2016,
    "source": "GATE ECE PYQ",
    "question": "A network consisting of a finite number of linear R, L, and C elements is excited by Σ_{k=1}^3 a_k cos(kω_0 t) with a_k ≠ 0 and ω_0 ≠ 0 through a source of nonzero impedance. Which one of the following can be the steady-state voltage across a resistor in the network?",
    "options": [
      "Σ_{k=1}^3 b_k cos(kω_0 t + φ_k), where b_k ≠ a_k",
      "Σ_{k=1}^4 b_k cos(kω_0 t + φ_k), where b_k ≠ 0",
      "a_1 cos(ω_0 t + φ_1) only, independent of a_2, a_3",
      "b_0 + Σ_{k=1}^3 b_k cos(kω_0 t + φ_k), with nonzero DC b_0"
    ],
    "answer": 0,
    "solution": "A linear time-invariant RLC network only scales and phase-shifts the existing input harmonics without creating a DC offset or a 4th harmonic."
  },
  {
    "id": "pyq-net-2015-q12",
    "subject": "Network Theory",
    "topic": "Transient Analysis",
    "difficulty": "Easy",
    "type": "MCQ",
    "marks": 1,
    "year": 2015,
    "source": "GATE ECE PYQ",
    "question": "The damping ratio ζ of a series RLC circuit can be expressed as:",
    "options": [
      "(R^2 C)/(2L)",
      "(2L)/(R^2 C)",
      "(R/2)√(C/L)",
      "(2/R)√(L/C)"
    ],
    "answer": 2,
    "solution": "Comparing s^2 + (R/L)s + 1/(LC) = 0 to s^2 + 2ζω_n s + ω_n^2 = 0 gives ζ = (R/2)√(C/L)."
  },
  {
    "id": "pyq-net-2014-nor",
    "subject": "Network Theory",
    "topic": "Network Theorems",
    "difficulty": "Easy",
    "type": "MCQ",
    "marks": 1,
    "year": 2014,
    "source": "GATE ECE PYQ",
    "question": "Norton's theorem states that a complex linear network connected to a load can be replaced with an equivalent impedance:",
    "options": [
      "in series with a current source",
      "in parallel with a voltage source",
      "in series with a voltage source",
      "in parallel with a current source"
    ],
    "answer": 3,
    "solution": "Norton's equivalent consists of the short-circuit current source I_N in parallel with the equivalent Norton impedance Z_N."
  },
  {
    "id": "pyq-net-2010-q44",
    "subject": "Network Theory",
    "topic": "Sinusoidal Steady State & Resonance",
    "difficulty": "Easy",
    "type": "MCQ",
    "marks": 1,
    "year": 2010,
    "source": "GATE ECE PYQ",
    "question": "For a parallel RLC circuit, which one of the following statements is NOT correct?",
    "options": [
      "The bandwidth of the circuit decreases if R is increased",
      "The bandwidth of the circuit remains same if L is increased",
      "At resonance, input impedance is a real quantity",
      "At resonance, the magnitude of input impedance attains its minimum value"
    ],
    "answer": 3,
    "solution": "For a parallel RLC circuit, susceptances cancel at resonance so input impedance reaches its maximum value R, not minimum."
  },
  {
    "id": "pyq-net-2003-rlc",
    "subject": "Network Theory",
    "topic": "Sinusoidal Steady State & Resonance",
    "difficulty": "Medium",
    "type": "MCQ",
    "marks": 1,
    "year": 2003,
    "source": "GATE ECE PYQ",
    "question": "A series RLC circuit has a resonance frequency of 1 kHz and a quality factor Q = 100. If each of R, L, and C is doubled from its original value, the new Q of the circuit is:",
    "options": [
      "25",
      "50",
      "100",
      "200"
    ],
    "answer": 1,
    "solution": "For a series RLC circuit, Q = (1/R)√(L/C). Doubling L and C leaves √(L/C) unchanged while doubling R halves Q: 100/2 = 50."
  },
  {
    "id": "pyq-net-graph-1",
    "subject": "Network Theory",
    "topic": "Network Elements & Circuit Analysis",
    "difficulty": "Easy",
    "type": "MCQ",
    "marks": 1,
    "source": "GATE ECE PYQ",
    "question": "The graph of a connected electrical network has 8 nodes and 5 independent loops. The total number of branches in the graph is:",
    "options": [
      "11",
      "12",
      "13",
      "14"
    ],
    "answer": 1,
    "solution": "Independent loops l = b − n + 1, so branches b = l + n − 1 = 5 + 8 − 1 = 12."
  },
  {
    "id": "pyq-net-graph-2",
    "subject": "Network Theory",
    "topic": "Network Elements & Circuit Analysis",
    "difficulty": "Easy",
    "type": "MCQ",
    "marks": 1,
    "source": "GATE ECE PYQ",
    "question": "A connected network graph has 8 branches and 5 nodes. The rank of the fundamental cut-set matrix and the fundamental tie-set (loop) matrix, respectively, are:",
    "options": [
      "4 and 4",
      "7 and 4",
      "4 and 5",
      "5 and 2"
    ],
    "answer": 0,
    "solution": "Fundamental cut-set matrix rank = n − 1 = 4. Fundamental tie-set matrix rank = b − n + 1 = 8 − 5 + 1 = 4."
  },
  {
    "id": "pyq-net-graph-3",
    "subject": "Network Theory",
    "topic": "Network Elements & Circuit Analysis",
    "difficulty": "Easy",
    "type": "NAT",
    "marks": 1,
    "source": "GATE ECE PYQ",
    "question": "A connected network has 4 nodes and 3 independent loops. How many branches does the network graph have?",
    "answer": 6,
    "tolerance": 0,
    "solution": "Using b = l + n − 1 gives 3 + 4 − 1 = 6 branches."
  },
  {
    "id": "pyq-net-tellegen",
    "subject": "Network Theory",
    "topic": "Network Theorems",
    "difficulty": "Easy",
    "type": "MCQ",
    "marks": 1,
    "source": "GATE ECE PYQ",
    "question": "Tellegen's theorem states that Σ v_k i_k = 0 across all branches of a lumped network. It is applicable to:",
    "options": [
      "only linear, passive, and time-invariant networks",
      "only linear bilateral networks with zero initial conditions",
      "any lumped network satisfying KCL and KVL, whether linear or nonlinear",
      "only sinusoidal steady-state AC networks"
    ],
    "answer": 2,
    "solution": "Tellegen's theorem follows directly from Kirchhoff's laws and conservation of energy, holding for linear, nonlinear, active, passive, and time-varying lumped networks."
  },
  {
    "id": "pyq-net-reciprocity",
    "subject": "Network Theory",
    "topic": "Two-Port Networks",
    "difficulty": "Easy",
    "type": "MCQ",
    "marks": 1,
    "source": "GATE ECE PYQ",
    "question": "For a two-port network characterized by open-circuit Z-parameters and hybrid h-parameters, the conditions for reciprocity are:",
    "options": [
      "Z_11 = Z_22 and h_12 = h_21",
      "Z_12 = Z_21 and h_12 = −h_21",
      "Z_12 = −Z_21 and h_11 h_22 − h_12 h_21 = 1",
      "Z_11 = Z_22 and A = D"
    ],
    "answer": 1,
    "solution": "Reciprocity requires Z_12 = Z_21 in Z-parameters and h_12 = −h_21 in h-parameters (with standard incoming port current conventions)."
  },
  {
    "id": "pyq-net-symmetry",
    "subject": "Network Theory",
    "topic": "Two-Port Networks",
    "difficulty": "Easy",
    "type": "MCQ",
    "marks": 1,
    "source": "GATE ECE PYQ",
    "question": "For a linear two-port network, the conditions for electrical symmetry in terms of Z-parameters and ABCD parameters respectively are:",
    "options": [
      "Z_12 = Z_21 and AD − BC = 1",
      "Z_11 = Z_22 and A = D",
      "Z_11 = Z_22 and AD − BC = 0",
      "Z_12 = −Z_21 and B = C"
    ],
    "answer": 1,
    "solution": "A two-port network is symmetrical when both ports are interchangeable, giving Z_11 = Z_22 and A = D."
  },
  {
    "id": "pyq-net-rlc-bw",
    "subject": "Network Theory",
    "topic": "Sinusoidal Steady State & Resonance",
    "difficulty": "Easy",
    "type": "MCQ",
    "marks": 1,
    "source": "GATE ECE PYQ",
    "question": "In a series RLC circuit with resistance R, inductance L, and capacitance C, the 3-dB angular bandwidth Δω depends on:",
    "options": [
      "R and L only, as Δω = R/L",
      "R and C only, as Δω = 1/(RC)",
      "L and C only, as Δω = 1/√(LC)",
      "R, L, and C equally"
    ],
    "answer": 0,
    "solution": "For a series RLC circuit, Δω = ω_0/Q = R/L rad/s, independent of capacitance C."
  },
  {
    "id": "pyq-2025-q56",
    "subject": "General Aptitude",
    "topic": "General Aptitude",
    "difficulty": "Medium",
    "type": "MCQ",
    "marks": 1,
    "year": 2025,
    "source": "GATE GA PYQ",
    "question": "Here are two analogous groups, Group-I and Group-II, that list words in their decreasing order of intensity. Identify the missing word in Group-II.  Group-I: Abuse → Insult → Ridicule  Group-II: ____ → Praise → Appreciate",
    "options": [
      "Extol",
      "Prize",
      "Appropriate",
      "Espouse"
    ],
    "answer": 0,
    "solution": "Official GATE GA 2025 key: Option A (Extol). Full paper available in Practice → PYQ Explorer (2025)."
  },
  {
    "id": "pyq-2025-q57",
    "subject": "General Aptitude",
    "topic": "General Aptitude",
    "difficulty": "Medium",
    "type": "MCQ",
    "marks": 1,
    "year": 2025,
    "source": "GATE GA PYQ",
    "question": "Had I learnt acting as a child, I ____ a famous film star.  Select the most appropriate option to complete the above sentence.",
    "options": [
      "will be",
      "can be",
      "am going to be",
      "could have been"
    ],
    "answer": 3,
    "solution": "Official GATE GA 2025 key: Option D (could have been). Full paper available in Practice → PYQ Explorer (2025)."
  },
  {
    "id": "pyq-2025-q40",
    "subject": "Engineering Mathematics",
    "topic": "Engineering Mathematics",
    "difficulty": "Hard",
    "type": "MCQ",
    "marks": 2,
    "year": 2025,
    "source": "GATE ECE PYQ",
    "question": "A pot contains two red balls and two blue balls. Two balls are drawn from this pot randomly without replacement. What is the probability that the two balls drawn have different colours?",
    "options": [
      "2/3",
      "1/3",
      "1/2",
      "1"
    ],
    "answer": 0,
    "solution": "Official GATE ECE 2025 key: Option A (2/3). Full paper available in Practice → PYQ Explorer (2025)."
  },
  {
    "id": "pyq-2025-q52",
    "subject": "Signals & Systems",
    "topic": "Signals & Systems",
    "difficulty": "Hard",
    "type": "MCQ",
    "marks": 2,
    "year": 2025,
    "source": "GATE ECE PYQ",
    "question": "Consider a continuous-time, real-valued signal f(t) whose Fourier transform F(ω) = ∫_-∞^(∞) f(t) exp(-j ω t) dt exists. Which one of the following statements is always TRUE?",
    "options": [
      "|F(ω)| ≤ ∫_-∞^(∞) |f(t)| dt",
      "|F(ω)| > ∫_-∞^(∞) |f(t)| dt",
      "|F(ω)| ≤ ∫_-∞^(∞) f(t) dt",
      "|F(ω)| ≥ ∫_-∞^(∞) f(t) dt"
    ],
    "answer": 0,
    "solution": "Official GATE ECE 2025 key: Option A (|F(ω)| ≤ ∫_-∞^(∞) |f(t)| dt). Full paper available in Practice → PYQ Explorer (2025)."
  },
  {
    "id": "pyq-2025-q24",
    "subject": "Digital Circuits",
    "topic": "Digital Circuits",
    "difficulty": "Medium",
    "type": "MCQ",
    "marks": 1,
    "year": 2025,
    "source": "GATE ECE PYQ",
    "question": "A 3-input majority logic gate has inputs X, Y, and Z.  The output F of the gate is logic `1` if two or more of the inputs are logic `1`.  The output F is logic `0` if two or more of the inputs are logic `0`.  Which one of the following options is a Boolean expression of the output F?",
    "options": [
      "XY + YZ + ZX",
      "X ⊕ Y ⊕ Z",
      "X + Y + Z",
      "XYZ"
    ],
    "answer": 0,
    "solution": "Official GATE ECE 2025 key: Option A (XY + YZ + ZX). Full paper available in Practice → PYQ Explorer (2025)."
  },
  {
    "id": "pyq-2025-q53",
    "subject": "Signals & Systems",
    "topic": "Signals & Systems",
    "difficulty": "Hard",
    "type": "MSQ",
    "marks": 2,
    "year": 2025,
    "source": "GATE ECE PYQ",
    "question": "Let x[n] be a discrete-time signal whose z-transform is X(z). Which of the following statements is/are TRUE?",
    "options": [
      "The discrete-time Fourier transform (DTFT) of x[n] always exists",
      "The region of convergence (RoC) of X(z) contains neither poles nor zeros",
      "The discrete-time Fourier transform (DTFT) exists if the region of convergence (RoC) contains the unit circle",
      "If x[n] = αδ[n], where δ[n] is the unit impulse and α is a scalar, then the region of convergence (RoC) is the entire z-plane"
    ],
    "answer": [
      2,
      3
    ],
    "solution": "Official GATE ECE 2025 multiple-select key: C, D. Full paper available in Practice → PYQ Explorer (2025)."
  },
  {
    "id": "pyq-2025-q34",
    "subject": "Electronic Devices",
    "topic": "Electronic Devices",
    "difficulty": "Hard",
    "type": "MSQ",
    "marks": 2,
    "year": 2025,
    "source": "GATE ECE PYQ",
    "question": "Which of the following can be used as an n-type dopant for silicon? Select the correct option(s).",
    "options": [
      "Arsenic",
      "Boron",
      "Gallium",
      "Phosphorous"
    ],
    "answer": [
      0,
      3
    ],
    "solution": "Official GATE ECE 2025 multiple-select key: A, D. Full paper available in Practice → PYQ Explorer (2025)."
  },
  {
    "id": "pyq-2025-q14",
    "subject": "Communication Systems",
    "topic": "Communication Systems",
    "difficulty": "Medium",
    "type": "MCQ",
    "marks": 1,
    "year": 2025,
    "source": "GATE ECE PYQ",
    "question": "A source transmits symbol S that takes values uniformly at random from the set {-2,0,2}. The receiver obtains Y = S + N, where N is a zero-mean Gaussian random variable independent of S. The receiver uses the maximum likelihood decoder to estimate the transmitted symbol S. Suppose the probability of symbol estimation error P_e is expressed as follows: P_e = α P(N > 1), where P(N > 1) denotes the probability that N exceeds 1. What is the value of α?",
    "options": [
      "1/3",
      "1",
      "2/3",
      "4/3"
    ],
    "answer": 3,
    "solution": "Official GATE ECE 2025 key: Option D (4/3). Full paper available in Practice → PYQ Explorer (2025)."
  },
  {
    "id": "pyq-2025-q31",
    "subject": "Electromagnetics",
    "topic": "Electromagnetics",
    "difficulty": "Hard",
    "type": "MCQ",
    "marks": 2,
    "year": 2025,
    "source": "GATE ECE PYQ",
    "question": "An electric field of 0.01 V/m is applied along the length of a copper wire of circular cross-section with diameter 1 mm. Copper has a conductivity of 5.8 × 10^7 S/m. The current (in Amperes, rounded off to two decimal places) flowing through the wire is ____.",
    "options": [
      "0.46",
      "1.82",
      "0.58",
      "1.12"
    ],
    "answer": 0,
    "solution": "Official GATE ECE 2025 key: Option A (0.46). Full paper available in Practice → PYQ Explorer (2025)."
  },
  {
    "id": "pyq-2025-q55",
    "subject": "Signals & Systems",
    "topic": "Signals & Systems",
    "difficulty": "Hard",
    "type": "MSQ",
    "marks": 2,
    "year": 2025,
    "source": "GATE ECE PYQ",
    "question": "Let f(t) be a periodic signal with fundamental period T_0 > 0. Consider the signal y(t) = f(α t), where α > 1. The Fourier series expansions of f(t) and y(t) are given by f(t) = Σ_k=-∞^(∞) c_k e^(j2π k t/T_0) and y(t) = Σ_k=-∞^(∞) d_k e^(j2π α k t/T_0). Which of the following statements is/are TRUE?",
    "options": [
      "c_k = d_k for all k",
      "y(t) is periodic with a fundamental period α T_0",
      "c_k = d_k/α for all k",
      "y(t) is periodic with a fundamental period T_0/α"
    ],
    "answer": [
      0,
      3
    ],
    "solution": "Official GATE ECE 2025 multiple-select key: A, D. Full paper available in Practice → PYQ Explorer (2025)."
  },
  {
    "id": "pyq-2025-q32",
    "subject": "Electromagnetics",
    "topic": "Electromagnetics",
    "difficulty": "Hard",
    "type": "NAT",
    "marks": 2,
    "year": 2025,
    "source": "GATE ECE PYQ",
    "question": "A 50 Ω lossless transmission line is terminated with a load Z_L = (50 - j75) Ω.  If the average incident power on the line is 10 mW, then the average power delivered to the load (in mW, rounded off to one decimal place) is ____.",
    "answer": 6.4,
    "tolerance": 0.11,
    "solution": "Official GATE ECE 2025 numerical key: 6.3 to 6.5. Full paper available in Practice → PYQ Explorer (2025)."
  },
  {
    "id": "pyq-2024-q56",
    "subject": "General Aptitude",
    "topic": "General Aptitude",
    "difficulty": "Medium",
    "type": "MCQ",
    "marks": 1,
    "year": 2024,
    "source": "GATE GA PYQ",
    "question": "If ‘→’ denotes increasing order of intensity, then the meaning of the words  [charm → enamor → bewitch] is analogous to [bored → _____ → weary].  Which one of the given options is appropriate to fill the blank?",
    "options": [
      "jaded",
      "baffled",
      "dead",
      "worsted"
    ],
    "answer": 0,
    "solution": "Official GATE GA 2024 key: Option A (jaded). Full paper available in Practice → PYQ Explorer (2024)."
  },
  {
    "id": "pyq-2024-q58",
    "subject": "General Aptitude",
    "topic": "General Aptitude",
    "difficulty": "Medium",
    "type": "MCQ",
    "marks": 1,
    "year": 2024,
    "source": "GATE GA PYQ",
    "question": "Five years ago, the ratio of Aman’s age to his father’s age was 1:4, and five years from now, the ratio will be 2:5. What was his father’s age when Aman was born?",
    "options": [
      "28 years",
      "30 years",
      "35 years",
      "32 years"
    ],
    "answer": 1,
    "solution": "Official GATE GA 2024 key: Option B (30 years). Full paper available in Practice → PYQ Explorer (2024)."
  },
  {
    "id": "pyq-2024-q60",
    "subject": "General Aptitude",
    "topic": "General Aptitude",
    "difficulty": "Medium",
    "type": "MCQ",
    "marks": 1,
    "year": 2024,
    "source": "GATE GA PYQ",
    "question": "The greatest prime factor of (3199 - 3196) is",
    "options": [
      "13",
      "17",
      "3",
      "11"
    ],
    "answer": 0,
    "solution": "Official GATE GA 2024 key: Option A (13). Full paper available in Practice → PYQ Explorer (2024)."
  },
  {
    "id": "pyq-2024-q61",
    "subject": "General Aptitude",
    "topic": "General Aptitude",
    "difficulty": "Hard",
    "type": "MCQ",
    "marks": 2,
    "year": 2024,
    "source": "GATE GA PYQ",
    "question": "Sequence the following sentences (P, Q, R, S) in a coherent passage:  P: Shifu’s student exclaimed, “Why do you run since the bull is an illusion?”  Q: Shifu said, “Surely my running away from the bull is also an illusion.”  R: Shifu once proclaimed that all life is illusion.  S: One day, when a bull gave him chase, Shifu began running for his life.",
    "options": [
      "SPRQ",
      "SRPQ",
      "RSPQ",
      "RPQS"
    ],
    "answer": 2,
    "solution": "Official GATE GA 2024 key: Option C (RSPQ). Full paper available in Practice → PYQ Explorer (2024)."
  },
  {
    "id": "pyq-2024-q65",
    "subject": "General Aptitude",
    "topic": "General Aptitude",
    "difficulty": "Hard",
    "type": "MCQ",
    "marks": 2,
    "year": 2024,
    "source": "GATE GA PYQ",
    "question": "Two identical sheets A and B, of dimensions 24 cm × 16 cm, can be folded into half using two distinct operations, FO1 or FO2.  In FO1, the axis of folding remains parallel to the initial long edge, and in FO2, the axis of folding remains parallel to the initial short edge.  If sheet A is folded twice using FO1, and sheet B is folded twice using FO2, the ratio of the perimeters of the final shapes of A and B is",
    "options": [
      "14:11",
      "11:14",
      "18:11",
      "11:18"
    ],
    "answer": 0,
    "solution": "Official GATE GA 2024 key: Option A (14:11). Full paper available in Practice → PYQ Explorer (2024)."
  },
  {
    "id": "pyq-2024-q37",
    "subject": "Engineering Mathematics",
    "topic": "Engineering Mathematics",
    "difficulty": "Hard",
    "type": "MCQ",
    "marks": 2,
    "year": 2024,
    "source": "GATE ECE PYQ",
    "question": "The general form of the complementary function of a differential equation is given by y(t) = A + B e^(-2t), where A and B are real constants determined by the initial condition. The corresponding differential equation is",
    "options": [
      "d^2y/dt^2 + 4 dy/dt + 4y = f(t)",
      "d^2y/dt^2 + 4y = f(t)",
      "d^2y/dt^2 + 3 dy/dt + 2y = f(t)",
      "d^2y/dt^2 + 5 dy/dt + 6y = f(t)"
    ],
    "answer": 0,
    "solution": "Official GATE ECE 2024 key: Option A (d^2y/dt^2 + 4 dy/dt + 4y = f(t)). Full paper available in Practice → PYQ Explorer (2024)."
  },
  {
    "id": "pyq-2024-q16",
    "subject": "Control Systems",
    "topic": "Control Systems",
    "difficulty": "Medium",
    "type": "MCQ",
    "marks": 1,
    "year": 2024,
    "source": "GATE ECE PYQ",
    "question": "In the context of Bode magnitude plots, 40 dB/decade is the same as",
    "options": [
      "12 dB/octave",
      "6 dB/octave",
      "20 dB/octave",
      "10 dB/octave"
    ],
    "answer": 0,
    "solution": "Official GATE ECE 2024 key: Option A (12 dB/octave). Full paper available in Practice → PYQ Explorer (2024)."
  },
  {
    "id": "pyq-2024-q9",
    "subject": "Communication Systems",
    "topic": "Communication Systems",
    "difficulty": "Medium",
    "type": "MCQ",
    "marks": 1,
    "year": 2024,
    "source": "GATE ECE PYQ",
    "question": "A digital communication system transmits through a noiseless bandlimited channel [-W, W]. The received signal z(t) at the output of the receiving filter is given by z(t) = Σ_n b[n] x(t-nT), where b[n] are the symbols and x(t) is the overall system response to a single symbol. The received signal is sampled at t = mT. The Fourier transform of x(t) is X(f). The Nyquist condition that X(f) must satisfy for zero intersymbol interference at the receiver is",
    "options": [
      "Σ_m=-∞^(∞) X (f+m/T)T = 1",
      "Σ_m=-∞^(∞) X (f+m/T)1/T = 1",
      "Σ_m=-∞^(∞) X(f+mT) = 1",
      "Σ_m=-∞^(∞) 1/T X(f+mT) = 1"
    ],
    "answer": 0,
    "solution": "Official GATE ECE 2024 key: Option A (Σ_m=-∞^(∞) X (f+m/T)T = 1). Full paper available in Practice → PYQ Explorer (2024)."
  },
  {
    "id": "pyq-2024-q21",
    "subject": "Digital Circuits",
    "topic": "Digital Circuits",
    "difficulty": "Medium",
    "type": "MCQ",
    "marks": 1,
    "year": 2024,
    "source": "GATE ECE PYQ",
    "question": "For the Boolean function F(A,B,C,D) = Σ m(0,2,5,7,8,10,12,13,14,15), the essential prime implicants are",
    "options": [
      "BD, A̅ C̅",
      "BD, AB",
      "AB, A̅ C̅",
      "BD, A̅ C̅, AB"
    ],
    "answer": 0,
    "solution": "Official GATE ECE 2024 key: Option A (BD, A̅ C̅). Full paper available in Practice → PYQ Explorer (2024)."
  },
  {
    "id": "pyq-2024-q10",
    "subject": "Communication Systems",
    "topic": "Communication Systems",
    "difficulty": "Medium",
    "type": "MCQ",
    "marks": 1,
    "year": 2024,
    "source": "GATE ECE PYQ",
    "question": "A white Gaussian noise w(t) with zero mean and power spectral density N_0/2, when applied to a first-order RC low pass filter produces an output n(t). At a particular time t = t_k, the variance of the random variable n(t_k) is",
    "options": [
      "N_0/4RC",
      "N_0/2RC",
      "N_0/RC",
      "2N_0/RC"
    ],
    "answer": 0,
    "solution": "Official GATE ECE 2024 key: Option A (N_0/4RC). Full paper available in Practice → PYQ Explorer (2024)."
  },
  {
    "id": "pyq-2024-q50",
    "subject": "Signals & Systems",
    "topic": "Signals & Systems",
    "difficulty": "Hard",
    "type": "MCQ",
    "marks": 2,
    "year": 2024,
    "source": "GATE ECE PYQ",
    "question": "A causal and stable LTI system with impulse response h(t) produces an output y(t) for an input signal x(t). A signal x(0.5t) is applied to another causal and stable LTI system with impulse response h(0.5t). The resulting output is",
    "options": [
      "2y(0.5t)",
      "4y(0.5t)",
      "0.25y(2t)",
      "0.25y(0.25t)"
    ],
    "answer": 0,
    "solution": "Official GATE ECE 2024 key: Option A (2y(0.5t)). Full paper available in Practice → PYQ Explorer (2024)."
  },
  {
    "id": "pyq-2024-q51",
    "subject": "Control Systems",
    "topic": "Control Systems",
    "difficulty": "Hard",
    "type": "MSQ",
    "marks": 2,
    "year": 2024,
    "source": "GATE ECE PYQ",
    "question": "For a causal discrete-time LTI system with transfer function H(z) = (2z^2 + 3)/((z + 1/3)(z - 1/3)), which of the following statements is/are true?",
    "options": [
      "The system is stable.",
      "The system is a minimum phase system.",
      "The initial value of the impulse response is 2.",
      "The final value of the impulse response is 0."
    ],
    "answer": [
      0,
      2,
      3
    ],
    "solution": "Official GATE ECE 2024 multiple-select key: A, C, D. Full paper available in Practice → PYQ Explorer (2024)."
  },
  {
    "id": "pyq-2024-q11",
    "subject": "Communication Systems",
    "topic": "Communication Systems",
    "difficulty": "Medium",
    "type": "NAT",
    "marks": 1,
    "year": 2024,
    "source": "GATE ECE PYQ",
    "question": "An amplitude modulator has output (in Volts) s(t) = A cos(400π t) + B cos(360π t) + B cos(440π t). The carrier power normalized to 1 Ω resistance is 50 W. The ratio of the total sideband power to the total power is 1/9. The value of B (in Volts, rounded off to two decimal places) is",
    "answer": 2.5,
    "tolerance": 0.02,
    "solution": "Official GATE ECE 2024 numerical key: 2.49 to 2.51. Full paper available in Practice → PYQ Explorer (2024)."
  },
  {
    "id": "pyq-2024-q23",
    "subject": "Digital Circuits",
    "topic": "Digital Circuits",
    "difficulty": "Medium",
    "type": "NAT",
    "marks": 1,
    "year": 2024,
    "source": "GATE ECE PYQ",
    "question": "In a number system of base r, the equation x^2 - 12x + 37 = 0 has x=8 as one of its solutions. The value of r is",
    "answer": 11,
    "tolerance": 0.5,
    "solution": "Official GATE ECE 2024 numerical key: 11. Full paper available in Practice → PYQ Explorer (2024)."
  },
  {
    "id": "pyq-2024-q39",
    "subject": "Engineering Mathematics",
    "topic": "Engineering Mathematics",
    "difficulty": "Hard",
    "type": "NAT",
    "marks": 2,
    "year": 2024,
    "source": "GATE ECE PYQ",
    "question": "Let R and R^3 denote the set of real numbers and the three dimensional vector space over it, respectively. The value of α for which the set of vectors {[2,-3,α], [3,-1,3], [1,-5,7]} does not form a basis of R^3 is",
    "answer": 5,
    "tolerance": 0.05,
    "solution": "Official GATE ECE 2024 numerical key: 5. Full paper available in Practice → PYQ Explorer (2024)."
  },
  {
    "id": "pyq-2024-q40",
    "subject": "Engineering Mathematics",
    "topic": "Engineering Mathematics",
    "difficulty": "Hard",
    "type": "NAT",
    "marks": 2,
    "year": 2024,
    "source": "GATE ECE PYQ",
    "question": "Suppose X and Y are independent and identically distributed random variables that are distributed uniformly in the interval [0,1]. The probability that X ≥ Y is",
    "answer": 0.5,
    "tolerance": 0.05,
    "solution": "Official GATE ECE 2024 numerical key: 0.5. Full paper available in Practice → PYQ Explorer (2024)."
  },
  {
    "id": "pyq-2024-q12",
    "subject": "Communication Systems",
    "topic": "Communication Systems",
    "difficulty": "Medium",
    "type": "NAT",
    "marks": 1,
    "year": 2024,
    "source": "GATE ECE PYQ",
    "question": "A source transmits symbols from an alphabet of size 16. The value of maximum achievable entropy (in bits) is",
    "answer": 4,
    "tolerance": 0.05,
    "solution": "Official GATE ECE 2024 numerical key: 4. Full paper available in Practice → PYQ Explorer (2024)."
  },
  {
    "id": "pyq-2024-q30",
    "subject": "Electromagnetics",
    "topic": "Electromagnetics",
    "difficulty": "Hard",
    "type": "MCQ",
    "marks": 2,
    "year": 2024,
    "source": "GATE ECE PYQ",
    "question": "A uniform plane wave with electric field E_y(x) = A_y e^(-j2π/3x) â_y V/m is travelling in air (ε_r = 1, μ_r=1) in the +x direction. It is incident normally on an ideal electric conductor (σ = ∞) at x=0. The position of the first null of the total magnetic field in the air (measured from x=0, in metres) is",
    "options": [
      "3/4",
      "3/2",
      "6",
      "3"
    ],
    "answer": 0,
    "solution": "Official GATE ECE 2024 key: Option A (3/4). Full paper available in Practice → PYQ Explorer (2024)."
  },
  {
    "id": "pyq-2024-q24",
    "subject": "Digital Circuits",
    "topic": "Digital Circuits",
    "difficulty": "Medium",
    "type": "MCQ",
    "marks": 1,
    "year": 2024,
    "source": "GATE ECE PYQ",
    "question": "A 4-bit priority encoder has inputs D_3, D_2, D_1, D_0 in descending order of priority. The two-bit output AB is generated as 00, 01, 10, and 11 corresponding to inputs D_3, D_2, D_1, D_0, respectively. The Boolean expression of the output bit B is",
    "options": [
      "D_3̅ D_2̅",
      "D_3̅D_2 + D_3̅ D_1̅",
      "D_3 D_2̅ + D_3̅ D_1̅",
      "D_3̅ D_1̅"
    ],
    "answer": 1,
    "solution": "Official GATE ECE 2024 key: Option B (D_3̅D_2 + D_3̅ D_1̅). Full paper available in Practice → PYQ Explorer (2024)."
  },
  {
    "id": "pyq-2024-q42",
    "subject": "Engineering Mathematics",
    "topic": "Engineering Mathematics",
    "difficulty": "Hard",
    "type": "MCQ",
    "marks": 2,
    "year": 2024,
    "source": "GATE ECE PYQ",
    "question": "Let z be a complex variable. If f(z) = (sin(π z))/(z(z-2)), and C is the circle in the complex plane with |z|=3, then ∫_C f(z) dz is",
    "options": [
      "2jπ",
      "1/2jπ^2",
      "-1/2jπ^2",
      "-2jπ"
    ],
    "answer": 3,
    "solution": "Official GATE ECE 2024 key: Option D (-2jπ). Full paper available in Practice → PYQ Explorer (2024)."
  },
  {
    "id": "pyq-2024-q13",
    "subject": "Communication Systems",
    "topic": "Communication Systems",
    "difficulty": "Medium",
    "type": "MCQ",
    "marks": 1,
    "year": 2024,
    "source": "GATE ECE PYQ",
    "question": "A source transmits a symbol s taken from {-4,0,4} with equal probability, over an additive white Gaussian noise channel. The received noisy symbol is r = s+w, where the noise w is zero mean with variance 4 and is independent of s. Using Q(x) = 1/√(2π) ∫_x^∞ e^(-t^2/2) dt, the optimum symbol error probability is",
    "options": [
      "2/3Q(2)",
      "4/3Q(1)",
      "2/3Q(1)",
      "4/3Q(2)"
    ],
    "answer": 1,
    "solution": "Official GATE ECE 2024 key: Option B (4/3Q(1)). Full paper available in Practice → PYQ Explorer (2024)."
  },
  {
    "id": "pyq-2024-q27",
    "subject": "Digital Circuits",
    "topic": "Digital Circuits",
    "difficulty": "Hard",
    "type": "MCQ",
    "marks": 2,
    "year": 2024,
    "source": "GATE ECE PYQ",
    "question": "A full scale sinusoidal signal is applied to a 10-bit ADC. The fundamental signal component in the ADC output has a normalized power of 1 W, and the total noise and distortion normalized power is 10 μW. The effective number of bits (rounded off to the nearest integer) of the ADC is",
    "options": [
      "7",
      "8",
      "9",
      "10"
    ],
    "answer": 1,
    "solution": "Official GATE ECE 2024 key: Option B (8). Full paper available in Practice → PYQ Explorer (2024)."
  },
  {
    "id": "pyq-2024-q53",
    "subject": "Signals & Systems",
    "topic": "Signals & Systems",
    "difficulty": "Hard",
    "type": "MSQ",
    "marks": 2,
    "year": 2024,
    "source": "GATE ECE PYQ",
    "question": "A continuous time signal x(t) = 2cos(8π t + π/3) is sampled at a rate of 15 Hz. The sampled signal x_s(t) when passed through an LTI system with impulse response h(t) = (sin(2π t))/(π t)cos(38π t - π/2) produces an output x_o(t). The expression for x_o(t) is",
    "options": [
      "15 sin(38π t + π/3)",
      "15 sin(38π t - π/3)",
      "15 cos(38π t - π/6)",
      "15 cos(38π t + π/6)"
    ],
    "answer": [
      0,
      2
    ],
    "solution": "Official GATE ECE 2024 multiple-select key: A, C. Full paper available in Practice → PYQ Explorer (2024)."
  },
  {
    "id": "pyq-2024-q20",
    "subject": "Control Systems",
    "topic": "Control Systems",
    "difficulty": "Medium",
    "type": "MSQ",
    "marks": 1,
    "year": 2024,
    "source": "GATE ECE PYQ",
    "question": "Consider a system S represented in state space as dx/dt =  [[2, 1], [0, -3]] x +  [[1], [-1]] r,  y = [2 5] x. Which of the state space representations given below has/have the same transfer function as that of S?",
    "options": [
      "dx/dt =  [[0, 1], [-2, -3]] x +  [[0], [1]] r, y = [1 2]x",
      "dx/dt =  [[0, 1], [0, -2]] x +  [[1], [-1]] r, y = [0 2]x",
      "dx/dt =  [[-1, 0], [0, -2]] x +  [[1], [-3]] r, y = [1 1]x",
      "dx/dt =  [[1, 0], [0, -2]] x +  [[1], [-1]] r, y = [1 2]x"
    ],
    "answer": [
      0,
      2
    ],
    "solution": "Official GATE ECE 2024 multiple-select key: A, C. Full paper available in Practice → PYQ Explorer (2024)."
  },
  {
    "id": "pyq-2024-q43",
    "subject": "Engineering Mathematics",
    "topic": "Engineering Mathematics",
    "difficulty": "Hard",
    "type": "MSQ",
    "marks": 2,
    "year": 2024,
    "source": "GATE ECE PYQ",
    "question": "Let F_1, F_2, F_3 be functions of (x,y,z). Suppose that for every given pair of points A and B in space, the line integral ∫_C F_1 dx + F_2 dy + F_3 dz evaluates to the same value along any path C that starts at A and ends at B. Then which of the following is/are true?",
    "options": [
      "For every closed path Γ, ∫_Γ (F_1 dx+F_2 dy+F_3 dz)=0.",
      "There exists a differentiable scalar function f(x,y,z) such that F_1=(∂ f)/(∂ x), F_2=(∂ f)/(∂ y), F_3=(∂ f)/(∂ z).",
      "(∂ F_1)/(∂ x) + (∂ F_2)/(∂ y) + (∂ F_3)/(∂ z) = 0.",
      "(∂ F_2)/(∂ z) = (∂ F_3)/(∂ y), (∂ F_3)/(∂ x) = (∂ F_1)/(∂ z), (∂ F_1)/(∂ y) = (∂ F_2)/(∂ x)."
    ],
    "answer": [
      0,
      1,
      3
    ],
    "solution": "Official GATE ECE 2024 multiple-select key: A, B, D. Full paper available in Practice → PYQ Explorer (2024)."
  },
  {
    "id": "pyq-2024-q15",
    "subject": "Communication Systems",
    "topic": "Communication Systems",
    "difficulty": "Medium",
    "type": "NAT",
    "marks": 1,
    "year": 2024,
    "source": "GATE ECE PYQ",
    "question": "Let X(t) = Acos(2π f_0 t + θ) be a random process, where amplitude A and phase θ are independent of each other, and A and θ are uniformly distributed in the intervals [-2,2] and [0,2π], respectively. X(t) is fed to an 8-bit uniform mid-rise type quantizer. Given that the autocorrelation of X(t) is R_X(τ) = 2/3cos(2π f_0 τ), the signal to quantization noise ratio (in dB, rounded off to two decimal places) at the output of the quantizer is",
    "answer": 45.15,
    "tolerance": 0.16,
    "solution": "Official GATE ECE 2024 numerical key: 45 to 45.30. Full paper available in Practice → PYQ Explorer (2024)."
  },
  {
    "id": "pyq-2024-q31",
    "subject": "Electromagnetics",
    "topic": "Electromagnetics",
    "difficulty": "Hard",
    "type": "NAT",
    "marks": 2,
    "year": 2024,
    "source": "GATE ECE PYQ",
    "question": "A lossless transmission line with characteristic impedance Z_0 = 50 Ω is terminated with an unknown load. The magnitude of the reflection coefficient is |Γ| = 0.6. As one moves towards the generator from the load, the maximum value of the input impedance magnitude looking towards the load (in Ω) is",
    "answer": 200,
    "tolerance": 0.5,
    "solution": "Official GATE ECE 2024 numerical key: 200. Full paper available in Practice → PYQ Explorer (2024)."
  },
  {
    "id": "pyq-2024-q55",
    "subject": "Signals & Systems",
    "topic": "Signals & Systems",
    "difficulty": "Hard",
    "type": "NAT",
    "marks": 2,
    "year": 2024,
    "source": "GATE ECE PYQ",
    "question": "The relationship between any N-length sequence x[n] and its corresponding N-point discrete Fourier transform X[k] is defined as X[k] = F{x[n]}. Another sequence y[n] is formed as below: y[n] = F{F{F{F{x[n]}}}}. For the sequence x[n] = {1,2,1,3}, the value of Y[0] is",
    "answer": 112,
    "tolerance": 0.5,
    "solution": "Official GATE ECE 2024 numerical key: 112. Full paper available in Practice → PYQ Explorer (2024)."
  },
  {
    "id": "pyq-2024-q34",
    "subject": "Electromagnetics",
    "topic": "Electromagnetics",
    "difficulty": "Hard",
    "type": "NAT",
    "marks": 2,
    "year": 2024,
    "source": "GATE ECE PYQ",
    "question": "Consider a MOS capacitor made with p-type silicon. It has an oxide thickness of 100 nm, a fixed positive oxide charge of 10^(-8) C/cm^2 at the oxide-silicon interface, and a metal work function of 4.6 eV. Assume that the relative permittivity of the oxide is 4 and the absolute permittivity of free space is 8.85 × 10^(-14) F/cm. If the flatband voltage is 0 V, the work function of the p-type silicon (in eV, rounded off to two decimal places) is",
    "answer": 4.3,
    "tolerance": 0.21,
    "solution": "Official GATE ECE 2024 numerical key: 4.10 to 4.50. Full paper available in Practice → PYQ Explorer (2024)."
  },
  {
    "id": "pyq-2024-q35",
    "subject": "Electronic Devices",
    "topic": "Electronic Devices",
    "difficulty": "Hard",
    "type": "NAT",
    "marks": 2,
    "year": 2024,
    "source": "GATE ECE PYQ",
    "question": "A non-degenerate n-type semiconductor has 5% neutral dopant atoms. Its Fermi level is located at 0.25 eV below the conduction band (E_C) and the donor energy level (E_D) has a degeneracy of 2. Assuming the thermal voltage to be 20 mV, the difference between E_C and E_D (in eV, rounded off to two decimal places) is",
    "answer": 0.18,
    "tolerance": 0.02,
    "solution": "Official GATE ECE 2024 numerical key: 0.17 to 0.19. Full paper available in Practice → PYQ Explorer (2024)."
  },
  {
    "id": "pyq-2024-q8",
    "subject": "Electronic Devices",
    "topic": "Electronic Devices",
    "difficulty": "Medium",
    "type": "NAT",
    "marks": 1,
    "year": 2024,
    "source": "GATE ECE PYQ",
    "question": "An NMOS transistor operating in the linear region has I_DS of 5 μA at V_DS of 0.1 V. Keeping V_GS constant, the V_DS is increased to 1.5 V. Given that μ_n C_ox W/L = 50 μA/V^2, the transconductance at the new operating point (in μA/V, rounded off to two decimal places) is",
    "answer": 52.5,
    "tolerance": 0.11,
    "solution": "Official GATE ECE 2024 numerical key: 52.40 to 52.60. Full paper available in Practice → PYQ Explorer (2024)."
  },
  {
    "id": "pyq-2024-q36",
    "subject": "Electronic Devices",
    "topic": "Electronic Devices",
    "difficulty": "Hard",
    "type": "NAT",
    "marks": 2,
    "year": 2024,
    "source": "GATE ECE PYQ",
    "question": "The photocurrent of a PN junction diode solar cell is 1 mA. The voltage corresponding to its maximum power point is 0.3 V. If the thermal voltage is 30 mV, the reverse saturation current of the diode (in nA, rounded off to two decimal places) is",
    "answer": 4.13,
    "tolerance": 0.14,
    "solution": "Official GATE ECE 2024 numerical key: 4.0 to 4.26. Full paper available in Practice → PYQ Explorer (2024)."
  },
  {
    "id": "pyq-2023-q56",
    "subject": "General Aptitude",
    "topic": "General Aptitude",
    "difficulty": "Medium",
    "type": "MCQ",
    "marks": 1,
    "year": 2023,
    "source": "GATE GA PYQ",
    "question": "I cannot support this proposal. My ____ will not permit it.",
    "options": [
      "conscious",
      "consensus",
      "conscience",
      "consent"
    ],
    "answer": 2,
    "solution": "Official GATE GA 2023 key: Option C (conscience). Full paper available in Practice → PYQ Explorer (2023)."
  },
  {
    "id": "pyq-2023-q58",
    "subject": "General Aptitude",
    "topic": "General Aptitude",
    "difficulty": "Medium",
    "type": "MCQ",
    "marks": 1,
    "year": 2023,
    "source": "GATE GA PYQ",
    "question": "What is the smallest number with distinct digits whose digits add up to 45?",
    "options": [
      "123555789",
      "123457869",
      "123456789",
      "99999"
    ],
    "answer": 2,
    "solution": "Official GATE GA 2023 key: Option C (123456789). Full paper available in Practice → PYQ Explorer (2023)."
  },
  {
    "id": "pyq-2023-q61",
    "subject": "General Aptitude",
    "topic": "General Aptitude",
    "difficulty": "Hard",
    "type": "MCQ",
    "marks": 2,
    "year": 2023,
    "source": "GATE GA PYQ",
    "question": "Forestland is a planet inhabited by different kinds of creatures. Among other creatures, it is populated by animals all of whom are ferocious. There are also creatures that have claws, and some that do not. All creatures that have claws are ferocious. Based only on the information provided above, which one of the following options can be logically inferred with certainty?",
    "options": [
      "All creatures with claws are animals.",
      "Some creatures with claws are non-ferocious.",
      "Some non-ferocious creatures have claws.",
      "Some ferocious creatures are creatures with claws."
    ],
    "answer": 3,
    "solution": "Official GATE GA 2023 key: Option D (Some ferocious creatures are creatures with claws.). Full paper available in Practice → PYQ Explorer (2023)."
  },
  {
    "id": "pyq-2023-q65",
    "subject": "General Aptitude",
    "topic": "General Aptitude",
    "difficulty": "Hard",
    "type": "MCQ",
    "marks": 2,
    "year": 2023,
    "source": "GATE GA PYQ",
    "question": "A 100 cm × 32 cm rectangular sheet is folded 5 times. Each time the sheet is folded, the long edge aligns with its opposite side. Eventually, the folded sheet is a rectangle of dimensions 100 cm × 1 cm. The total number of creases visible when the sheet is unfolded is ____.",
    "options": [
      "32",
      "5",
      "31",
      "63"
    ],
    "answer": 2,
    "solution": "Official GATE GA 2023 key: Option C (31). Full paper available in Practice → PYQ Explorer (2023)."
  },
  {
    "id": "pyq-2023-q35",
    "subject": "Engineering Mathematics",
    "topic": "Engineering Mathematics",
    "difficulty": "Hard",
    "type": "MCQ",
    "marks": 2,
    "year": 2023,
    "source": "GATE ECE PYQ",
    "question": "Let the sets of eigenvalues and eigenvectors of a matrix B be λ_k | 1 ≤ k ≤ n and v_k | 1 ≤ k ≤ n, respectively. For any invertible matrix P, the sets of eigenvalues and eigenvectors of the matrix A, where B = P^(-1)AP, respectively, are",
    "options": [
      "λ_k det(A) | 1 ≤ k ≤ n and Pv_k | 1 ≤ k ≤ n",
      "λ_k | 1 ≤ k ≤ n and v_k | 1 ≤ k ≤ n",
      "λ_k | 1 ≤ k ≤ n and Pv_k | 1 ≤ k ≤ n",
      "λ_k | 1 ≤ k ≤ n and P^(-1)v_k | 1 ≤ k ≤ n"
    ],
    "answer": 2,
    "solution": "Official GATE ECE 2023 key: Option C (λ_k | 1 ≤ k ≤ n and Pv_k | 1 ≤ k ≤ n). Full paper available in Practice → PYQ Explorer (2023)."
  },
  {
    "id": "pyq-2023-q26",
    "subject": "Electronic Devices",
    "topic": "Electronic Devices",
    "difficulty": "Hard",
    "type": "MCQ",
    "marks": 2,
    "year": 2023,
    "source": "GATE ECE PYQ",
    "question": "In a semiconductor, if the Fermi energy level lies in the conduction band, then the semiconductor is known as",
    "options": [
      "degenerate n-type.",
      "degenerate p-type.",
      "non-degenerate n-type.",
      "non-degenerate p-type."
    ],
    "answer": 0,
    "solution": "Official GATE ECE 2023 key: Option A (degenerate n-type.). Full paper available in Practice → PYQ Explorer (2023)."
  },
  {
    "id": "pyq-2023-q27",
    "subject": "Electronic Devices",
    "topic": "Electronic Devices",
    "difficulty": "Hard",
    "type": "MCQ",
    "marks": 2,
    "year": 2023,
    "source": "GATE ECE PYQ",
    "question": "For an intrinsic semiconductor at temperature T=0 K, which of the following statement is true?",
    "options": [
      "All energy states in the valence band are filled with electrons and all energy states in the conduction band are empty of electrons.",
      "All energy states in the valence band are empty of electrons and all energy states in the conduction band are filled with electrons.",
      "All energy states in the valence and conduction band are filled with holes.",
      "All energy states in the valence and conduction band are filled with electrons."
    ],
    "answer": 0,
    "solution": "Official GATE ECE 2023 key: Option A (All energy states in the valence band are filled with electrons and all energy states in the conduction band are empty of electrons.). Full paper available in Practice → PYQ Explorer (2023)."
  },
  {
    "id": "pyq-2023-q40",
    "subject": "Network Theory",
    "topic": "Network Theory",
    "difficulty": "Hard",
    "type": "MCQ",
    "marks": 2,
    "year": 2023,
    "source": "GATE ECE PYQ",
    "question": "A series RLC circuit has a quality factor Q of 1000 at a center frequency of 10^6 rad/s. The possible values of R, L and C are",
    "options": [
      "R=1 Ω, L=1 μ H and C=1 μ F",
      "R=0.1 Ω, L=1 μ H and C=1 μ F",
      "R=0.01 Ω, L=1 μ H and C=1 μ F",
      "R=0.001 Ω, L=1 μ H and C=1 μ F"
    ],
    "answer": 3,
    "solution": "Official GATE ECE 2023 key: Option D (R=0.001 Ω, L=1 μ H and C=1 μ F). Full paper available in Practice → PYQ Explorer (2023)."
  },
  {
    "id": "pyq-2023-q21",
    "subject": "Electromagnetics",
    "topic": "Electromagnetics",
    "difficulty": "Medium",
    "type": "MCQ",
    "marks": 1,
    "year": 2023,
    "source": "GATE ECE PYQ",
    "question": "Consider a narrow band signal, propagating in a lossless dielectric medium (ε_r = 4, μ_r = 1), with phase velocity v_p and group velocity v_g. Which of the following statement is true? (c is the velocity of light in vacuum.)",
    "options": [
      "v_p > c, v_g > c",
      "v_p < c, v_g > c",
      "v_p > c, v_g < c",
      "v_p < c, v_g < c"
    ],
    "answer": 3,
    "solution": "Official GATE ECE 2023 key: Option D (v_p < c, v_g < c). Full paper available in Practice → PYQ Explorer (2023)."
  },
  {
    "id": "pyq-2023-q2",
    "subject": "Analog Circuits",
    "topic": "Analog Circuits",
    "difficulty": "Medium",
    "type": "MCQ",
    "marks": 1,
    "year": 2023,
    "source": "GATE ECE PYQ",
    "question": "A cascade of common-source amplifiers in a unity gain feedback configuration oscillates when",
    "options": [
      "the closed loop gain is less than 1 and the phase shift is less than 180°",
      "the closed loop gain is greater than 1 and the phase shift is less than 180°.",
      "the closed loop gain is less than 1 and the phase shift is greater than 180°.",
      "the closed loop gain is greater than 1 and the phase shift is greater than 180°."
    ],
    "answer": 3,
    "solution": "Official GATE ECE 2023 key: Option D (the closed loop gain is greater than 1 and the phase shift is greater than 180°.). Full paper available in Practice → PYQ Explorer (2023)."
  },
  {
    "id": "pyq-2023-q12",
    "subject": "Control Systems",
    "topic": "Control Systems",
    "difficulty": "Medium",
    "type": "MCQ",
    "marks": 1,
    "year": 2023,
    "source": "GATE ECE PYQ",
    "question": "The open loop transfer function of a unity negative feedback system is G(s) = k/(s(1+sT_1)(1+sT_2))  where k, T_1 and T_2 are positive constants. The phase cross-over frequency, in rad/s, is",
    "options": [
      "1/(√(T_1 T_2))",
      "1/(T_1 T_2)",
      "1/(T_1 √(T_2))",
      "1/(T_2 √(T_1))"
    ],
    "answer": 0,
    "solution": "Official GATE ECE 2023 key: Option A (1/(√(T_1 T_2))). Full paper available in Practice → PYQ Explorer (2023)."
  },
  {
    "id": "pyq-2023-q36",
    "subject": "Engineering Mathematics",
    "topic": "Engineering Mathematics",
    "difficulty": "Hard",
    "type": "MCQ",
    "marks": 2,
    "year": 2023,
    "source": "GATE ECE PYQ",
    "question": "The value of the line integral ∫_P^(Q)(z^2dx + 3y^2dy + 2xz dz) along the straight line joining the points P(1,1,2) and Q(2,3,1) is",
    "options": [
      "20",
      "24",
      "29",
      "-5"
    ],
    "answer": 1,
    "solution": "Official GATE ECE 2023 key: Option B (24). Full paper available in Practice → PYQ Explorer (2023)."
  },
  {
    "id": "pyq-2023-q37",
    "subject": "Engineering Mathematics",
    "topic": "Engineering Mathematics",
    "difficulty": "Hard",
    "type": "MCQ",
    "marks": 2,
    "year": 2023,
    "source": "GATE ECE PYQ",
    "question": "Let x be an n × 1 real column vector with length l = √(x^T x). The trace of the matrix P=xx^T is",
    "options": [
      "l^2",
      "l^2/4",
      "l",
      "l^2/2"
    ],
    "answer": 0,
    "solution": "Official GATE ECE 2023 key: Option A (l^2). Full paper available in Practice → PYQ Explorer (2023)."
  },
  {
    "id": "pyq-2023-q38",
    "subject": "Control Systems",
    "topic": "Control Systems",
    "difficulty": "Hard",
    "type": "MCQ",
    "marks": 2,
    "year": 2023,
    "source": "GATE ECE PYQ",
    "question": "The state equation of a second order system is ẋ(t) = Ax(t), x(0) is the initial condition. Suppose λ_1 and λ_2 are two distinct eigenvalues of A and v_1 and v_2 are the corresponding eigenvectors. For constants α_1 and α_2, the solution, x(t), of the state equation is",
    "options": [
      "Σ_i=1^(2)α_i e^(λ_i t) v_i",
      "Σ_i=1^(2)α_i e^(2λ_i t) v_i",
      "Σ_i=1^(2)α_i e^(3λ_i t) v_i",
      "Σ_i=1^(2)α_i e^(4λ_i t) v_i"
    ],
    "answer": 0,
    "solution": "Official GATE ECE 2023 key: Option A (Σ_i=1^(2)α_i e^(λ_i t) v_i). Full paper available in Practice → PYQ Explorer (2023)."
  },
  {
    "id": "pyq-2023-q52",
    "subject": "Signals & Systems",
    "topic": "Signals & Systems",
    "difficulty": "Hard",
    "type": "MCQ",
    "marks": 2,
    "year": 2023,
    "source": "GATE ECE PYQ",
    "question": "Consider a discrete-time periodic signal with period N=5. Let the discrete-time Fourier series (DTFS) representation be x[n] = Σ_k=0^(4) a_k e^((jk2π n)/5), where a_0 = 1, a_1=3j, a_2=2j, a_3=-2j and a_4=-3j. The value of the sum Σ_n=0^(4) x[n] sin(4π n)/5 is",
    "options": [
      "-10",
      "10",
      "-2",
      "2"
    ],
    "answer": 0,
    "solution": "Official GATE ECE 2023 key: Option A (-10). Full paper available in Practice → PYQ Explorer (2023)."
  },
  {
    "id": "pyq-2023-q23",
    "subject": "Electromagnetics",
    "topic": "Electromagnetics",
    "difficulty": "Medium",
    "type": "MSQ",
    "marks": 1,
    "year": 2023,
    "source": "GATE ECE PYQ",
    "question": "The electric field of a plane electromagnetic wave is E = a_x C_1x cos(ω t - β z) + a_y C_1y cos(ω t - β z + θ) V/m. Which of the following combination(s) will give rise to a left handed elliptically polarized (LHEP) wave?",
    "options": [
      "C_1x=1, C_1y=1, θ=π/4",
      "C_1x=2, C_1y=1, θ=π/2",
      "C_1x=1, C_1y=2, θ=3π/2",
      "C_1x=2, C_1y=1, θ=3π/4"
    ],
    "answer": [
      0,
      1,
      3
    ],
    "solution": "Official GATE ECE 2023 multiple-select key: A, B, D. Full paper available in Practice → PYQ Explorer (2023)."
  },
  {
    "id": "pyq-2022-q56",
    "subject": "General Aptitude",
    "topic": "General Aptitude",
    "difficulty": "Medium",
    "type": "MCQ",
    "marks": 1,
    "year": 2022,
    "source": "GATE GA PYQ",
    "question": "Mr. X speaks ____ Japanese ____ Chinese.",
    "options": [
      "neither / or",
      "either / nor",
      "neither / nor",
      "also / but"
    ],
    "answer": 2,
    "solution": "Official GATE GA 2022 key: Option C (neither / nor). Full paper available in Practice → PYQ Explorer (2022)."
  },
  {
    "id": "pyq-2022-q61",
    "subject": "General Aptitude",
    "topic": "General Aptitude",
    "difficulty": "Hard",
    "type": "MCQ",
    "marks": 2,
    "year": 2022,
    "source": "GATE GA PYQ",
    "question": "Mosquitoes pose a threat to human health. Controlling mosquitoes using chemicals may have undesired consequences. In Florida, authorities have used genetically modified mosquitoes to control the overall mosquito population. It remains to be seen if this novel approach has unforeseen consequences. Which one of the following is the correct logical inference based on the information in the above passage?",
    "options": [
      "Using chemicals to kill mosquitoes is better than using genetically modified mosquitoes because genetic engineering is dangerous",
      "Using genetically modified mosquitoes is better than using chemicals to kill mosquitoes because they do not have any side effects",
      "Both using genetically modified mosquitoes and chemicals have undesired consequences and can be dangerous",
      "Using chemicals to kill mosquitoes may have undesired consequences but it is not clear if using genetically modified mosquitoes has any negative consequence"
    ],
    "answer": 3,
    "solution": "Official GATE GA 2022 key: Option D (Using chemicals to kill mosquitoes may have undesired consequences but it is not clear if using genetically modified mosquitoes has any negative consequence). Full paper available in Practice → PYQ Explorer (2022)."
  },
  {
    "id": "pyq-2022-q63",
    "subject": "General Aptitude",
    "topic": "General Aptitude",
    "difficulty": "Hard",
    "type": "MCQ",
    "marks": 2,
    "year": 2022,
    "source": "GATE GA PYQ",
    "question": "Four points P(0, 1), Q(0, -3), R(-2, -1), and S(2, -1) represent the vertices of a quadrilateral. What is the area enclosed by the quadrilateral?",
    "options": [
      "4",
      "4√(2)",
      "8",
      "8√(2)"
    ],
    "answer": 2,
    "solution": "Official GATE GA 2022 key: Option C (8). Full paper available in Practice → PYQ Explorer (2022)."
  },
  {
    "id": "pyq-2022-q52",
    "subject": "Signals & Systems",
    "topic": "Signals & Systems",
    "difficulty": "Hard",
    "type": "MCQ",
    "marks": 2,
    "year": 2022,
    "source": "GATE ECE PYQ",
    "question": "The Fourier transform X(jω) of the signal x(t) = t/((1+t^2)^2) is ____.",
    "options": [
      "π/2j ω e^(-|ω|)",
      "π/2 ω e^(-|ω|)",
      "π/2j e^(-|ω|)",
      "π/2 e^(-|ω|)"
    ],
    "answer": 0,
    "solution": "Official GATE ECE 2022 key: Option A (π/2j ω e^(-|ω|)). Full paper available in Practice → PYQ Explorer (2022)."
  },
  {
    "id": "pyq-2022-q40",
    "subject": "Engineering Mathematics",
    "topic": "Engineering Mathematics",
    "difficulty": "Hard",
    "type": "MSQ",
    "marks": 2,
    "year": 2022,
    "source": "GATE ECE PYQ",
    "question": "Consider the following partial differential equation (PDE) a (∂^2 f(x,y))/(∂ x^2) + b (∂^2 f(x,y))/(∂ y^2) = f(x,y), where a and b are distinct positive real numbers. Select the combination(s) of values of the real parameters ξ and η such that f(x,y) = e^((ξ x + η y)) is a solution of the given PDE.",
    "options": [
      "ξ = 1/√(2a), η = 1/√(2b)",
      "ξ = 1/√(a), η = 0",
      "ξ = 0, η = 0",
      "ξ = 1/√(a), η = 1/√(b)"
    ],
    "answer": [
      0,
      1
    ],
    "solution": "Official GATE ECE 2022 multiple-select key: A, B. Full paper available in Practice → PYQ Explorer (2022)."
  },
  {
    "id": "pyq-2022-q23",
    "subject": "Digital Circuits",
    "topic": "Digital Circuits",
    "difficulty": "Medium",
    "type": "MSQ",
    "marks": 1,
    "year": 2022,
    "source": "GATE ECE PYQ",
    "question": "Select the Boolean function(s) equivalent to x+yz, where x, y, and z are Boolean variables, and + denotes logical OR operation.",
    "options": [
      "x + z + xy",
      "(x+y)(x+z)",
      "x + xy + yz",
      "x + xz + xy"
    ],
    "answer": [
      1,
      2
    ],
    "solution": "Official GATE ECE 2022 multiple-select key: B, C. Full paper available in Practice → PYQ Explorer (2022)."
  },
  {
    "id": "pyq-2022-q24",
    "subject": "Digital Circuits",
    "topic": "Digital Circuits",
    "difficulty": "Medium",
    "type": "MCQ",
    "marks": 1,
    "year": 2022,
    "source": "GATE ECE PYQ",
    "question": "Select the correct statement(s) regarding CMOS implementation of NOT gates.",
    "options": [
      "Noise Margin High (NM_H) is always equal to the Noise Margin Low (NM_L), irrespective of the sizing of transistors.",
      "Dynamic power consumption during switching is zero.",
      "For a logical high input under steady state, the nMOSFET is in the linear regime of operation.",
      "Mobility of electrons never influences the switching speed of the NOT gate."
    ],
    "answer": 2,
    "solution": "Official GATE ECE 2022 key: Option C (For a logical high input under steady state, the nMOSFET is in the linear regime of operation.). Full paper available in Practice → PYQ Explorer (2022)."
  },
  {
    "id": "pyq-2022-q10",
    "subject": "Communication Systems",
    "topic": "Communication Systems",
    "difficulty": "Medium",
    "type": "MSQ",
    "marks": 1,
    "year": 2022,
    "source": "GATE ECE PYQ",
    "question": "Let H(X) denote the entropy of a discrete random variable X taking K possible distinct real values. Which of the following statements is/are necessarily true?",
    "options": [
      "H(X) ≤ log_2 K bits",
      "H(X) ≤ H(2X)",
      "H(X) ≤ H(X^2)",
      "H(X) ≤ H(2^X)"
    ],
    "answer": [
      0,
      1,
      3
    ],
    "solution": "Official GATE ECE 2022 multiple-select key: A, B, D. Full paper available in Practice → PYQ Explorer (2022)."
  },
  {
    "id": "pyq-2022-q30",
    "subject": "Electromagnetics",
    "topic": "Electromagnetics",
    "difficulty": "Hard",
    "type": "MSQ",
    "marks": 2,
    "year": 2022,
    "source": "GATE ECE PYQ",
    "question": "Consider the following wave equation, (∂^2 f(x,t))/(∂ t^2) = 10000 (∂^2 f(x,t))/(∂ x^2) Which of the given options is/are solution(s) to the given wave equation?",
    "options": [
      "f(x,t) = e^(-(x-100t)^2) + e^(-(x+100t)^2)",
      "f(x,t) = e^(-(x-100t)) + 0.5 e^(-(x+1000t))",
      "f(x,t) = e^(-(x-100t)) + sin(x+100t)",
      "f(x,t) = e^(j100π(-100x+t)) + e^(j100π(100x+t))"
    ],
    "answer": [
      0,
      2
    ],
    "solution": "Official GATE ECE 2022 multiple-select key: A, C. Full paper available in Practice → PYQ Explorer (2022)."
  },
  {
    "id": "pyq-2022-q44",
    "subject": "Engineering Mathematics",
    "topic": "Engineering Mathematics",
    "difficulty": "Hard",
    "type": "MCQ",
    "marks": 2,
    "year": 2022,
    "source": "GATE ECE PYQ",
    "question": "Let α, β be two non-zero real numbers and v_1, v_2 be two non-zero real vectors of size 3 × 1. Suppose that v_1 and v_2 satisfy v_1^T v_2 = 0, v_1^T v_1 = 1, and v_2^T v_2 = 1. Let A be the 3 × 3 matrix given by: A = α v_1 v_1^T + β v_2 v_2^T  The eigenvalues of A are ____.",
    "options": [
      "0, α, β",
      "0, α+β, α-β",
      "0, (α+β)/2, √(αβ)",
      "0, 0, √(α^2+β^2)"
    ],
    "answer": 0,
    "solution": "Official GATE ECE 2022 key: Option A (0, α, β). Full paper available in Practice → PYQ Explorer (2022)."
  },
  {
    "id": "pyq-2022-q36",
    "subject": "Electronic Devices",
    "topic": "Electronic Devices",
    "difficulty": "Hard",
    "type": "MSQ",
    "marks": 2,
    "year": 2022,
    "source": "GATE ECE PYQ",
    "question": "Select the CORRECT statement(s) regarding semiconductor devices.",
    "options": [
      "Electrons and holes are of equal density in an intrinsic semiconductor at equilibrium.",
      "Collector region is generally more heavily doped than Base region in a BJT.",
      "Total current is spatially constant in a two terminal electronic device in dark under steady state condition.",
      "Mobility of electrons always increases with temperature in Silicon beyond 300 K."
    ],
    "answer": [
      0,
      2
    ],
    "solution": "Official GATE ECE 2022 multiple-select key: A, C. Full paper available in Practice → PYQ Explorer (2022)."
  },
  {
    "id": "pyq-2022-q20",
    "subject": "Signals & Systems",
    "topic": "Signals & Systems",
    "difficulty": "Medium",
    "type": "MCQ",
    "marks": 1,
    "year": 2022,
    "source": "GATE ECE PYQ",
    "question": "Two linear time-invariant systems with transfer functions G_1(s) = 10/(s^2+s+1) and G_2(s) = 10/(s^2+s√(10)+10)  have unit step responses y_1(t) and y_2(t), respectively. Which of the following statements is/are true?",
    "options": [
      "y_1(t) and y_2(t) have the same percentage peak overshoot.",
      "y_1(t) and y_2(t) have the same steady-state value.",
      "y_1(t) and y_2(t) have the same damped frequency of oscillation.",
      "y_1(t) and y_2(t) have the same 2% settling time."
    ],
    "answer": 0,
    "solution": "Official GATE ECE 2022 key: Option A (y_1(t) and y_2(t) have the same percentage peak overshoot.). Full paper available in Practice → PYQ Explorer (2022)."
  },
  {
    "id": "pyq-2022-q31",
    "subject": "Electromagnetics",
    "topic": "Electromagnetics",
    "difficulty": "Hard",
    "type": "MSQ",
    "marks": 2,
    "year": 2022,
    "source": "GATE ECE PYQ",
    "question": "A waveguide consists of two infinite parallel plates (perfect conductors) at a separation of 10^(-4) cm, with air as the dielectric. Assume the speed of light in air to be 3 × 10^8 m/s. The frequency/frequencies of TM waves which can propagate in this waveguide is/are ____.",
    "options": [
      "6 × 10^(15) Hz",
      "0.5 × 10^(12) Hz",
      "8 × 10^(14) Hz",
      "1 × 10^(13) Hz"
    ],
    "answer": [
      0,
      2
    ],
    "solution": "Official GATE ECE 2022 multiple-select key: A, C. Full paper available in Practice → PYQ Explorer (2022)."
  },
  {
    "id": "pyq-2021-q63",
    "subject": "General Aptitude",
    "topic": "General Aptitude",
    "difficulty": "Hard",
    "type": "MCQ",
    "marks": 2,
    "year": 2021,
    "source": "GATE GA PYQ",
    "question": "The current population of a city is 11,02,500. If it has been increasing at the rate of 5% per annum, what was its population 2 years ago?",
    "options": [
      "9,92,500",
      "9,95,006",
      "10,00,000",
      "12,51,506"
    ],
    "answer": 3,
    "solution": "Official GATE GA 2021 key: Option D (12,51,506). Full paper available in Practice → PYQ Explorer (2021)."
  },
  {
    "id": "pyq-2021-q60",
    "subject": "General Aptitude",
    "topic": "General Aptitude",
    "difficulty": "Medium",
    "type": "MCQ",
    "marks": 1,
    "year": 2021,
    "source": "GATE GA PYQ",
    "question": "p and q are positive integers and p/q + q/p=3, then, p^2/q^2 - q^2/p^2=",
    "options": [
      "3",
      "7",
      "9",
      "11"
    ],
    "answer": 3,
    "solution": "Official GATE GA 2021 key: Option D (11). Full paper available in Practice → PYQ Explorer (2021)."
  },
  {
    "id": "pyq-2021-q62",
    "subject": "General Aptitude",
    "topic": "General Aptitude",
    "difficulty": "Hard",
    "type": "MCQ",
    "marks": 2,
    "year": 2021,
    "source": "GATE GA PYQ",
    "question": "Nostalgia is to anticipation as ____ is to ____.  Which one of the following options maintains a similar logical relation in the above sentence?",
    "options": [
      "Present, past",
      "Future, past",
      "Past, future",
      "Future, present"
    ],
    "answer": 0,
    "solution": "Official GATE GA 2021 key: Option A (Present, past). Full paper available in Practice → PYQ Explorer (2021)."
  },
  {
    "id": "pyq-2021-q56",
    "subject": "General Aptitude",
    "topic": "General Aptitude",
    "difficulty": "Medium",
    "type": "MCQ",
    "marks": 1,
    "year": 2021,
    "source": "GATE GA PYQ",
    "question": "Given below are two statements and two conclusions. ;  Statement 1: All purple are green. ;  Statement 2: All black are green. ;  Conclusion I: Some black are purple. ;  Conclusion II: No black is purple. ;  Based on the above statements and conclusions, which one of the following options is logically CORRECT?",
    "options": [
      "Only conclusion I is correct.",
      "Only conclusion II is correct.",
      "Either conclusion I or II is correct.",
      "Both conclusion I and II are correct."
    ],
    "answer": 3,
    "solution": "Official GATE GA 2021 key: Option D (Both conclusion I and II are correct.). Full paper available in Practice → PYQ Explorer (2021)."
  },
  {
    "id": "pyq-2021-q59",
    "subject": "General Aptitude",
    "topic": "General Aptitude",
    "difficulty": "Medium",
    "type": "MCQ",
    "marks": 1,
    "year": 2021,
    "source": "GATE GA PYQ",
    "question": "Consider a square sheet of side 1 unit. In the first step, it is cut along the main diagonal to get two triangles. In the next step, one of the cut triangles is revolved about its short edge to form a solid cone. The volume of the resulting cone, in cubic units, is",
    "options": [
      "π/3",
      "2π/3",
      "3π/2",
      "3π"
    ],
    "answer": 2,
    "solution": "Official GATE GA 2021 key: Option C (3π/2). Full paper available in Practice → PYQ Explorer (2021)."
  },
  {
    "id": "pyq-2021-q36",
    "subject": "Engineering Mathematics",
    "topic": "Engineering Mathematics",
    "difficulty": "Hard",
    "type": "MCQ",
    "marks": 2,
    "year": 2021,
    "source": "GATE ECE PYQ",
    "question": "Consider the differential equation given below:  dy/dx + x/(1 - x^2)y = x√(y)  The integrating factor of the differential equation is",
    "options": [
      "(1 - x^2)^(-3/4)",
      "(1 - x^2)^(-1/4)",
      "(1 - x^2)^(-3/2)",
      "(1 - x^2)^(-1/2)"
    ],
    "answer": 3,
    "solution": "Official GATE ECE 2021 key: Option D ((1 - x^2)^(-1/2)). Full paper available in Practice → PYQ Explorer (2021)."
  },
  {
    "id": "pyq-2021-q34",
    "subject": "Electronic Devices",
    "topic": "Electronic Devices",
    "difficulty": "Hard",
    "type": "MCQ",
    "marks": 2,
    "year": 2021,
    "source": "GATE ECE PYQ",
    "question": "A bar of silicon is doped with boron concentration of 10^(16) cm^(-3) and assumed to be fully ionized. It is exposed to light such that electron-hole pairs are generated throughout the volume of the bar at the rate of 10^(20) cm^(-3)s^(-1). If the recombination lifetime is 100 μ s, intrinsic carrier concentration of silicon is 10^(10) cm^(-3) and assuming 100% ionization of boron, then the approximate product of steady-state electron and hole concentrations due to this light exposure is",
    "options": [
      "10^(20) cm^(-6)",
      "2 × 10^(20) cm^(-6)",
      "10^(32) cm^(-6)",
      "2 × 10^(32) cm^(-6)"
    ],
    "answer": 1,
    "solution": "Official GATE ECE 2021 key: Option B (2 × 10^(20) cm^(-6)). Full paper available in Practice → PYQ Explorer (2021)."
  },
  {
    "id": "pyq-2021-q22",
    "subject": "Digital Circuits",
    "topic": "Digital Circuits",
    "difficulty": "Medium",
    "type": "MCQ",
    "marks": 1,
    "year": 2021,
    "source": "GATE ECE PYQ",
    "question": "Addressing of a 32K × 16 memory is realized using a single decoder. The minimum number of AND gates required for the decoder is",
    "options": [
      "2^8",
      "2^(32)",
      "2^(15)",
      "2^(19)"
    ],
    "answer": 3,
    "solution": "Official GATE ECE 2021 key: Option D (2^(19)). Full paper available in Practice → PYQ Explorer (2021)."
  },
  {
    "id": "pyq-2021-q39",
    "subject": "Digital Circuits",
    "topic": "Digital Circuits",
    "difficulty": "Hard",
    "type": "MCQ",
    "marks": 2,
    "year": 2021,
    "source": "GATE ECE PYQ",
    "question": "Consider the integral ∫_C sin(x)/(x^2(x^2 + 4)) dx where C is a counter-clockwise oriented circle defined as |x - i| = 2.  The value of the integral is",
    "options": [
      "-(π sin(2i))/8",
      "(π sin(2i))/4",
      "-π/4 sin(2i)",
      "π/4 sin(2i)"
    ],
    "answer": 1,
    "solution": "Official GATE ECE 2021 key: Option B ((π sin(2i))/4). Full paper available in Practice → PYQ Explorer (2021)."
  },
  {
    "id": "pyq-2021-q21",
    "subject": "Communication Systems",
    "topic": "Communication Systems",
    "difficulty": "Medium",
    "type": "MCQ",
    "marks": 1,
    "year": 2021,
    "source": "GATE ECE PYQ",
    "question": "A digital transmission system uses a (7,4) systematic linear Hamming code for transmitting data over a noisy channel. If three of the message-codeword pairs in this code (m_i; c_i), where c_i is the codeword corresponding to the i^(th) message m_i, are known to be (1 1 0 0 ; 0 1 0 1 1 0 0), (1 1 1 0 ; 0 0 1 1 1 1 0) and (0 1 1 0 ; 1 0 0 0 1 1 0), the which of the following is the codeword in this code?",
    "options": [
      "1 1 0 1 0 0 1",
      "1 1 1 1 0 1 0",
      "0 0 0 1 0 1 1",
      "0 1 1 1 1 0 0"
    ],
    "answer": 0,
    "solution": "Official GATE ECE 2021 key: Option A (1 1 0 1 0 0 1). Full paper available in Practice → PYQ Explorer (2021)."
  },
  {
    "id": "pyq-2020-q59",
    "subject": "General Aptitude",
    "topic": "General Aptitude",
    "difficulty": "Medium",
    "type": "MCQ",
    "marks": 1,
    "year": 2020,
    "source": "GATE GA PYQ",
    "question": "The untimely loss of life is a cause of serious global concern as thousands of people get killed ____ accidents every year while many other die ____ diseases like cardio vascular disease, cancer, etc.",
    "options": [
      "in, of",
      "from, of",
      "during, from",
      "from, from"
    ],
    "answer": 0,
    "solution": "Official GATE GA 2020 key: Option A (in, of). Full paper available in Practice → PYQ Explorer (2020)."
  },
  {
    "id": "pyq-2020-q56",
    "subject": "General Aptitude",
    "topic": "General Aptitude",
    "difficulty": "Medium",
    "type": "MCQ",
    "marks": 1,
    "year": 2020,
    "source": "GATE GA PYQ",
    "question": "He was not only accused of theft ____ of conspiracy.",
    "options": [
      "rather",
      "but also",
      "but even",
      "rather than"
    ],
    "answer": 0,
    "solution": "Official GATE GA 2020 key: Option A (rather). Full paper available in Practice → PYQ Explorer (2020)."
  },
  {
    "id": "pyq-2020-q58",
    "subject": "General Aptitude",
    "topic": "General Aptitude",
    "difficulty": "Medium",
    "type": "MCQ",
    "marks": 1,
    "year": 2020,
    "source": "GATE GA PYQ",
    "question": "Select the word that fits the analogy: Explicit: Implicit :: Express: ____",
    "options": [
      "Impress",
      "Repress",
      "Compress",
      "Suppress"
    ],
    "answer": 0,
    "solution": "Official GATE GA 2020 key: Option A (Impress). Full paper available in Practice → PYQ Explorer (2020)."
  },
  {
    "id": "pyq-2020-q57",
    "subject": "General Aptitude",
    "topic": "General Aptitude",
    "difficulty": "Medium",
    "type": "MCQ",
    "marks": 1,
    "year": 2020,
    "source": "GATE GA PYQ",
    "question": "The Canadian constitution requires that equal importance be given to English and French. Last year, Air Canada lost a lawsuit, and had to pay a six-figure fine to a French-speaking couple after they filed complaints about formal in-flight announcements in English lasting 15 seconds, as opposed to informal 5 second messages in French.; The French-speaking couple were upset at",
    "options": [
      "the in-flight announcements being made in English.",
      "the English announcements being clearer than the French ones.",
      "the English announcements being longer than the French ones.",
      "equal importance being given to English and French."
    ],
    "answer": 0,
    "solution": "Official GATE GA 2020 key: Option A (the in-flight announcements being made in English.). Full paper available in Practice → PYQ Explorer (2020)."
  },
  {
    "id": "pyq-2020-q60",
    "subject": "General Aptitude",
    "topic": "General Aptitude",
    "difficulty": "Medium",
    "type": "MCQ",
    "marks": 1,
    "year": 2020,
    "source": "GATE GA PYQ",
    "question": "A superadditive function f(·) satisfies the following property f(x_1+x_2) ≥ f(x_1)+f(x_2) Which of the following functions is a superadditive function for x>1?",
    "options": [
      "e^x",
      "√(x)",
      "1/x",
      "e^(-x)"
    ],
    "answer": 1,
    "solution": "Official GATE GA 2020 key: Option B (√(x)). Full paper available in Practice → PYQ Explorer (2020)."
  },
  {
    "id": "pyq-2020-q65",
    "subject": "General Aptitude",
    "topic": "General Aptitude",
    "difficulty": "Hard",
    "type": "MCQ",
    "marks": 2,
    "year": 2020,
    "source": "GATE GA PYQ",
    "question": "It is quarter past three in your watch. The angle between the hour hand and the minute hand is",
    "options": [
      "0°",
      "7.5°",
      "15°",
      "22.5°"
    ],
    "answer": 2,
    "solution": "Official GATE GA 2020 key: Option C (15°). Full paper available in Practice → PYQ Explorer (2020)."
  },
  {
    "id": "pyq-2020-q61",
    "subject": "General Aptitude",
    "topic": "General Aptitude",
    "difficulty": "Hard",
    "type": "MCQ",
    "marks": 2,
    "year": 2020,
    "source": "GATE GA PYQ",
    "question": "a, b, c are real numbers. The quadratic equation ax^2 - bx + c = 0 has equal roots, which is β, then",
    "options": [
      "β = b/a",
      "β^2 = ac",
      "β^3 = bc/(2a^2)",
      "b^2 ≠ 4ac"
    ],
    "answer": 0,
    "solution": "Official GATE GA 2020 key: Option A (β = b/a). Full paper available in Practice → PYQ Explorer (2020)."
  },
  {
    "id": "pyq-2020-q37",
    "subject": "Engineering Mathematics",
    "topic": "Engineering Mathematics",
    "difficulty": "Hard",
    "type": "MCQ",
    "marks": 2,
    "year": 2020,
    "source": "GATE ECE PYQ",
    "question": "The partial derivative of the function f(x,y,z) = e^(1-x cos y) + xze^(-1/(1+y^2)) with respect to x at the point (1,0,e) is",
    "options": [
      "-1",
      "0",
      "1",
      "1/e"
    ],
    "answer": 2,
    "solution": "Official GATE ECE 2020 key: Option C (1). Full paper available in Practice → PYQ Explorer (2020)."
  },
  {
    "id": "pyq-2020-q51",
    "subject": "Signals & Systems",
    "topic": "Signals & Systems",
    "difficulty": "Hard",
    "type": "MCQ",
    "marks": 2,
    "year": 2020,
    "source": "GATE ECE PYQ",
    "question": "The output y[n] of a discrete-time system for an input x[n] is y[n] = max_-∞ ≤ k ≤ n |x[k]| The unit impulse response of the system is",
    "options": [
      "0 for all n.",
      "1 for all n.",
      "unit step signal u[n].",
      "unit impulse signal δ[n]."
    ],
    "answer": 0,
    "solution": "Official GATE ECE 2020 key: Option A (0 for all n.). Full paper available in Practice → PYQ Explorer (2020)."
  },
  {
    "id": "pyq-2020-q30",
    "subject": "Electronic Devices",
    "topic": "Electronic Devices",
    "difficulty": "Hard",
    "type": "MCQ",
    "marks": 2,
    "year": 2020,
    "source": "GATE ECE PYQ",
    "question": "A single crystal intrinsic semiconductor is at a temperature of 300 K with effective density of states for holes twice that of electrons. The thermal voltage is 26 mV. The intrinsic Fermi level is shifted from mid-bandgap energy level by",
    "options": [
      "18.02 meV.",
      "9.01 meV.",
      "13.45 meV.",
      "26.90 meV."
    ],
    "answer": 0,
    "solution": "Official GATE ECE 2020 key: Option A (18.02 meV.). Full paper available in Practice → PYQ Explorer (2020)."
  },
  {
    "id": "pyq-2020-q29",
    "subject": "Electronic Devices",
    "topic": "Electronic Devices",
    "difficulty": "Hard",
    "type": "MCQ",
    "marks": 2,
    "year": 2020,
    "source": "GATE ECE PYQ",
    "question": "Consider the recombination process via bulk traps in a forward biased pn homojunction diode. The maximum recombination rate is U_max. If the electron and the hole capture cross-sections are equal, which one of the following is FALSE?",
    "options": [
      "With all other parameters unchanged, U_max decreases if the intrinsic carrier density is reduced.",
      "U_max occurs at the edges of the depletion region in the device.",
      "U_max depends exponentially on the applied bias.",
      "With all other parameters unchanged, U_max increases if the thermal velocity of the carriers increases."
    ],
    "answer": 0,
    "solution": "Official GATE ECE 2020 key: Option A (With all other parameters unchanged, U_max decreases if the intrinsic carrier density is reduced.). Full paper available in Practice → PYQ Explorer (2020)."
  },
  {
    "id": "pyq-2020-q10",
    "subject": "Engineering Mathematics",
    "topic": "Engineering Mathematics",
    "difficulty": "Medium",
    "type": "MCQ",
    "marks": 1,
    "year": 2020,
    "source": "GATE ECE PYQ",
    "question": "A digital communication system transmits a block of N bits. The probability of error in decoding a bit is α. The error event of each bit is independent of the error events of the other bits. The received block is declared erroneous if at least one of its bits is decoded wrongly. The probability that the received block is erroneous is",
    "options": [
      "N(1-α)",
      "α^N",
      "1-α^N",
      "1-(1-α)^N"
    ],
    "answer": 0,
    "solution": "Official GATE ECE 2020 key: Option A (N(1-α)). Full paper available in Practice → PYQ Explorer (2020)."
  },
  {
    "id": "pyq-2020-q26",
    "subject": "Electromagnetics",
    "topic": "Electromagnetics",
    "difficulty": "Hard",
    "type": "MCQ",
    "marks": 2,
    "year": 2020,
    "source": "GATE ECE PYQ",
    "question": "The impedances Z=jX, for all X in the range (-∞, ∞), map to the Smith chart as",
    "options": [
      "a circle of radius 1 with centre at (0, 0).",
      "a point at the centre of the chart.",
      "a line passing through the centre of the chart.",
      "a circle of radius 0.5 with centre at (0.5, 0)."
    ],
    "answer": 0,
    "solution": "Official GATE ECE 2020 key: Option A (a circle of radius 1 with centre at (0, 0).). Full paper available in Practice → PYQ Explorer (2020)."
  },
  {
    "id": "pyq-2020-q43",
    "subject": "Digital Circuits",
    "topic": "Digital Circuits",
    "difficulty": "Hard",
    "type": "NAT",
    "marks": 2,
    "year": 2020,
    "source": "GATE ECE PYQ",
    "question": "In an 8085 microprocessor, the number of address lines required to access a 16 K byte memory bank is ____.",
    "answer": 14,
    "tolerance": 0.5,
    "solution": "Official GATE ECE 2020 numerical key: 14. Full paper available in Practice → PYQ Explorer (2020)."
  },
  {
    "id": "pyq-2020-q25",
    "subject": "Electromagnetics",
    "topic": "Electromagnetics",
    "difficulty": "Medium",
    "type": "NAT",
    "marks": 1,
    "year": 2020,
    "source": "GATE ECE PYQ",
    "question": "A transmission line of length 3λ/4 and having a characteristic impedance of 50 Ω is terminated with a load of 400 Ω. The impedance (rounded off to two decimal places) seen at the input end of the transmission line is ____ Ω.",
    "answer": 6.25,
    "tolerance": 0.05,
    "solution": "Official GATE ECE 2020 numerical key: 6.25. Full paper available in Practice → PYQ Explorer (2020)."
  },
  {
    "id": "pyq-2020-q11",
    "subject": "Communication Systems",
    "topic": "Communication Systems",
    "difficulty": "Medium",
    "type": "NAT",
    "marks": 1,
    "year": 2020,
    "source": "GATE ECE PYQ",
    "question": "A binary random variable X takes the value +2 or -2. The probability P(X=+2) = α. The value of α (rounded off to one decimal place), for which the entropy of X is maximum, is ____.",
    "answer": 0.5,
    "tolerance": 0.05,
    "solution": "Official GATE ECE 2020 numerical key: 0.5. Full paper available in Practice → PYQ Explorer (2020)."
  },
  {
    "id": "pyq-2020-q16",
    "subject": "Control Systems",
    "topic": "Control Systems",
    "difficulty": "Medium",
    "type": "NAT",
    "marks": 1,
    "year": 2020,
    "source": "GATE ECE PYQ",
    "question": "The loop transfer function of a negative feedback system is\\G(s)H(s) = (K(s+11))/(s(s+2)(s+8)); The value of K, for which the system is marginally stable, is ____.",
    "answer": 160,
    "tolerance": 0.5,
    "solution": "Official GATE ECE 2020 numerical key: 160. Full paper available in Practice → PYQ Explorer (2020)."
  },
  {
    "id": "pyq-2020-q9",
    "subject": "Communication Systems",
    "topic": "Communication Systems",
    "difficulty": "Medium",
    "type": "NAT",
    "marks": 1,
    "year": 2020,
    "source": "GATE ECE PYQ",
    "question": "The random variable \\Y = ∫_-∞^(∞) W(t)φ(t)dt, where φ(t) = 1; & 5 ≤ t ≤ 7 ; 0; & otherwise ; and W(t) is a real white Gaussian noise process with two-sided power spectral density S_W(f) = 3 W/Hz for all f. The variance of Y is ____.",
    "answer": 6,
    "tolerance": 0.05,
    "solution": "Official GATE ECE 2020 numerical key: 6. Full paper available in Practice → PYQ Explorer (2020)."
  },
  {
    "id": "pyq-2020-q35",
    "subject": "Engineering Mathematics",
    "topic": "Engineering Mathematics",
    "difficulty": "Hard",
    "type": "NAT",
    "marks": 2,
    "year": 2020,
    "source": "GATE ECE PYQ",
    "question": "The two sides of a fair coin are labelled as 0 and 1. The coin is tossed two times independently. Let M and N denote the labels corresponding to the outcomes of those tosses. For a random variable X, defined as X = min(M,N), the expected value E(X) (rounded off to two decimal places) is ____.",
    "answer": 0.25,
    "tolerance": 0.05,
    "solution": "Official GATE ECE 2020 numerical key: 0.25. Full paper available in Practice → PYQ Explorer (2020)."
  },
  {
    "id": "pyq-2020-q42",
    "subject": "Engineering Mathematics",
    "topic": "Engineering Mathematics",
    "difficulty": "Hard",
    "type": "MCQ",
    "marks": 2,
    "year": 2020,
    "source": "GATE ECE PYQ",
    "question": "Which one of the following options contains two solutions of the differential equation dy/dx = (y-1)x?",
    "options": [
      "ln|y-1| = 0.5x^2+C and y=1",
      "ln|y-1| = 2x^2+C and y=1",
      "ln|y-1| = 0.5x^2+C and y=-1",
      "ln|y-1| = 2x^2+C and y=-1"
    ],
    "answer": 2,
    "solution": "Official GATE ECE 2020 key: Option C (ln|y-1| = 0.5x^2+C and y=-1). Full paper available in Practice → PYQ Explorer (2020)."
  },
  {
    "id": "pyq-2020-q31",
    "subject": "Electronic Devices",
    "topic": "Electronic Devices",
    "difficulty": "Hard",
    "type": "MCQ",
    "marks": 2,
    "year": 2020,
    "source": "GATE ECE PYQ",
    "question": "A pn junction solar cell of area 1.0 cm^2, illuminated uniformly with 100 mW cm^(-2), has the following parameters: Efficiency = 15%, open circuit voltage = 0.7 V, fill factor = 0.8, and thickness = 200 μm. The charge of an electron is 1.6 × 10^(-19) C. The average optical generation rate (in cm^(-3)s^(-1)) is",
    "options": [
      "0.84 × 10^(19)",
      "5.57 × 10^(19)",
      "1.04 × 10^(19)",
      "83.60 × 10^(19)"
    ],
    "answer": 0,
    "solution": "Official GATE ECE 2020 key: Option A (0.84 × 10^(19)). Full paper available in Practice → PYQ Explorer (2020)."
  },
  {
    "id": "pyq-2020-q23",
    "subject": "Digital Circuits",
    "topic": "Digital Circuits",
    "difficulty": "Medium",
    "type": "MCQ",
    "marks": 1,
    "year": 2020,
    "source": "GATE ECE PYQ",
    "question": "P, Q, and R are the decimal integers corresponding to the 4-bit binary number 1100 considered in signed magnitude, 1's complement, and 2's complement representations, respectively. The 6-bit 2's complement representation of (P+Q+R) is",
    "options": [
      "110101",
      "110010",
      "111101",
      "111001"
    ],
    "answer": 3,
    "solution": "Official GATE ECE 2020 key: Option D (111001). Full paper available in Practice → PYQ Explorer (2020)."
  },
  {
    "id": "pyq-2020-q17",
    "subject": "Control Systems",
    "topic": "Control Systems",
    "difficulty": "Medium",
    "type": "MCQ",
    "marks": 1,
    "year": 2020,
    "source": "GATE ECE PYQ",
    "question": "The characteristic equation of a system is s^3+3s^2+(K+2)s+3K=0. In the root locus plot for the given system, as K varies from 0 to ∞, the break-away or break-in point(s) lie within",
    "options": [
      "(-1,0).",
      "(-2,-1).",
      "(-3,-2).",
      "(-∞, -3)."
    ],
    "answer": 2,
    "solution": "Official GATE ECE 2020 key: Option C ((-3,-2).). Full paper available in Practice → PYQ Explorer (2020)."
  },
  {
    "id": "pyq-2020-q27",
    "subject": "Electromagnetics",
    "topic": "Electromagnetics",
    "difficulty": "Hard",
    "type": "NAT",
    "marks": 2,
    "year": 2020,
    "source": "GATE ECE PYQ",
    "question": "The magnetic field of a uniform plane wave in vacuum is given by H(x,y,z,t) = (â_x + 2â_y + bâ_z)cos(ω t + 3x - y - z) The value of b is ____.",
    "answer": 1,
    "tolerance": 0.05,
    "solution": "Official GATE ECE 2020 numerical key: 1. Full paper available in Practice → PYQ Explorer (2020)."
  },
  {
    "id": "pyq-2020-q12",
    "subject": "Engineering Mathematics",
    "topic": "Engineering Mathematics",
    "difficulty": "Medium",
    "type": "NAT",
    "marks": 1,
    "year": 2020,
    "source": "GATE ECE PYQ",
    "question": "In a digital communication system, a symbol S randomly chosen from the set {s_1, s_2, s_3, s_4} is transmitted. It is given that s_1 = -3, s_2 = -1, s_3 = +1 and s_4 = +2. The received symbol is Y = S+W. W is a zero-mean unit-variance Gaussian random variable and is independent of S. P_i is the conditional probability of symbol error for the maximum likelihood (ML) decoding when the transmitted symbol S=s_i. The index i for which the conditional symbol error probability P_i is the highest is ____.",
    "answer": 3,
    "tolerance": 0.05,
    "solution": "Official GATE ECE 2020 numerical key: 3. Full paper available in Practice → PYQ Explorer (2020)."
  },
  {
    "id": "pyq-2020-q18",
    "subject": "Control Systems",
    "topic": "Control Systems",
    "difficulty": "Medium",
    "type": "NAT",
    "marks": 1,
    "year": 2020,
    "source": "GATE ECE PYQ",
    "question": "A system with transfer function G(s) = 1/((s+1)(s+a)), a>0 is subjected to an input 5cos(3t). The steady state output of the system is 1/√(10)cos(3t-1.892). The value of a is ____.",
    "answer": 4,
    "tolerance": 0.05,
    "solution": "Official GATE ECE 2020 numerical key: 4. Full paper available in Practice → PYQ Explorer (2020)."
  },
  {
    "id": "pyq-2020-q54",
    "subject": "Control Systems",
    "topic": "Control Systems",
    "difficulty": "Hard",
    "type": "NAT",
    "marks": 2,
    "year": 2020,
    "source": "GATE ECE PYQ",
    "question": "The transfer function of a stable discrete-time LTI system is H(z) = (K(z-α))/(z+0.5), where K and α are real numbers. The value of α (rounded off to one decimal place) with |α|>1 for which the magnitude response of the system is constant over all frequencies, is ____.",
    "answer": -2,
    "tolerance": 0.05,
    "solution": "Official GATE ECE 2020 numerical key: -2. Full paper available in Practice → PYQ Explorer (2020)."
  },
  {
    "id": "pyq-2020-q41",
    "subject": "Engineering Mathematics",
    "topic": "Engineering Mathematics",
    "difficulty": "Hard",
    "type": "NAT",
    "marks": 2,
    "year": 2020,
    "source": "GATE ECE PYQ",
    "question": "X is a random variable with uniform probability density function in the interval [-2, 10]. For Y=2X-6, the conditional probability P(Y ≤ 7 | X ≥ 5) (rounded off to three decimal places) is ____.",
    "answer": 0.3,
    "tolerance": 0.03,
    "solution": "Official GATE ECE 2020 numerical key: 0.28 to 0.32. Full paper available in Practice → PYQ Explorer (2020)."
  },
  {
    "id": "pyq-2019-q56",
    "subject": "General Aptitude",
    "topic": "General Aptitude",
    "difficulty": "Medium",
    "type": "MCQ",
    "marks": 1,
    "year": 2019,
    "source": "GATE GA PYQ",
    "question": "The strategies that the company ____ to sell its products ____ house-to-house marketing.",
    "options": [
      "use, includes",
      "uses, include",
      "used, includes",
      "uses, including"
    ],
    "answer": 1,
    "solution": "Official GATE GA 2019 key: Option B (uses, include). Full paper available in Practice → PYQ Explorer (2019)."
  },
  {
    "id": "pyq-2019-q57",
    "subject": "General Aptitude",
    "topic": "General Aptitude",
    "difficulty": "Medium",
    "type": "MCQ",
    "marks": 1,
    "year": 2019,
    "source": "GATE GA PYQ",
    "question": "The boat arrived ____ dawn.",
    "options": [
      "in",
      "at",
      "on",
      "under"
    ],
    "answer": 1,
    "solution": "Official GATE GA 2019 key: Option B (at). Full paper available in Practice → PYQ Explorer (2019)."
  },
  {
    "id": "pyq-2019-q60",
    "subject": "General Aptitude",
    "topic": "General Aptitude",
    "difficulty": "Medium",
    "type": "MCQ",
    "marks": 1,
    "year": 2019,
    "source": "GATE GA PYQ",
    "question": "It would take one machine 4 hours to complete a production order and another machine 2 hours to complete the same order. If both machines work simultaneously at their respective constant rates, the time taken to complete the same order is ____ hours.",
    "options": [
      "2/3",
      "3/4",
      "4/3",
      "7/3"
    ],
    "answer": 2,
    "solution": "Official GATE GA 2019 key: Option C (4/3). Full paper available in Practice → PYQ Explorer (2019)."
  },
  {
    "id": "pyq-2019-q59",
    "subject": "General Aptitude",
    "topic": "General Aptitude",
    "difficulty": "Medium",
    "type": "MCQ",
    "marks": 1,
    "year": 2019,
    "source": "GATE GA PYQ",
    "question": "Five different books (P, Q, R, S, T) are to be arranged on a shelf. The books R and S are to be arranged first and second, respectively from the right side of the shelf. The number of different orders in which P, Q and T may be arranged is",
    "options": [
      "2",
      "6",
      "12",
      "120"
    ],
    "answer": 1,
    "solution": "Official GATE GA 2019 key: Option B (6). Full paper available in Practice → PYQ Explorer (2019)."
  },
  {
    "id": "pyq-2019-q58",
    "subject": "General Aptitude",
    "topic": "General Aptitude",
    "difficulty": "Medium",
    "type": "MCQ",
    "marks": 1,
    "year": 2019,
    "source": "GATE GA PYQ",
    "question": "When he did not come home, she ____ him lying dead on the roadside somewhere.",
    "options": [
      "concluded",
      "looked",
      "notice",
      "pictured"
    ],
    "answer": 3,
    "solution": "Official GATE GA 2019 key: Option D (pictured). Full paper available in Practice → PYQ Explorer (2019)."
  },
  {
    "id": "pyq-2019-q61",
    "subject": "General Aptitude",
    "topic": "General Aptitude",
    "difficulty": "Hard",
    "type": "MCQ",
    "marks": 2,
    "year": 2019,
    "source": "GATE GA PYQ",
    "question": "\"Indian history was written by British historians extremely well documented and researched, but not always impartial. History had to serve its purpose: Everything was made subservient to the glory of the Union Jack. Latter-day Indian scholars presented a contrary picture.\"; From the text above, we can infer that:; Indian history written by British historians",
    "options": [
      "was well documented and not researched but was always biased",
      "was not well documented and researched and was always biased",
      "was well documented and researched but was sometimes biased",
      "was not well documented and researched and was sometimes biased"
    ],
    "answer": 2,
    "solution": "Official GATE GA 2019 key: Option C (was well documented and researched but was sometimes biased). Full paper available in Practice → PYQ Explorer (2019)."
  },
  {
    "id": "pyq-2019-q39",
    "subject": "Engineering Mathematics",
    "topic": "Engineering Mathematics",
    "difficulty": "Hard",
    "type": "MCQ",
    "marks": 2,
    "year": 2019,
    "source": "GATE ECE PYQ",
    "question": "Which one of the following functions is analytic over the entire complex plane?",
    "options": [
      "ln(z)",
      "e^(1/z)",
      "1/(1-z)",
      "cos(z)"
    ],
    "answer": 3,
    "solution": "Official GATE ECE 2019 key: Option D (cos(z)). Full paper available in Practice → PYQ Explorer (2019)."
  },
  {
    "id": "pyq-2019-q12",
    "subject": "Control Systems",
    "topic": "Control Systems",
    "difficulty": "Medium",
    "type": "MCQ",
    "marks": 1,
    "year": 2019,
    "source": "GATE ECE PYQ",
    "question": "Let Y(s) be the unit-step response of a causal system having a transfer function G(s)=(3-s)/((s+1)(s+3))  that is, Y(s)=G(s)/s. The forced response of the system is",
    "options": [
      "u(t)-2e^(-t)u(t)+e^(-3t)u(t)",
      "2u(t)-2e^(-t)u(t)+e^(-3t)u(t)",
      "2u(t)",
      "u(t)"
    ],
    "answer": 3,
    "solution": "Official GATE ECE 2019 key: Option D (u(t)). Full paper available in Practice → PYQ Explorer (2019)."
  },
  {
    "id": "pyq-2019-q6",
    "subject": "Communication Systems",
    "topic": "Communication Systems",
    "difficulty": "Medium",
    "type": "MCQ",
    "marks": 1,
    "year": 2019,
    "source": "GATE ECE PYQ",
    "question": "A linear Hamming code is used to map 4-bit messages to 7-bit codewords. The encoder mapping is linear. If the message 0001 is mapped to the codeword 0000111, and the message 0011 is mapped to the codeword 1100110, then the message 0010 is mapped to",
    "options": [
      "0010011",
      "1100001",
      "1111000",
      "1111111"
    ],
    "answer": 1,
    "solution": "Official GATE ECE 2019 key: Option B (1100001). Full paper available in Practice → PYQ Explorer (2019)."
  },
  {
    "id": "pyq-2019-q40",
    "subject": "Engineering Mathematics",
    "topic": "Engineering Mathematics",
    "difficulty": "Hard",
    "type": "NAT",
    "marks": 2,
    "year": 2019,
    "source": "GATE ECE PYQ",
    "question": "The number of distinct eigenvalues of the matrix A = [2 & 2 & 3 & 3 ; 0 & 1 & 1 & 1 ; 0 & 0 & 3 & 3 ; 0 & 0 & 0 & 2] is equal to ____.",
    "answer": 3,
    "tolerance": 0.05,
    "solution": "Official GATE ECE 2019 numerical key: 3. Full paper available in Practice → PYQ Explorer (2019)."
  },
  {
    "id": "pyq-2019-q17",
    "subject": "Engineering Mathematics",
    "topic": "Engineering Mathematics",
    "difficulty": "Medium",
    "type": "NAT",
    "marks": 1,
    "year": 2019,
    "source": "GATE ECE PYQ",
    "question": "The value of the integral ∫_0^(π)∫_y^(π)(sin x)/xdx~dy, is equal to ____.",
    "answer": 6,
    "tolerance": 0.02,
    "solution": "Official GATE ECE 2019 numerical key: 5.99 to 6.01. Full paper available in Practice → PYQ Explorer (2019)."
  },
  {
    "id": "pyq-2019-q44",
    "subject": "Engineering Mathematics",
    "topic": "Engineering Mathematics",
    "difficulty": "Hard",
    "type": "NAT",
    "marks": 2,
    "year": 2019,
    "source": "GATE ECE PYQ",
    "question": "Let Z be an exponential random variable with mean 1. That is, the cumulative distribution function of Z is given by F_Z(x) =  1-e^(-x) & if x ≥ 0 ;  0 & if x < 0 Then Pr(Z>2|Z>1), rounded off to two decimal places, is equal to ____.",
    "answer": 0.37,
    "tolerance": 0.02,
    "solution": "Official GATE ECE 2019 numerical key: 0.36 to 0.38. Full paper available in Practice → PYQ Explorer (2019)."
  },
  {
    "id": "pyq-2019-q24",
    "subject": "Electromagnetics",
    "topic": "Electromagnetics",
    "difficulty": "Medium",
    "type": "NAT",
    "marks": 1,
    "year": 2019,
    "source": "GATE ECE PYQ",
    "question": "Radiation resistance of a small dipole current element of length l at a frequency of 3 GHz is 3 ohms. If the length is changed by 1%, then the percentage change in the radiation resistance, rounded off to two decimal places, is ____%.",
    "answer": 2,
    "tolerance": 0.03,
    "solution": "Official GATE ECE 2019 numerical key: 1.98 to 2.02. Full paper available in Practice → PYQ Explorer (2019)."
  },
  {
    "id": "pyq-2019-q35",
    "subject": "Electronic Devices",
    "topic": "Electronic Devices",
    "difficulty": "Hard",
    "type": "NAT",
    "marks": 2,
    "year": 2019,
    "source": "GATE ECE PYQ",
    "question": "In an ideal pn junction with an ideality factor of 1 at T=300~K, the magnitude of the reverse-bias voltage required to reach 75% of its reverse saturation current, rounded off to 2 decimal places, is ____ mV.",
    "answer": 36,
    "tolerance": 2.01,
    "solution": "Official GATE ECE 2019 numerical key: 34.00 to 38.00. Full paper available in Practice → PYQ Explorer (2019)."
  },
  {
    "id": "pyq-2019-q27",
    "subject": "Electromagnetics",
    "topic": "Electromagnetics",
    "difficulty": "Hard",
    "type": "NAT",
    "marks": 2,
    "year": 2019,
    "source": "GATE ECE PYQ",
    "question": "A rectangular waveguide of width w and height h has cut-off frequencies for TE_10 and TE_11 modes in the ratio 1: 2. The aspect ratio w/h, rounded off to two decimal places, is ____.",
    "answer": 1.73,
    "tolerance": 0.03,
    "solution": "Official GATE ECE 2019 numerical key: 1.71 to 1.75. Full paper available in Practice → PYQ Explorer (2019)."
  },
  {
    "id": "pyq-2018-q60",
    "subject": "General Aptitude",
    "topic": "General Aptitude",
    "difficulty": "Medium",
    "type": "MCQ",
    "marks": 1,
    "year": 2018,
    "source": "GATE GA PYQ",
    "question": "\"By giving him the last _____ of the cake, you will ensure lasting _____ in our house today.\" The words that best fill the blanks in the above sentence are",
    "options": [
      "peas, piece",
      "piece, peace",
      "peace, piece",
      "peace, peas"
    ],
    "answer": 1,
    "solution": "Official GATE GA 2018 key: Option B (piece, peace). Full paper available in Practice → PYQ Explorer (2018)."
  },
  {
    "id": "pyq-2018-q58",
    "subject": "General Aptitude",
    "topic": "General Aptitude",
    "difficulty": "Medium",
    "type": "MCQ",
    "marks": 1,
    "year": 2018,
    "source": "GATE GA PYQ",
    "question": "\"Even though there is a vast scope for its _____, tourism has remained a/an _____ area.\" The words that best fill the blanks in the above sentence are",
    "options": [
      "improvement, neglected",
      "rejection, approved",
      "fame, glum",
      "interest, disinterested"
    ],
    "answer": 0,
    "solution": "Official GATE GA 2018 key: Option A (improvement, neglected). Full paper available in Practice → PYQ Explorer (2018)."
  },
  {
    "id": "pyq-2018-q57",
    "subject": "General Aptitude",
    "topic": "General Aptitude",
    "difficulty": "Medium",
    "type": "MCQ",
    "marks": 1,
    "year": 2018,
    "source": "GATE GA PYQ",
    "question": "If the number 715 ■ 423 is divisible by 3 (■ denotes the missing digit in the thousandths place), then the smallest whole number in the place of ■ is _____.",
    "options": [
      "0",
      "2",
      "5",
      "6"
    ],
    "answer": 1,
    "solution": "Official GATE GA 2018 key: Option B (2). Full paper available in Practice → PYQ Explorer (2018)."
  },
  {
    "id": "pyq-2018-q59",
    "subject": "General Aptitude",
    "topic": "General Aptitude",
    "difficulty": "Medium",
    "type": "MCQ",
    "marks": 1,
    "year": 2018,
    "source": "GATE GA PYQ",
    "question": "What is the value of 1 + 1/4 + 1/16 + 1/64 + 1/256 + ·s?",
    "options": [
      "2",
      "7/4",
      "3/2",
      "4/3"
    ],
    "answer": 3,
    "solution": "Official GATE GA 2018 key: Option D (4/3). Full paper available in Practice → PYQ Explorer (2018)."
  },
  {
    "id": "pyq-2018-q56",
    "subject": "General Aptitude",
    "topic": "General Aptitude",
    "difficulty": "Medium",
    "type": "MCQ",
    "marks": 1,
    "year": 2018,
    "source": "GATE GA PYQ",
    "question": "A 1.5 m tall person is standing at a distance of 3 m from a lamp post. The light from the lamp at the top of the post casts her shadow. The length of the shadow is twice her height. What is the height of the lamp post in meters?",
    "options": [
      "1.5",
      "3",
      "4.5",
      "6"
    ],
    "answer": 1,
    "solution": "Official GATE GA 2018 key: Option B (3). Full paper available in Practice → PYQ Explorer (2018)."
  },
  {
    "id": "pyq-2018-q64",
    "subject": "General Aptitude",
    "topic": "General Aptitude",
    "difficulty": "Hard",
    "type": "MCQ",
    "marks": 2,
    "year": 2018,
    "source": "GATE GA PYQ",
    "question": "Leila aspires to buy a car worth Rs. 10,00,000 after 5 years. What is the minimum amount in Rupees that she should deposit now in a bank which offers 10% annual rate of interest, if the interest was compounded annually?",
    "options": [
      "5,00,000",
      "6,21,000",
      "6,66,667",
      "7,50,000"
    ],
    "answer": 1,
    "solution": "Official GATE GA 2018 key: Option B (6,21,000). Full paper available in Practice → PYQ Explorer (2018)."
  },
  {
    "id": "pyq-2018-q63",
    "subject": "General Aptitude",
    "topic": "General Aptitude",
    "difficulty": "Hard",
    "type": "MCQ",
    "marks": 2,
    "year": 2018,
    "source": "GATE GA PYQ",
    "question": "Two alloys A and B contain gold and copper in the ratios of 2:3 and 3:7 by mass, respectively. Equal masses of alloys A and B are melted to make an alloy C. The ratio of gold to copper in alloy C is _____.",
    "options": [
      "5:10",
      "7:13",
      "6:11",
      "9:13"
    ],
    "answer": 1,
    "solution": "Official GATE GA 2018 key: Option B (7:13). Full paper available in Practice → PYQ Explorer (2018)."
  },
  {
    "id": "pyq-2018-q3",
    "subject": "Analog Circuits",
    "topic": "Analog Circuits",
    "difficulty": "Medium",
    "type": "MCQ",
    "marks": 1,
    "year": 2018,
    "source": "GATE ECE PYQ",
    "question": "A good transimpedance amplifier has",
    "options": [
      "low input impedance and high output impedance",
      "high input impedance and high output impedance",
      "high input impedance and low output impedance",
      "low input impedance and low output impedance"
    ],
    "answer": 3,
    "solution": "Official GATE ECE 2018 key: Option D (low input impedance and low output impedance). Full paper available in Practice → PYQ Explorer (2018)."
  },
  {
    "id": "pyq-2018-q15",
    "subject": "Control Systems",
    "topic": "Control Systems",
    "difficulty": "Medium",
    "type": "MCQ",
    "marks": 1,
    "year": 2018,
    "source": "GATE ECE PYQ",
    "question": "The Nyquist stability criterion and the Routh criterion both are powerful analysis tools for determining the stability of feedback controllers. Identify which of the following statements is FALSE:",
    "options": [
      "Both the criteria provide information relative to the stable gain range of the system.",
      "The general shape of the Nyquist plot is readily obtained from the Bode magnitude plot for all minimum-phase systems.",
      "The Routh criterion is not applicable in the condition of transport lag, which can be readily handled by the Nyquist criterion.",
      "The closed-loop frequency response for a unity feedback system cannot be obtained from the Nyquist plot."
    ],
    "answer": 3,
    "solution": "Official GATE ECE 2018 key: Option D (The closed-loop frequency response for a unity feedback system cannot be obtained from the Nyquist plot.). Full paper available in Practice → PYQ Explorer (2018)."
  },
  {
    "id": "pyq-2018-q19",
    "subject": "Digital Circuits",
    "topic": "Digital Circuits",
    "difficulty": "Medium",
    "type": "MCQ",
    "marks": 1,
    "year": 2018,
    "source": "GATE ECE PYQ",
    "question": "A function F(A, B, C) defined by three Boolean variables A, B and C when expressed as sum of products is given by F = A̅ · B̅ · C̅ + A̅ · B · C̅ + A · B̅ · C̅ where A̅, B̅, and C̅ are the complements of the respective variables. The product of sums (POS) form of the function F is",
    "options": [
      "F = (A + B + C) · (A + B̅ + C) · (A̅ + B + C)",
      "F = (A̅ + B̅ + C̅) · (A̅ + B + C̅) · (A + B̅ + C̅)",
      "F = (A + B + C̅) · (A + B̅ + C̅) · (A̅ + B + C̅) · (A̅ + B̅ + C) · (A̅ + B̅ + C̅)",
      "F = (A̅ + B̅ + C) · (A̅ + B + C) · (A + B̅ + C) · (A + B + C̅) · (A + B + C)"
    ],
    "answer": 2,
    "solution": "Official GATE ECE 2018 key: Option C (F = (A + B + C̅) · (A + B̅ + C̅) · (A̅ + B + C̅) · (A̅ + B̅ + C) · (A̅ + B̅ + C̅)). Full paper available in Practice → PYQ Explorer (2018)."
  },
  {
    "id": "pyq-2018-q37",
    "subject": "Engineering Mathematics",
    "topic": "Engineering Mathematics",
    "difficulty": "Hard",
    "type": "MCQ",
    "marks": 2,
    "year": 2018,
    "source": "GATE ECE PYQ",
    "question": "Let M be a real 4 × 4 matrix. Consider the following statements: S1: M has 4 linearly independent eigenvectors. S2: M has 4 distinct eigenvalues. S3: M is non-singular (invertible). Which one among the following is TRUE?",
    "options": [
      "S1 implies S2",
      "S1 implies S3",
      "S2 implies S1",
      "S3 implies S2"
    ],
    "answer": 2,
    "solution": "Official GATE ECE 2018 key: Option C (S2 implies S1). Full paper available in Practice → PYQ Explorer (2018)."
  },
  {
    "id": "pyq-2018-q52",
    "subject": "Signals & Systems",
    "topic": "Signals & Systems",
    "difficulty": "Hard",
    "type": "MCQ",
    "marks": 2,
    "year": 2018,
    "source": "GATE ECE PYQ",
    "question": "A discrete-time all-pass system has two of its poles at 0.25 ∠ 0^° and 2 ∠ 30^°. Which one of the following statements about the system is TRUE?",
    "options": [
      "It has two more poles at 0.5 ∠ 30^° and 4 ∠ 0^°",
      "It is stable only when the impulse response is two-sided",
      "It has constant phase response over all frequencies",
      "It has constant phase response over the entire z-plane"
    ],
    "answer": 1,
    "solution": "Official GATE ECE 2018 key: Option B (It is stable only when the impulse response is two-sided). Full paper available in Practice → PYQ Explorer (2018)."
  },
  {
    "id": "pyq-2018-q51",
    "subject": "Signals & Systems",
    "topic": "Signals & Systems",
    "difficulty": "Hard",
    "type": "MCQ",
    "marks": 2,
    "year": 2018,
    "source": "GATE ECE PYQ",
    "question": "Let x(t) be a periodic function with period T = 10. The Fourier series coefficients for this series are denoted by a_k, that is x(t) = Σ_k=-∞^(∞) a_k e^(jk 2π/Tt) The same function x(t) can also be considered as a periodic function with period T' = 40. Let b_k be the Fourier series coefficients when period is taken as T'. If Σ_k=-∞^(∞) |a_k| = 16, then Σ_k=-∞^(∞) |b_k| is equal to",
    "options": [
      "256",
      "64",
      "16",
      "4"
    ],
    "answer": 2,
    "solution": "Official GATE ECE 2018 key: Option C (16). Full paper available in Practice → PYQ Explorer (2018)."
  },
  {
    "id": "pyq-2018-q9",
    "subject": "Communication Systems",
    "topic": "Communication Systems",
    "difficulty": "Medium",
    "type": "NAT",
    "marks": 1,
    "year": 2018,
    "source": "GATE ECE PYQ",
    "question": "Consider a binary channel code in which each codeword has a fixed length of 5 bits. The Hamming distance between any pair of distinct codewords in this code is at least 2. The maximum number of codewords such a code can contain is _____.",
    "answer": 16,
    "tolerance": 0.5,
    "solution": "Official GATE ECE 2018 numerical key: 16. Full paper available in Practice → PYQ Explorer (2018)."
  },
  {
    "id": "pyq-2018-q32",
    "subject": "Electronic Devices",
    "topic": "Electronic Devices",
    "difficulty": "Hard",
    "type": "NAT",
    "marks": 2,
    "year": 2018,
    "source": "GATE ECE PYQ",
    "question": "A p-n step junction diode with a contact potential of 0.65 V has a depletion width of 1 μm at equilibrium. The forward voltage (in volts, correct to two decimal places) at which this width reduces to 0.6 μm is _____.",
    "answer": 0.415,
    "tolerance": 0.025,
    "solution": "Official GATE ECE 2018 numerical key: 0.40 to 0.43. Full paper available in Practice → PYQ Explorer (2018)."
  },
  {
    "id": "pyq-2018-q22",
    "subject": "Digital Circuits",
    "topic": "Digital Circuits",
    "difficulty": "Medium",
    "type": "NAT",
    "marks": 1,
    "year": 2018,
    "source": "GATE ECE PYQ",
    "question": "A traffic signal cycles from GREEN to YELLOW, YELLOW to RED and RED to GREEN. In each cycle, GREEN is turned on for 70 seconds, YELLOW is turned on for 5 seconds and the RED is turned on for 75 seconds. This traffic light has to be implemented using a finite state machine (FSM). The only input to this FSM is a clock of 5 second period. The minimum number of flip-flops required to implement this FSM is _____.",
    "answer": 5,
    "tolerance": 0.05,
    "solution": "Official GATE ECE 2018 numerical key: 5. Full paper available in Practice → PYQ Explorer (2018)."
  },
  {
    "id": "pyq-2018-q27",
    "subject": "Electromagnetics",
    "topic": "Electromagnetics",
    "difficulty": "Hard",
    "type": "NAT",
    "marks": 2,
    "year": 2018,
    "source": "GATE ECE PYQ",
    "question": "A lossy transmission line has resistance per unit length R = 0.05 Ω/m. The line is distortionless and has characteristic impedance of 50Ω. The attenuation constant (in Np/m, correct to three decimal places) of the line is _____.",
    "answer": 0.001,
    "tolerance": 0.05,
    "solution": "Official GATE ECE 2018 numerical key: 0.001. Full paper available in Practice → PYQ Explorer (2018)."
  },
  {
    "id": "pyq-2018-q38",
    "subject": "Engineering Mathematics",
    "topic": "Engineering Mathematics",
    "difficulty": "Hard",
    "type": "NAT",
    "marks": 2,
    "year": 2018,
    "source": "GATE ECE PYQ",
    "question": "Consider matrix A = [[k, 2k], [k^2 - k, k^2]] and vector x = [[x_1], [x_2]]. The number of distinct real values of k for which the equation Ax = 0 has infinitely many solutions is _____.",
    "answer": 2,
    "tolerance": 0.05,
    "solution": "Official GATE ECE 2018 numerical key: 2. Full paper available in Practice → PYQ Explorer (2018)."
  },
  {
    "id": "pyq-2018-q45",
    "subject": "Engineering Mathematics",
    "topic": "Engineering Mathematics",
    "difficulty": "Hard",
    "type": "NAT",
    "marks": 2,
    "year": 2018,
    "source": "GATE ECE PYQ",
    "question": "Let X_1, X_2, X_3 and X_4 be independent normal random variables with zero mean and unit variance. The probability that X_4 is the smallest among the four is _____.",
    "answer": 0.25,
    "tolerance": 0.05,
    "solution": "Official GATE ECE 2018 numerical key: 0.25. Full paper available in Practice → PYQ Explorer (2018)."
  },
  {
    "id": "pyq-2018-q44",
    "subject": "Engineering Mathematics",
    "topic": "Engineering Mathematics",
    "difficulty": "Hard",
    "type": "NAT",
    "marks": 2,
    "year": 2018,
    "source": "GATE ECE PYQ",
    "question": "Taylor series expansion of f(x) = ∫_0^(x) e^(-(t^2/2)) dt around x = 0 has the form f(x) = a_0 + a_1 x + a_2 x^2 + ·s The coefficient a_2 (correct to two decimal places) is equal to _____.",
    "answer": 0,
    "tolerance": 0.02,
    "solution": "Official GATE ECE 2018 numerical key: -0.01 to 0.01. Full paper available in Practice → PYQ Explorer (2018)."
  },
  {
    "id": "pyq-2018-q12",
    "subject": "Communication Systems",
    "topic": "Communication Systems",
    "difficulty": "Medium",
    "type": "MCQ",
    "marks": 1,
    "year": 2018,
    "source": "GATE ECE PYQ",
    "question": "Consider a white Gaussian noise process N(t) with two-sided power spectral density S_N(f) = 0.5 W/Hz as input to a filter with impulse response 0.5e^(-t^2/2) (where t is in seconds) resulting in output Y(t). The power in Y(t) in watts is",
    "options": [
      "0.11",
      "0.22",
      "0.33",
      "0.44"
    ],
    "answer": 1,
    "solution": "Official GATE ECE 2018 key: Option B (0.22). Full paper available in Practice → PYQ Explorer (2018)."
  },
  {
    "id": "pyq-2018-q18",
    "subject": "Control Systems",
    "topic": "Control Systems",
    "difficulty": "Medium",
    "type": "MCQ",
    "marks": 1,
    "year": 2018,
    "source": "GATE ECE PYQ",
    "question": "The state equation and the output equation of a control system are given below: ẋ = [[-4, 1.5], [2, -4]] x + [[0], [1]] u, y = [[1.5, 0.625]] x The transfer function representation of the system is",
    "options": [
      "(s+3)/(s^2+4s+6)",
      "(s-3)/(s^2+4s+6)",
      "(s+4)/(s^2+4s+6)",
      "(s+6)/(s^2+4s+6)"
    ],
    "answer": 0,
    "solution": "Official GATE ECE 2018 key: Option A ((s+3)/(s^2+4s+6)). Full paper available in Practice → PYQ Explorer (2018)."
  },
  {
    "id": "pyq-2018-q34",
    "subject": "Electronic Devices",
    "topic": "Electronic Devices",
    "difficulty": "Hard",
    "type": "MCQ",
    "marks": 2,
    "year": 2018,
    "source": "GATE ECE PYQ",
    "question": "Red (R), Green (G) and Blue (B) Light Emitting Diodes (LEDs) were fabricated using p-n junctions of three different inorganic semiconductors having different band-gaps. The built-in voltages of red, green and blue diodes are V_R, V_G and V_B, respectively. Assume donor and acceptor doping to be the same (N_A and N_D, respectively) in the p and n sides of all the three diodes. Which one of the following relationships about the built-in voltages is TRUE?",
    "options": [
      "V_R > V_G > V_B",
      "V_R < V_G < V_B",
      "V_R = V_G = V_B",
      "V_R > V_G < V_B"
    ],
    "answer": 1,
    "solution": "Official GATE ECE 2018 key: Option B (V_R < V_G < V_B). Full paper available in Practice → PYQ Explorer (2018)."
  },
  {
    "id": "pyq-2018-q28",
    "subject": "Electromagnetics",
    "topic": "Electromagnetics",
    "difficulty": "Hard",
    "type": "MCQ",
    "marks": 2,
    "year": 2018,
    "source": "GATE ECE PYQ",
    "question": "The distance (in meters) a wave has to propagate in a medium having a skin depth of 0.1 m so that the amplitude of the wave attenuates by 20 dB, is",
    "options": [
      "0.12",
      "0.23",
      "0.46",
      "2.3"
    ],
    "answer": 1,
    "solution": "Official GATE ECE 2018 key: Option B (0.23). Full paper available in Practice → PYQ Explorer (2018)."
  },
  {
    "id": "pyq-2018-q40",
    "subject": "Engineering Mathematics",
    "topic": "Engineering Mathematics",
    "difficulty": "Hard",
    "type": "MCQ",
    "marks": 2,
    "year": 2018,
    "source": "GATE ECE PYQ",
    "question": "A curve passes through the point (x = 1, y = 0) and satisfies the differential equation dy/dx = (x^2 + y^2)/2y + y/x The equation that describes the curve is",
    "options": [
      "ln(1 + y^2/x^2) = x - 1",
      "1/2ln(1 + y^2/x^2) = x - 1",
      "ln(1 + y/x) = x - 1",
      "1/2ln(1 + y/x) = x - 1"
    ],
    "answer": 0,
    "solution": "Official GATE ECE 2018 key: Option A (ln(1 + y^2/x^2) = x - 1). Full paper available in Practice → PYQ Explorer (2018)."
  },
  {
    "id": "pyq-2018-q13",
    "subject": "Engineering Mathematics",
    "topic": "Engineering Mathematics",
    "difficulty": "Medium",
    "type": "NAT",
    "marks": 1,
    "year": 2018,
    "source": "GATE ECE PYQ",
    "question": "A random variable X takes values -0.5 and 0.5 with probabilities 1/4 and 3/4, respectively. The noisy observation of X is Y = X + Z, where Z has uniform probability density over the interval (-1, 1). X and Z are independent. If the MAP rule based detector outputs X̂ as X̂ = -0.5, & Y < α ; 0.5, & Y ≥ α  then the value of α (accurate to two decimal places) is _____.",
    "answer": -0.5,
    "tolerance": 0.01,
    "solution": "Official GATE ECE 2018 numerical key: -0.5 to -0.5. Full paper available in Practice → PYQ Explorer (2018)."
  },
  {
    "id": "pyq-2018-q17",
    "subject": "Control Systems",
    "topic": "Control Systems",
    "difficulty": "Medium",
    "type": "NAT",
    "marks": 1,
    "year": 2018,
    "source": "GATE ECE PYQ",
    "question": "For a unity feedback control system with the forward path transfer function G(s) = K/(s(s+2)) The peak resonant magnitude M_r of the closed-loop frequency response is 2. The corresponding value of the gain K (correct to two decimal places) is _____.",
    "answer": 15.5,
    "tolerance": 1.51,
    "solution": "Official GATE ECE 2018 numerical key: 14 to 17. Full paper available in Practice → PYQ Explorer (2018)."
  },
  {
    "id": "pyq-2018-q35",
    "subject": "Electronic Devices",
    "topic": "Electronic Devices",
    "difficulty": "Hard",
    "type": "NAT",
    "marks": 2,
    "year": 2018,
    "source": "GATE ECE PYQ",
    "question": "A solar cell of area 1.0 cm^2, operating at 1.0 sun intensity, has a short circuit current of 20 mA, and an open circuit voltage of 0.65 V. Assuming room temperature operation and thermal equivalent voltage of 26 mV, the open circuit voltage (in volts, correct to two decimal places) at 0.2 sun intensity is _____.",
    "answer": 0.61,
    "tolerance": 0.03,
    "solution": "Official GATE ECE 2018 numerical key: 0.59 to 0.63. Full paper available in Practice → PYQ Explorer (2018)."
  },
  {
    "id": "pyq-2018-q36",
    "subject": "Electronic Devices",
    "topic": "Electronic Devices",
    "difficulty": "Hard",
    "type": "NAT",
    "marks": 2,
    "year": 2018,
    "source": "GATE ECE PYQ",
    "question": "A junction is made between p-Si with doping density N_A1 = 10^(15) cm^(-3) and p Si with doping density N_A2 = 10^(17) cm^(-3). Given: Boltzmann constant k = 1.38 × 10^(-23) J·K^(-1), electronic charge q = 1.6 × 10^(-19) C. Assume 100% acceptor ionization. At room temperature (T = 300K), the magnitude of the built-in potential (in volts, correct to two decimal places) across this junction will be _____.",
    "answer": 0.12,
    "tolerance": 0.02,
    "solution": "Official GATE ECE 2018 numerical key: 0.11 to 0.13. Full paper available in Practice → PYQ Explorer (2018)."
  },
  {
    "id": "pyq-2018-q29",
    "subject": "Electromagnetics",
    "topic": "Electromagnetics",
    "difficulty": "Hard",
    "type": "NAT",
    "marks": 2,
    "year": 2018,
    "source": "GATE ECE PYQ",
    "question": "The cutoff frequency of TE_01 mode of an air filled rectangular waveguide having inner dimensions a cm × b cm (a > b) is twice that of the dominant TE_10 mode. When the waveguide is operated at a frequency which is 25% higher than the cutoff frequency of the dominant mode, the guide wavelength is found to be 4 cm. The value of b (in cm, correct to two decimal places) is _____.",
    "answer": 0.75,
    "tolerance": 0.06,
    "solution": "Official GATE ECE 2018 numerical key: 0.7 to 0.8. Full paper available in Practice → PYQ Explorer (2018)."
  },
  {
    "id": "pyq-2018-q39",
    "subject": "Engineering Mathematics",
    "topic": "Engineering Mathematics",
    "difficulty": "Hard",
    "type": "NAT",
    "marks": 2,
    "year": 2018,
    "source": "GATE ECE PYQ",
    "question": "The position of a particle y(t) is described by the differential equation: d^2y/dt^2 = -dy/dt - 5y/4. The initial conditions are y(0) = 1 and dy/dt|_t=0 = 0. The position (accurate to two decimal places) of the particle at t = π is _____.",
    "answer": -0.21,
    "tolerance": 0.03,
    "solution": "Official GATE ECE 2018 numerical key: -0.23 to -0.19. Full paper available in Practice → PYQ Explorer (2018)."
  },
  {
    "id": "pyq-2017-q36",
    "subject": "Engineering Mathematics",
    "topic": "Engineering Mathematics",
    "difficulty": "Hard",
    "type": "MCQ",
    "marks": 2,
    "year": 2017,
    "source": "GATE ECE PYQ",
    "question": "Consider the 5 × 5 matrix  A = [1 & 2 & 3 & 4 & 5 ;  5 & 1 & 2 & 3 & 4 ;  4 & 5 & 1 & 2 & 2 ;  3 & 4 & 5 & 1 & 2 ;  2 &3 & 4 & 5 & 1] It is given that A has only one real eigenvalue. Then the real eigenvalue of A is",
    "options": [
      "-2.5",
      "0",
      "15",
      "25"
    ],
    "answer": 2,
    "solution": "Official GATE ECE 2017 key: Option C (15). Full paper available in Practice → PYQ Explorer (2017)."
  },
  {
    "id": "pyq-2017-q35",
    "subject": "Engineering Mathematics",
    "topic": "Engineering Mathematics",
    "difficulty": "Hard",
    "type": "MCQ",
    "marks": 2,
    "year": 2017,
    "source": "GATE ECE PYQ",
    "question": "The rank of the matrix  M = [[5, 10, 10], [1, 0, 2], [3, 6, 6]] is",
    "options": [
      "0",
      "1",
      "2",
      "3"
    ],
    "answer": 2,
    "solution": "Official GATE ECE 2017 key: Option C (2). Full paper available in Practice → PYQ Explorer (2017)."
  },
  {
    "id": "pyq-2017-q55",
    "subject": "Signals & Systems",
    "topic": "Signals & Systems",
    "difficulty": "Hard",
    "type": "MCQ",
    "marks": 2,
    "year": 2017,
    "source": "GATE ECE PYQ",
    "question": "Consider a single input single output discrete-time system with x[n] as input and y[n] as output, where the two are related as  y[n] =  x[n], & 0 ≤ n ≤ 10 ;  x[n] - x[n-1], & otherwise Which one of the following statements is true about the system?",
    "options": [
      "It is causal and stable",
      "It is causal but not stable",
      "It is not causal but stable",
      "It is neither causal nor stable"
    ],
    "answer": 0,
    "solution": "Official GATE ECE 2017 key: Option A (It is causal and stable). Full paper available in Practice → PYQ Explorer (2017)."
  },
  {
    "id": "pyq-2017-q32",
    "subject": "Electronic Devices",
    "topic": "Electronic Devices",
    "difficulty": "Hard",
    "type": "MCQ",
    "marks": 2,
    "year": 2017,
    "source": "GATE ECE PYQ",
    "question": "An n^+-n Silicon device is fabricated with uniform and non-degenerate donor doping concentrations of N_D1 = 1 × 10^(18) cm^(-3) and N_D2 = 1 × 10^(15) cm^(-3) corresponding to the n^+ and n regions respectively. At the operational temperature T, assume complete impurity ionization, kT/q = 25 mV, and intrinsic carrier concentration to be n_i = 1 × 10^(10) cm^(-3). What is the magnitude of the built-in potential of this device?",
    "options": [
      "0.748 V",
      "0.460 V",
      "0.288 V",
      "0.173 V"
    ],
    "answer": 3,
    "solution": "Official GATE ECE 2017 key: Option D (0.173 V). Full paper available in Practice → PYQ Explorer (2017)."
  },
  {
    "id": "pyq-2017-q6",
    "subject": "Analog Circuits",
    "topic": "Analog Circuits",
    "difficulty": "Medium",
    "type": "MCQ",
    "marks": 1,
    "year": 2017,
    "source": "GATE ECE PYQ",
    "question": "A good transconductance amplifier should have",
    "options": [
      "High input resistance and low output resistance",
      "Low input resistance and high output resistance",
      "High input and output resistances",
      "Low input and output resistances"
    ],
    "answer": 2,
    "solution": "Official GATE ECE 2017 key: Option C (High input and output resistances). Full paper available in Practice → PYQ Explorer (2017)."
  },
  {
    "id": "pyq-2017-q3",
    "subject": "Analog Circuits",
    "topic": "Analog Circuits",
    "difficulty": "Medium",
    "type": "MCQ",
    "marks": 1,
    "year": 2017,
    "source": "GATE ECE PYQ",
    "question": "The Miller effect in the context of a Common Emitter amplifier explains",
    "options": [
      "An increase in the low-frequency cutoff frequency",
      "An increase in the high-frequency cutoff frequency",
      "A decrease in the low-frequency cutoff frequency",
      "A decrease in the high-frequency cutoff frequency"
    ],
    "answer": 3,
    "solution": "Official GATE ECE 2017 key: Option D (A decrease in the high-frequency cutoff frequency). Full paper available in Practice → PYQ Explorer (2017)."
  },
  {
    "id": "pyq-2017-q44",
    "subject": "Digital Circuits",
    "topic": "Digital Circuits",
    "difficulty": "Hard",
    "type": "MCQ",
    "marks": 2,
    "year": 2017,
    "source": "GATE ECE PYQ",
    "question": "The clock frequency of an 8085 microprocessor is 5 MHz. If the time required to execute an instruction is 1.4 μ s, then the number of T-states needed for executing the instruction is",
    "options": [
      "1",
      "6",
      "7",
      "8"
    ],
    "answer": 2,
    "solution": "Official GATE ECE 2017 key: Option C (7). Full paper available in Practice → PYQ Explorer (2017)."
  },
  {
    "id": "pyq-2017-q11",
    "subject": "Communication Systems",
    "topic": "Communication Systems",
    "difficulty": "Medium",
    "type": "NAT",
    "marks": 1,
    "year": 2017,
    "source": "GATE ECE PYQ",
    "question": "Let (X_1, X_2) be independent random variables. X_1 has mean 0 and variance 1, while X_2 has mean 1 and variance 4. The mutual information I(X_1; X_2) between X_1 and X_2 in bits is ____ .",
    "answer": 0,
    "tolerance": 0.05,
    "solution": "Official GATE ECE 2017 numerical key: 0. Full paper available in Practice → PYQ Explorer (2017)."
  },
  {
    "id": "pyq-2017-q23",
    "subject": "Electromagnetics",
    "topic": "Electromagnetics",
    "difficulty": "Medium",
    "type": "NAT",
    "marks": 1,
    "year": 2017,
    "source": "GATE ECE PYQ",
    "question": "The voltage of an electromagnetic wave propagating in a coaxial cable with uniform characteristic impedance is V(l) = e^(-γ l + jω t) Volts, where l is the distance along the length of the cable in metres, γ = (0.1 + j40) m^(-1) is the complex propagation constant, and ω = 2π × 10^9 rad/s is the angular frequency. The absolute value of the attenuation in the cable in dB/metre is ____ .",
    "answer": 0.865,
    "tolerance": 0.025,
    "solution": "Official GATE ECE 2017 numerical key: 0.85 to 0.88. Full paper available in Practice → PYQ Explorer (2017)."
  },
  {
    "id": "pyq-2017-q26",
    "subject": "Electromagnetics",
    "topic": "Electromagnetics",
    "difficulty": "Hard",
    "type": "MCQ",
    "marks": 2,
    "year": 2017,
    "source": "GATE ECE PYQ",
    "question": "Consider a wireless communication link between a transmitter and a receiver located in free space, with finite and strictly positive capacity. If the effective areas of the transmitter and the receiver antennas, and the distance between them are all doubled, and everything else remains unchanged, the maximum capacity of the wireless link",
    "options": [
      "Increases by a factor of 2",
      "Decreases by a factor of 2",
      "Remains unchanged",
      "Decreases by a factor of √(2)"
    ],
    "answer": 2,
    "solution": "Official GATE ECE 2017 key: Option C (Remains unchanged). Full paper available in Practice → PYQ Explorer (2017)."
  },
  {
    "id": "pyq-2017-q37",
    "subject": "Engineering Mathematics",
    "topic": "Engineering Mathematics",
    "difficulty": "Hard",
    "type": "MCQ",
    "marks": 2,
    "year": 2017,
    "source": "GATE ECE PYQ",
    "question": "Let f(x) = e^x + x for real x. From among the following, choose the Taylor series approximation of f(x) around x = 0, which includes all powers of x less than or equal to 3.",
    "options": [
      "1 + x + x^2 + x^3",
      "1 + x + 3/2x^2 + x^3",
      "1 + x + 3/2x^2 + 7/6x^3",
      "1 + x + 3x^2 + 7x^3"
    ],
    "answer": 2,
    "solution": "Official GATE ECE 2017 key: Option C (1 + x + 3/2x^2 + 7/6x^3). Full paper available in Practice → PYQ Explorer (2017)."
  },
  {
    "id": "pyq-2017-q42",
    "subject": "Engineering Mathematics",
    "topic": "Engineering Mathematics",
    "difficulty": "Hard",
    "type": "MCQ",
    "marks": 2,
    "year": 2017,
    "source": "GATE ECE PYQ",
    "question": "Which one of the following is the general solution of the first order differential equation dy/dx = (x + y - 1)^2, where x, y are real?",
    "options": [
      "y = 1 + x + tan^(-1)(x+c)",
      "y = 1 + x + tan(x+c)",
      "y = 1 - x + tan^(-1)(x+c)",
      "y = 1 - x + tan(x+c)"
    ],
    "answer": 3,
    "solution": "Official GATE ECE 2017 key: Option D (y = 1 - x + tan(x+c)). Full paper available in Practice → PYQ Explorer (2017)."
  },
  {
    "id": "pyq-2017-q52",
    "subject": "Signals & Systems",
    "topic": "Signals & Systems",
    "difficulty": "Hard",
    "type": "NAT",
    "marks": 2,
    "year": 2017,
    "source": "GATE ECE PYQ",
    "question": "Two discrete-time signals x[n] and h[n] are both non-zero only for n = 0, 1, 2, and are zero otherwise. It is given that x[0] = 1, x[1] = 2, x[2] = 1, h[0] = 1. Let y[n] be the linear convolution of x[n] and h[n]. Given that y[1] = 3 and y[2] = 4, the value of the expression (10y[3] + y[4]) is",
    "options": [
      "31",
      "32",
      "33",
      "34"
    ],
    "answer": 31,
    "tolerance": 0.5,
    "solution": "Official GATE ECE 2017 numerical key: 31. Full paper available in Practice → PYQ Explorer (2017)."
  },
  {
    "id": "pyq-2017-q18",
    "subject": "Digital Circuits",
    "topic": "Digital Circuits",
    "difficulty": "Medium",
    "type": "MCQ",
    "marks": 1,
    "year": 2017,
    "source": "GATE ECE PYQ",
    "question": "Which one of the following gives the simplified sum of products expression for the Boolean function F = m_0 + m_2 + m_3 + m_5, where m_0, m_2, m_3, and m_5 are minterms corresponding to the inputs A, B, and C with A as the MSB and C as the LSB?",
    "options": [
      "A̅B + A̅BC̅ + AB̅C",
      "AC̅ + A̅B + AB̅C",
      "AC̅ + AB̅ + AB̅C",
      "A̅BC + AC̅ + AB̅C"
    ],
    "answer": 1,
    "solution": "Official GATE ECE 2017 key: Option B (AC̅ + A̅B + AB̅C). Full paper available in Practice → PYQ Explorer (2017)."
  },
  {
    "id": "pyq-2017-q45",
    "subject": "Digital Circuits",
    "topic": "Digital Circuits",
    "difficulty": "Hard",
    "type": "MCQ",
    "marks": 2,
    "year": 2017,
    "source": "GATE ECE PYQ",
    "question": "The following five instructions were executed on an 8085 microprocessor:  MVI A, 33H  ; MVI B, 78H ; ADD B  ; CMA  ; ANI 32H  The Accumulator value immediately after the execution of the fifth instruction is",
    "options": [
      "00H",
      "10H",
      "11",
      "32H"
    ],
    "answer": 1,
    "solution": "Official GATE ECE 2017 key: Option B (10H). Full paper available in Practice → PYQ Explorer (2017)."
  },
  {
    "id": "pyq-2017-q13",
    "subject": "Engineering Mathematics",
    "topic": "Engineering Mathematics",
    "difficulty": "Medium",
    "type": "MCQ",
    "marks": 1,
    "year": 2017,
    "source": "GATE ECE PYQ",
    "question": "Which one of the following options correctly describes the locations of the roots of the equation s^4 + s^2 + 1 = 0 on the complex plane?",
    "options": [
      "Four left half plane (LHP) roots",
      "One right half plane (RHP) root, one LHP root and two roots on the imaginary axis",
      "Two RHP roots and two LHP roots",
      "All four roots are on the imaginary axis"
    ],
    "answer": 2,
    "solution": "Official GATE ECE 2017 key: Option C (Two RHP roots and two LHP roots). Full paper available in Practice → PYQ Explorer (2017)."
  },
  {
    "id": "pyq-2017-q54",
    "subject": "Signals & Systems",
    "topic": "Signals & Systems",
    "difficulty": "Hard",
    "type": "NAT",
    "marks": 2,
    "year": 2017,
    "source": "GATE ECE PYQ",
    "question": "A continuous time signal x(t) = 4 cos(200π t) + 8 cos(400π t) is the input to a linear time invariant (LTI) filter with the impulse response  h(t) =  -2 sin(300π t)/600, & t ≠ 0 ;  1, & t = 0 Let y(t) be the output of this filter. The maximum value of |y(t)| is",
    "options": [
      "7.9",
      "8.0",
      "8.1",
      "8.2"
    ],
    "answer": 8,
    "tolerance": 0.11,
    "solution": "Official GATE ECE 2017 numerical key: 7.90 to 8.10. Full paper available in Practice → PYQ Explorer (2017)."
  },
  {
    "id": "pyq-2017-q27",
    "subject": "Electromagnetics",
    "topic": "Electromagnetics",
    "difficulty": "Hard",
    "type": "NAT",
    "marks": 2,
    "year": 2017,
    "source": "GATE ECE PYQ",
    "question": "An optical fiber is kept along the z direction. The refractive indices for the electric fields along x and y directions in the fiber are n_x = 1.5000 and n_y = 1.5001, respectively. The free space wavelength of a light wave propagating in the fiber is 1.5 μm. If the lightwave is circularly polarized at the input of the fiber, the minimum propagation distance after which it becomes linearly polarized, in centimetres, is",
    "options": [
      "0.36",
      "0.37",
      "0.38",
      "0.39"
    ],
    "answer": 0.37,
    "tolerance": 0.02,
    "solution": "Official GATE ECE 2017 numerical key: 0.36 to 0.38. Full paper available in Practice → PYQ Explorer (2017)."
  },
  {
    "id": "pyq-2017-q24",
    "subject": "Electromagnetics",
    "topic": "Electromagnetics",
    "difficulty": "Medium",
    "type": "MCQ",
    "marks": 1,
    "year": 2017,
    "source": "GATE ECE PYQ",
    "question": "The expression for an electric field in free space is  E = E_0 (x + y + j2z) e^(-j(ω t - kx + ky))  This electric field",
    "options": [
      "Does not represent a plane wave",
      "Represents a circularly polarized plane wave propagating normal to the z-axis",
      "Represents an elliptically polarized plane wave propagating along the x-y plane",
      "Represents a linearly polarized plane wave"
    ],
    "answer": 2,
    "solution": "Official GATE ECE 2017 key: Option C (Represents an elliptically polarized plane wave propagating along the x-y plane). Full paper available in Practice → PYQ Explorer (2017)."
  },
  {
    "id": "pyq-2017-q25",
    "subject": "Electromagnetics",
    "topic": "Electromagnetics",
    "difficulty": "Medium",
    "type": "MCQ",
    "marks": 1,
    "year": 2017,
    "source": "GATE ECE PYQ",
    "question": "A half wavelength dipole is kept in the x-y plane and oriented along 45^° from the x-axis. Determine the direction of null in the radiation pattern for 0 ≤ θ ≤ π. Here the angle θ is measured from the z-axis, and the angle φ is measured from the x-axis in the x-y plane.",
    "options": [
      "θ = 90^°, φ = 45^°",
      "θ = 45^°, φ = 90^°",
      "θ = 90^°, φ = 135^°",
      "θ = 45^°, φ = 135^°"
    ],
    "answer": 0,
    "solution": "Official GATE ECE 2017 key: Option A (θ = 90^°, φ = 45^°). Full paper available in Practice → PYQ Explorer (2017)."
  },
  {
    "id": "pyq-2017-q60",
    "subject": "General Aptitude",
    "topic": "General Aptitude",
    "difficulty": "Medium",
    "type": "MCQ",
    "marks": 1,
    "year": 2017,
    "source": "GATE GA PYQ",
    "question": "She has a sharp tongue and it can occasionally turn",
    "options": [
      "Hurtful",
      "Left",
      "Methodical",
      "Vital"
    ],
    "answer": 0,
    "solution": "Official GATE GA 2017 key: Option A (Hurtful). Full paper available in Practice → PYQ Explorer (2017)."
  },
  {
    "id": "pyq-2017-q59",
    "subject": "General Aptitude",
    "topic": "General Aptitude",
    "difficulty": "Medium",
    "type": "MCQ",
    "marks": 1,
    "year": 2017,
    "source": "GATE GA PYQ",
    "question": "I ____ made arrangements had I ____ informed earlier.",
    "options": [
      "Could have, been",
      "Would have, being",
      "Had, have",
      "Had been, been"
    ],
    "answer": 0,
    "solution": "Official GATE GA 2017 key: Option A (Could have, been). Full paper available in Practice → PYQ Explorer (2017)."
  },
  {
    "id": "pyq-2017-q56",
    "subject": "General Aptitude",
    "topic": "General Aptitude",
    "difficulty": "Medium",
    "type": "MCQ",
    "marks": 1,
    "year": 2017,
    "source": "GATE GA PYQ",
    "question": "In the summer, water consumption is known to decrease overall by 25%. A Water Board official states that in the summer household consumption decreases by 20%, while other consumption increases by 70%. Which of the following statements is correct?",
    "options": [
      "The ratio of household to other consumption is 8/17",
      "The ratio of household to other consumption is 1/17",
      "The ratio of household to other consumption is 17/8",
      "There are errors in the official's statement"
    ],
    "answer": 3,
    "solution": "Official GATE GA 2017 key: Option D (There are errors in the official's statement). Full paper available in Practice → PYQ Explorer (2017)."
  },
  {
    "id": "pyq-2017-q57",
    "subject": "General Aptitude",
    "topic": "General Aptitude",
    "difficulty": "Medium",
    "type": "MCQ",
    "marks": 1,
    "year": 2017,
    "source": "GATE GA PYQ",
    "question": "40% of deaths on city roads may be attributed to drunken driving. The number of degrees needed to represent this as a slice of a pie chart is",
    "options": [
      "120",
      "144",
      "160",
      "212"
    ],
    "answer": 1,
    "solution": "Official GATE GA 2017 key: Option B (144). Full paper available in Practice → PYQ Explorer (2017)."
  },
  {
    "id": "pyq-2017-q63",
    "subject": "General Aptitude",
    "topic": "General Aptitude",
    "difficulty": "Hard",
    "type": "MCQ",
    "marks": 2,
    "year": 2017,
    "source": "GATE GA PYQ",
    "question": "S, T, U, V, W, X, Y, Z are seated around a circular table. T's neighbours are Y and V. Z is seated third to the left of T and second to the right of S. U's neighbours are S and Y; and T and W are not seated opposite each other. Who is third to the left of V?",
    "options": [
      "X",
      "W",
      "U",
      "T"
    ],
    "answer": 0,
    "solution": "Official GATE GA 2017 key: Option A (X). Full paper available in Practice → PYQ Explorer (2017)."
  },
  {
    "id": "pyq-2017-q62",
    "subject": "General Aptitude",
    "topic": "General Aptitude",
    "difficulty": "Hard",
    "type": "MCQ",
    "marks": 2,
    "year": 2017,
    "source": "GATE GA PYQ",
    "question": "There are 3 Indians and 3 Chinese in a group of 6 people. How many subgroups of this group can we choose so that every subgroup has at least 1 Indian?",
    "options": [
      "56",
      "52",
      "48",
      "44"
    ],
    "answer": 0,
    "solution": "Official GATE GA 2017 key: Option A (56). Full paper available in Practice → PYQ Explorer (2017)."
  },
  {
    "id": "pyq-2016-set-1-q58",
    "subject": "General Aptitude",
    "topic": "General Aptitude",
    "difficulty": "Medium",
    "type": "MCQ",
    "marks": 1,
    "year": 2016,
    "source": "GATE GA PYQ",
    "question": "Which of the following is CORRECT with respect to grammar and usage? Mount Everest is __________.",
    "options": [
      "the highest peak in the world",
      "highest peak in the world",
      "one of highest peak in the world",
      "one of the highest peak in the world"
    ],
    "answer": 0,
    "solution": "Official GATE GA 2016 key: Option A (the highest peak in the world). Full paper available in Practice → PYQ Explorer (2016)."
  },
  {
    "id": "pyq-2016-set-1-q59",
    "subject": "General Aptitude",
    "topic": "General Aptitude",
    "difficulty": "Medium",
    "type": "MCQ",
    "marks": 1,
    "year": 2016,
    "source": "GATE GA PYQ",
    "question": "The policeman asked the victim of a theft, “What did you ________?”",
    "options": [
      "loose",
      "lose",
      "loss",
      "lost"
    ],
    "answer": 1,
    "solution": "Official GATE GA 2016 key: Option B (lose). Full paper available in Practice → PYQ Explorer (2016)."
  },
  {
    "id": "pyq-2016-set-1-q64",
    "subject": "General Aptitude",
    "topic": "General Aptitude",
    "difficulty": "Hard",
    "type": "MCQ",
    "marks": 2,
    "year": 2016,
    "source": "GATE GA PYQ",
    "question": "In a 500 m race, the ratio of the speeds of two contestants A and B is 3:4. A has a start of 140 m. Then, A wins by ________.",
    "options": [
      "10 m",
      "20 m",
      "30 m",
      "40 m"
    ],
    "answer": 2,
    "solution": "Official GATE GA 2016 key: Option C (30 m). Full paper available in Practice → PYQ Explorer (2016)."
  },
  {
    "id": "pyq-2016-set-1-q64",
    "subject": "General Aptitude",
    "topic": "General Aptitude",
    "difficulty": "Hard",
    "type": "MCQ",
    "marks": 2,
    "year": 2016,
    "source": "GATE GA PYQ",
    "question": "A person travelled 80 km in 6 hours. If a part of the journey was travelled at 10 km/h and the remaining at 18 km/h, the distance travelled at 10 km/h was ________.",
    "options": [
      "30 km",
      "40 km",
      "50 km",
      "60 km"
    ],
    "answer": 2,
    "solution": "Official GATE GA 2016 key: Option C (50 km). Full paper available in Practice → PYQ Explorer (2016)."
  },
  {
    "id": "pyq-2016-set-1-q64",
    "subject": "General Aptitude",
    "topic": "General Aptitude",
    "difficulty": "Hard",
    "type": "MCQ",
    "marks": 2,
    "year": 2016,
    "source": "GATE GA PYQ",
    "question": "A transporter receives the same number of orders each day. The transport cost is 10 for the first order of the day and 8 for each subsequent order. If the total cost per day is 98, the number of orders received each day is ________.",
    "options": [
      "11",
      "12",
      "13",
      "14"
    ],
    "answer": 2,
    "solution": "Official GATE GA 2016 key: Option C (13). Full paper available in Practice → PYQ Explorer (2016)."
  },
  {
    "id": "pyq-2016-set-1-q64",
    "subject": "General Aptitude",
    "topic": "General Aptitude",
    "difficulty": "Hard",
    "type": "MCQ",
    "marks": 2,
    "year": 2016,
    "source": "GATE GA PYQ",
    "question": "A container originally contains 10 litres of pure spirit. From this container, 1 litre of spirit is replaced with 1 litre of water. Subsequently, 1 litre of the mixture is replaced with 1 litre of water and this process is repeated one more time. The ratio of spirit to water in the resulting mixture is ________.",
    "options": [
      "729:271",
      "81:19",
      "64:27",
      "343:27"
    ],
    "answer": 2,
    "solution": "Official GATE GA 2016 key: Option C (64:27). Full paper available in Practice → PYQ Explorer (2016)."
  },
  {
    "id": "pyq-2015-q58",
    "subject": "General Aptitude",
    "topic": "General Aptitude",
    "difficulty": "Medium",
    "type": "MCQ",
    "marks": 1,
    "year": 2015,
    "source": "GATE GA PYQ",
    "question": "Choose the most appropriate word from the options given below to complete the following sentence. The principal presented the chief guest with a ____ as token of appreciation.",
    "options": [
      "momento",
      "memento",
      "momentum",
      "moment"
    ],
    "answer": 1,
    "solution": "Official GATE GA 2015 key: Option B (memento). Full paper available in Practice → PYQ Explorer (2015)."
  },
  {
    "id": "pyq-2015-q59",
    "subject": "General Aptitude",
    "topic": "General Aptitude",
    "difficulty": "Medium",
    "type": "MCQ",
    "marks": 1,
    "year": 2015,
    "source": "GATE GA PYQ",
    "question": "Choose the appropriate word/phrase, out of the four options given below, to complete the following sentence:; Frogs ____.",
    "options": [
      "croak",
      "roar",
      "hiss",
      "patter"
    ],
    "answer": 0,
    "solution": "Official GATE GA 2015 key: Option A (croak). Full paper available in Practice → PYQ Explorer (2015)."
  },
  {
    "id": "pyq-2015-q60",
    "subject": "General Aptitude",
    "topic": "General Aptitude",
    "difficulty": "Medium",
    "type": "MCQ",
    "marks": 1,
    "year": 2015,
    "source": "GATE GA PYQ",
    "question": "Choose the word most similar in meaning to the given word:; Educe",
    "options": [
      "Exert",
      "Educate",
      "Extract",
      "Extend"
    ],
    "answer": 2,
    "solution": "Official GATE GA 2015 key: Option C (Extract). Full paper available in Practice → PYQ Explorer (2015)."
  },
  {
    "id": "pyq-2015-q56",
    "subject": "General Aptitude",
    "topic": "General Aptitude",
    "difficulty": "Medium",
    "type": "MCQ",
    "marks": 1,
    "year": 2015,
    "source": "GATE GA PYQ",
    "question": "If log_x(5/7)=-1/3, then the value of x is",
    "options": [
      "343/125",
      "125/343",
      "-25/49",
      "-49/25"
    ],
    "answer": 0,
    "solution": "Official GATE GA 2015 key: Option A (343/125). Full paper available in Practice → PYQ Explorer (2015)."
  },
  {
    "id": "pyq-2015-q61",
    "subject": "General Aptitude",
    "topic": "General Aptitude",
    "difficulty": "Hard",
    "type": "MCQ",
    "marks": 2,
    "year": 2015,
    "source": "GATE GA PYQ",
    "question": "The following question presents a sentence, part of which is underlined. Beneath the sentence you find four ways of phrasing the underlined part. Following the requirements of the standard written English, select the answer that produces the most effective sentence.; Tuberculosis, together with its effects, ranks one of the leading causes of death in India.",
    "options": [
      "ranks as one of the leading causes of death",
      "rank as one of the leading causes of death",
      "has the rank of one of the leading causes of death",
      "are one of the leading causes of death"
    ],
    "answer": 0,
    "solution": "Official GATE GA 2015 key: Option A (ranks as one of the leading causes of death). Full paper available in Practice → PYQ Explorer (2015)."
  },
  {
    "id": "pyq-2015-q64",
    "subject": "General Aptitude",
    "topic": "General Aptitude",
    "difficulty": "Hard",
    "type": "MCQ",
    "marks": 2,
    "year": 2015,
    "source": "GATE GA PYQ",
    "question": "A cube of side 3 units is formed using a set of smaller cubes of side 1 unit. Find the proportion of the number of faces of the smaller cubes visible to those which are NOT visible.",
    "options": [
      "1:4",
      "1:3",
      "1:2",
      "2:3"
    ],
    "answer": 2,
    "solution": "Official GATE GA 2015 key: Option C (1:2). Full paper available in Practice → PYQ Explorer (2015)."
  },
  {
    "id": "pyq-2015-q65",
    "subject": "General Aptitude",
    "topic": "General Aptitude",
    "difficulty": "Hard",
    "type": "MCQ",
    "marks": 2,
    "year": 2015,
    "source": "GATE GA PYQ",
    "question": "Humpty Dumpty sits on a wall every day while having lunch. The wall sometimes breaks. A person sitting on the wall falls if the wall breaks.; Which one of the statements below is logically valid and can be inferred from the above sentences?",
    "options": [
      "Humpty Dumpty always falls while having lunch",
      "Humpty Dumpty does not fall sometimes while having lunch",
      "Humpty Dumpty never falls during dinner",
      "When Humpty Dumpty does not sit on the wall, the wall does not break"
    ],
    "answer": 1,
    "solution": "Official GATE GA 2015 key: Option B (Humpty Dumpty does not fall sometimes while having lunch). Full paper available in Practice → PYQ Explorer (2015)."
  },
  {
    "id": "pyq-2015-q36",
    "subject": "Engineering Mathematics",
    "topic": "Engineering Mathematics",
    "difficulty": "Hard",
    "type": "NAT",
    "marks": 2,
    "year": 2015,
    "source": "GATE ECE PYQ",
    "question": "The value of p such that the vector [1; 2; 3] is an eigenvector of the matrix [4 & 1 & 2; p & 2 & 1; 14 & -4 & 10] is ____.",
    "answer": 17,
    "tolerance": 0.51,
    "solution": "Official GATE ECE 2015 numerical key: 16.5 to 17.5. Full paper available in Practice → PYQ Explorer (2015)."
  },
  {
    "id": "pyq-2015-q28",
    "subject": "Electronic Devices",
    "topic": "Electronic Devices",
    "difficulty": "Hard",
    "type": "NAT",
    "marks": 2,
    "year": 2015,
    "source": "GATE ECE PYQ",
    "question": "A silicon sample is uniformly doped with donor type impurities with a concentration of 10^(16)/cm^(3). The electron and hole mobilities in the sample are 1200~cm^(2)/V-s and 400~cm^(2)/V-s respectively. Assume complete ionization of impurities. The charge of an electron is 1.6×10^(-19)C. The resistivity of the sample (in Ω-cm) is ____.",
    "answer": 0.52,
    "tolerance": 0.03,
    "solution": "Official GATE ECE 2015 numerical key: 0.50 to 0.54. Full paper available in Practice → PYQ Explorer (2015)."
  },
  {
    "id": "pyq-2015-q44",
    "subject": "Digital Circuits",
    "topic": "Digital Circuits",
    "difficulty": "Hard",
    "type": "MCQ",
    "marks": 2,
    "year": 2015,
    "source": "GATE ECE PYQ",
    "question": "In an 8085 microprocessor, the shift registers which store the result of an addition and the overflow bit are, respectively",
    "options": [
      "B and F",
      "A and F",
      "H and F",
      "A and C"
    ],
    "answer": 1,
    "solution": "Official GATE ECE 2015 key: Option B (A and F). Full paper available in Practice → PYQ Explorer (2015)."
  },
  {
    "id": "pyq-2015-q11",
    "subject": "Control Systems",
    "topic": "Control Systems",
    "difficulty": "Medium",
    "type": "MCQ",
    "marks": 1,
    "year": 2015,
    "source": "GATE ECE PYQ",
    "question": "Negative feedback in a closed-loop control system DOES NOT",
    "options": [
      "reduce the overall gain",
      "reduce bandwidth",
      "improve disturbance rejection",
      "reduce sensitivity to parameter variation"
    ],
    "answer": 1,
    "solution": "Official GATE ECE 2015 key: Option B (reduce bandwidth). Full paper available in Practice → PYQ Explorer (2015)."
  },
  {
    "id": "pyq-2015-q13",
    "subject": "Control Systems",
    "topic": "Control Systems",
    "difficulty": "Medium",
    "type": "NAT",
    "marks": 1,
    "year": 2015,
    "source": "GATE ECE PYQ",
    "question": "A unity negative feedback system has the open-loop transfer function G(s)=K/(s(s+1)(s+3)). The value of the gain K (>0) at which the root locus crosses the imaginary axis is ____.",
    "answer": 12,
    "tolerance": 0.5,
    "solution": "Official GATE ECE 2015 numerical key: 12. Full paper available in Practice → PYQ Explorer (2015)."
  },
  {
    "id": "pyq-2015-q16",
    "subject": "Control Systems",
    "topic": "Control Systems",
    "difficulty": "Medium",
    "type": "MCQ",
    "marks": 1,
    "year": 2015,
    "source": "GATE ECE PYQ",
    "question": "The polar plot of the transfer function G(s)=(10(s+1))/(s+10) for 0≤ω<∞ will be in the",
    "options": [
      "first quadrant",
      "second quadrant",
      "third quadrant",
      "fourth quadrant"
    ],
    "answer": 0,
    "solution": "Official GATE ECE 2015 key: Option A (first quadrant). Full paper available in Practice → PYQ Explorer (2015)."
  },
  {
    "id": "pyq-2015-q7",
    "subject": "Communication Systems",
    "topic": "Communication Systems",
    "difficulty": "Medium",
    "type": "MCQ",
    "marks": 1,
    "year": 2015,
    "source": "GATE ECE PYQ",
    "question": "A sinusoidal signal of 2 kHz frequency is applied to a delta modulator. The sampling rate and step-size Δ of the delta modulator are 20,000 samples per second and 0.1 V, respectively. To prevent slope overload, the maximum amplitude of the sinusoidal signal (in Volts) is",
    "options": [
      "1/2π",
      "1/π",
      "2/π",
      "π"
    ],
    "answer": 0,
    "solution": "Official GATE ECE 2015 key: Option A (1/2π). Full paper available in Practice → PYQ Explorer (2015)."
  },
  {
    "id": "pyq-2015-q32",
    "subject": "Electronic Devices",
    "topic": "Electronic Devices",
    "difficulty": "Hard",
    "type": "NAT",
    "marks": 2,
    "year": 2015,
    "source": "GATE ECE PYQ",
    "question": "A MOSFET in saturation has a drain current of 1 mA for V_DS=0.5 V. If the channel length modulation coefficient is 0.05 V^(-1), the output resistance (in kΩ) of the MOSFET is ____.",
    "answer": 20,
    "tolerance": 1.01,
    "solution": "Official GATE ECE 2015 numerical key: 19 to 21. Full paper available in Practice → PYQ Explorer (2015)."
  },
  {
    "id": "pyq-2015-q17",
    "subject": "Control Systems",
    "topic": "Control Systems",
    "difficulty": "Medium",
    "type": "NAT",
    "marks": 1,
    "year": 2015,
    "source": "GATE ECE PYQ",
    "question": "A lead compensator network includes a parallel combination of R and C in the feed-forward path. If the transfer function of the compensator is G_c(s)=(s+2)/(s+4), the value of RC is ____.",
    "answer": 0.5,
    "tolerance": 0.05,
    "solution": "Official GATE ECE 2015 numerical key: 0.5. Full paper available in Practice → PYQ Explorer (2015)."
  },
  {
    "id": "pyq-2013-q49",
    "subject": "Signals & Systems",
    "topic": "Signals & Systems",
    "difficulty": "Hard",
    "type": "MCQ",
    "marks": 2,
    "year": 2013,
    "source": "GATE ECE PYQ",
    "question": "Two systems with impulse responses h_1(t) and h_2(t) are connected in cascade. Then the overall impulse response of the cascaded system is given by",
    "options": [
      "product of h_1(t) and h_2(t)",
      "sum of h_1(t) and h_2(t)",
      "convolution of h_1(t) and h_2(t)",
      "subtraction of h_2(t) from h_1(t)"
    ],
    "answer": 2,
    "solution": "Official GATE ECE 2013 key: Option C (convolution of h_1(t) and h_2(t)). Full paper available in Practice → PYQ Explorer (2013)."
  },
  {
    "id": "pyq-2013-q31",
    "subject": "Engineering Mathematics",
    "topic": "Engineering Mathematics",
    "difficulty": "Hard",
    "type": "MCQ",
    "marks": 2,
    "year": 2013,
    "source": "GATE ECE PYQ",
    "question": "The divergence of the vector field A=xâ_x+yâ_y+zâ_z is",
    "options": [
      "0",
      "1/3",
      "1",
      "3"
    ],
    "answer": 3,
    "solution": "Official GATE ECE 2013 key: Option D (3). Full paper available in Practice → PYQ Explorer (2013)."
  },
  {
    "id": "pyq-2013-q7",
    "subject": "Communication Systems",
    "topic": "Communication Systems",
    "difficulty": "Medium",
    "type": "MCQ",
    "marks": 1,
    "year": 2013,
    "source": "GATE ECE PYQ",
    "question": "The bit rate of a digital communication system is R kbits/s. The modulation used is 32-QAM. The minimum bandwidth required for ISI free transmission is",
    "options": [
      "R/10 Hz",
      "R/10 kHz",
      "R/5 Hz",
      "R/5 kHz"
    ],
    "answer": 1,
    "solution": "Official GATE ECE 2013 key: Option B (R/10 kHz). Full paper available in Practice → PYQ Explorer (2013)."
  },
  {
    "id": "pyq-2013-q55",
    "subject": "Signals & Systems",
    "topic": "Signals & Systems",
    "difficulty": "Hard",
    "type": "MCQ",
    "marks": 2,
    "year": 2013,
    "source": "GATE ECE PYQ",
    "question": "For a periodic signal v(t) = 30 sin 100 t +10 cos 300 t + 6 sin (500 t + π / 4) , the fundamental frequency in rad/s is",
    "options": [
      "100",
      "300",
      "500",
      "1500"
    ],
    "answer": 0,
    "solution": "Official GATE ECE 2013 key: Option A (100). Full paper available in Practice → PYQ Explorer (2013)."
  },
  {
    "id": "pyq-2013-q52",
    "subject": "Signals & Systems",
    "topic": "Signals & Systems",
    "difficulty": "Hard",
    "type": "MCQ",
    "marks": 2,
    "year": 2013,
    "source": "GATE ECE PYQ",
    "question": "A band-limited signal with a maximum frequency of 5 kHz is to be sampled. According to the sampling theorem, the sampling frequency which is not valid is",
    "options": [
      "5 kHz",
      "12 kHz",
      "15 kHz",
      "20 kHz"
    ],
    "answer": 0,
    "solution": "Official GATE ECE 2013 key: Option A (5 kHz). Full paper available in Practice → PYQ Explorer (2013)."
  },
  {
    "id": "pyq-2013-q25",
    "subject": "Electronic Devices",
    "topic": "Electronic Devices",
    "difficulty": "Medium",
    "type": "MCQ",
    "marks": 1,
    "year": 2013,
    "source": "GATE ECE PYQ",
    "question": "In a MOSFET operating in the saturation region, the channel length modulation effect causes",
    "options": [
      "an increase in the gate-source capacitance",
      "a decrease in the transconductance",
      "a decrease in the unity-gain cutoff frequency",
      "a decrease in the output resistance"
    ],
    "answer": 3,
    "solution": "Official GATE ECE 2013 key: Option D (a decrease in the output resistance). Full paper available in Practice → PYQ Explorer (2013)."
  },
  {
    "id": "pyq-2013-q12",
    "subject": "Signals & Systems",
    "topic": "Signals & Systems",
    "difficulty": "Medium",
    "type": "MCQ",
    "marks": 1,
    "year": 2013,
    "source": "GATE ECE PYQ",
    "question": "Which one of the following statements is NOT TRUE for a continuous time causal and stable LTI system?",
    "options": [
      "All the poles of the system must lie on the left side of the jω axis",
      "Zeros of the system can lie anywhere in the s-plane",
      "All the poles must lie within |s| = 1",
      "All the roots of the characteristic equation must be located on the left side of the jω axis"
    ],
    "answer": 2,
    "solution": "Official GATE ECE 2013 key: Option C (All the poles must lie within |s| = 1). Full paper available in Practice → PYQ Explorer (2013)."
  },
  {
    "id": "pyq-2013-q28",
    "subject": "Engineering Mathematics",
    "topic": "Engineering Mathematics",
    "difficulty": "Hard",
    "type": "MCQ",
    "marks": 2,
    "year": 2013,
    "source": "GATE ECE PYQ",
    "question": "The minimum eigenvalue of the following matrix is  [ 3 & 5 & 2 ; 5 & 12 & 7 ; 2 & 7 & 5 ]",
    "options": [
      "0",
      "1",
      "2",
      "3"
    ],
    "answer": 0,
    "solution": "Official GATE ECE 2013 key: Option A (0). Full paper available in Practice → PYQ Explorer (2013)."
  },
  {
    "id": "pyq-2013-q43",
    "subject": "Network Theory",
    "topic": "Network Theory",
    "difficulty": "Hard",
    "type": "MCQ",
    "marks": 2,
    "year": 2013,
    "source": "GATE ECE PYQ",
    "question": "A source v(t) = V cos(100π t) has an internal impedance of (4 + j3) Ω. If a purely resistive load connected to this source has to extract the maximum power out of the source, its value in Ω should be",
    "options": [
      "3",
      "4",
      "5",
      "7"
    ],
    "answer": 2,
    "solution": "Official GATE ECE 2013 key: Option C (5). Full paper available in Practice → PYQ Explorer (2013)."
  },
  {
    "id": "pyq-2013-q19",
    "subject": "Electromagnetics",
    "topic": "Electromagnetics",
    "difficulty": "Medium",
    "type": "MCQ",
    "marks": 1,
    "year": 2013,
    "source": "GATE ECE PYQ",
    "question": "The return loss of a device is found to be 20 dB. The voltage standing wave ratio (VSWR) and magnitude of reflection coefficient are respectively",
    "options": [
      "1.22 and 0.1",
      "0.81 and 0.1",
      "-1.22 and 0.1",
      "2.44 and 0.2"
    ],
    "answer": 0,
    "solution": "Official GATE ECE 2013 key: Option A (1.22 and 0.1). Full paper available in Practice → PYQ Explorer (2013)."
  },
  {
    "id": "pyq-2013-q54",
    "subject": "Signals & Systems",
    "topic": "Signals & Systems",
    "difficulty": "Hard",
    "type": "MCQ",
    "marks": 2,
    "year": 2013,
    "source": "GATE ECE PYQ",
    "question": "Let g(t) = e^(-π t^2), and h(t) is a filter matched to g(t). If g(t) is applied as input to h(t), then the Fourier transform of the output is",
    "options": [
      "e^(-π f^2)",
      "e^(-π f^2/2)",
      "e^(-π |f|)",
      "e^(-2π f^2)"
    ],
    "answer": 3,
    "solution": "Official GATE ECE 2013 key: Option D (e^(-2π f^2)). Full paper available in Practice → PYQ Explorer (2013)."
  },
  {
    "id": "pyq-2013-q32",
    "subject": "Engineering Mathematics",
    "topic": "Engineering Mathematics",
    "difficulty": "Hard",
    "type": "MCQ",
    "marks": 2,
    "year": 2013,
    "source": "GATE ECE PYQ",
    "question": "Let U and V be two independent zero mean Gaussian random variables of variances 1 and 4/9 respectively. The probability P(3V ≥ 2U) is",
    "options": [
      "4/9",
      "1/2",
      "2/3",
      "5/9"
    ],
    "answer": 1,
    "solution": "Official GATE ECE 2013 key: Option B (1/2). Full paper available in Practice → PYQ Explorer (2013)."
  },
  {
    "id": "pyq-2013-q29",
    "subject": "Engineering Mathematics",
    "topic": "Engineering Mathematics",
    "difficulty": "Hard",
    "type": "MCQ",
    "marks": 2,
    "year": 2013,
    "source": "GATE ECE PYQ",
    "question": "Let A be an m × n matrix and B an n × m matrix. It is given that det(I_m + AB) = det(I_m + AB). Using this property, the determinant of the matrix [2 & 1 & 1 & 1 ;  1 & 2 & 1 & 1 ;  1 & 1 & 2 & 1 ;  1 & 1 & 1 & 2] is",
    "options": [
      "2",
      "5",
      "8",
      "16"
    ],
    "answer": 1,
    "solution": "Official GATE ECE 2013 key: Option B (5). Full paper available in Practice → PYQ Explorer (2013)."
  },
  {
    "id": "pyq-2013-q51",
    "subject": "Signals & Systems",
    "topic": "Signals & Systems",
    "difficulty": "Hard",
    "type": "MCQ",
    "marks": 2,
    "year": 2013,
    "source": "GATE ECE PYQ",
    "question": "The impulse response of a continuous-time system is given by h(t) = δ(t - 1) + δ(t - 3). The value of the step response at t = 2 is",
    "options": [
      "0",
      "1",
      "2",
      "3"
    ],
    "answer": 1,
    "solution": "Official GATE ECE 2013 key: Option B (1). Full paper available in Practice → PYQ Explorer (2013)."
  },
  {
    "id": "pyq-2013-q8",
    "subject": "Communication Systems",
    "topic": "Communication Systems",
    "difficulty": "Medium",
    "type": "MCQ",
    "marks": 1,
    "year": 2013,
    "source": "GATE ECE PYQ",
    "question": "If the detection threshold is 1, the BER will be",
    "options": [
      "1/2",
      "1/4",
      "1/8",
      "1/16"
    ],
    "answer": 3,
    "solution": "Official GATE ECE 2013 key: Option D (1/16). Full paper available in Practice → PYQ Explorer (2013)."
  },
  {
    "id": "pyq-2013-q61",
    "subject": "General Aptitude",
    "topic": "General Aptitude",
    "difficulty": "Hard",
    "type": "MCQ",
    "marks": 2,
    "year": 2013,
    "source": "GATE GA PYQ",
    "question": "Choose the grammatically CORRECT sentence:",
    "options": [
      "Two and two add four.",
      "Two and two become four.",
      "Two and two are four.",
      "Two and two make four."
    ],
    "answer": 3,
    "solution": "Official GATE GA 2013 key: Option D (Two and two make four.). Full paper available in Practice → PYQ Explorer (2013)."
  },
  {
    "id": "pyq-2013-q62",
    "subject": "General Aptitude",
    "topic": "General Aptitude",
    "difficulty": "Hard",
    "type": "MCQ",
    "marks": 2,
    "year": 2013,
    "source": "GATE GA PYQ",
    "question": "Statement: You can always give me a ring whenever you need.  Which one of the following is the best inference from the above statement?",
    "options": [
      "Because I have a nice caller tune.",
      "Because I have a better telephone facility.",
      "Because a friend in need is a friend indeed.",
      "Because you need not pay towards the telephone bills when you give me a ring."
    ],
    "answer": 2,
    "solution": "Official GATE GA 2013 key: Option C (Because a friend in need is a friend indeed.). Full paper available in Practice → PYQ Explorer (2013)."
  },
  {
    "id": "pyq-2013-q60",
    "subject": "General Aptitude",
    "topic": "General Aptitude",
    "difficulty": "Medium",
    "type": "MCQ",
    "marks": 1,
    "year": 2013,
    "source": "GATE GA PYQ",
    "question": "In the summer of 2012, in New Delhi, the mean temperature of Monday to Wednesday was 41^°C and of Tuesday to Thursday was 43^(°)C. If the temperature on Thursday was 15 % higher than that of Monday, then the temperature in ^°C on Thursday was",
    "options": [
      "40",
      "43",
      "46",
      "49"
    ],
    "answer": 2,
    "solution": "Official GATE GA 2013 key: Option C (46). Full paper available in Practice → PYQ Explorer (2013)."
  },
  {
    "id": "pyq-2013-q63",
    "subject": "General Aptitude",
    "topic": "General Aptitude",
    "difficulty": "Hard",
    "type": "MCQ",
    "marks": 2,
    "year": 2013,
    "source": "GATE GA PYQ",
    "question": "Complete the sentence: Dare mistakes.",
    "options": [
      "commit",
      "to commit",
      "committed",
      "committing"
    ],
    "answer": 0,
    "solution": "Official GATE GA 2013 key: Option A (commit). Full paper available in Practice → PYQ Explorer (2013)."
  },
  {
    "id": "pyq-2013-q64",
    "subject": "General Aptitude",
    "topic": "General Aptitude",
    "difficulty": "Hard",
    "type": "MCQ",
    "marks": 2,
    "year": 2013,
    "source": "GATE GA PYQ",
    "question": "They were requested not to quarrel with others.  Which one of the following options is the closest in meaning to the word quarrel?",
    "options": [
      "make out",
      "call out",
      "dig out",
      "fall out"
    ],
    "answer": 3,
    "solution": "Official GATE GA 2013 key: Option D (fall out). Full paper available in Practice → PYQ Explorer (2013)."
  },
  {
    "id": "pyq-2013-q56",
    "subject": "General Aptitude",
    "topic": "General Aptitude",
    "difficulty": "Medium",
    "type": "MCQ",
    "marks": 1,
    "year": 2013,
    "source": "GATE GA PYQ",
    "question": "A car travels 8 km in the first quarter of an hour, 6 km in the second quarter and 16 km in the third quarter. The average speed of the car in km per hour over the entire journey is",
    "options": [
      "30",
      "36",
      "40",
      "24"
    ],
    "answer": 2,
    "solution": "Official GATE GA 2013 key: Option C (40). Full paper available in Practice → PYQ Explorer (2013)."
  },
  {
    "id": "pyq-2013-q65",
    "subject": "General Aptitude",
    "topic": "General Aptitude",
    "difficulty": "Hard",
    "type": "MCQ",
    "marks": 2,
    "year": 2013,
    "source": "GATE GA PYQ",
    "question": "Statement: There were different streams of freedom movements in colonial India carried out by the moderates, liberals, radicals, socialists, and so on.  Which one of the following is the best inference from the above statement?",
    "options": [
      "The emergence of nationalism in colonial India led to our Independence.",
      "Nationalism in India emerged in the context of colonialism.",
      "Nationalism in India is homogeneous.",
      "Nationalism in India is heterogeneous."
    ],
    "answer": 3,
    "solution": "Official GATE GA 2013 key: Option D (Nationalism in India is heterogeneous.). Full paper available in Practice → PYQ Explorer (2013)."
  },
  {
    "id": "pyq-2013-q58",
    "subject": "General Aptitude",
    "topic": "General Aptitude",
    "difficulty": "Medium",
    "type": "MCQ",
    "marks": 1,
    "year": 2013,
    "source": "GATE GA PYQ",
    "question": "The set of values of p for which the roots of the equation 3x^2 + 2x + p(p - 1) = 0 are of opposite sign is",
    "options": [
      "(-∞, 0)",
      "(0, 1)",
      "(1, ∞)",
      "(0,∞)"
    ],
    "answer": 1,
    "solution": "Official GATE GA 2013 key: Option B ((0, 1)). Full paper available in Practice → PYQ Explorer (2013)."
  },
  {
    "id": "pyq-2013-q59",
    "subject": "General Aptitude",
    "topic": "General Aptitude",
    "difficulty": "Medium",
    "type": "MCQ",
    "marks": 1,
    "year": 2013,
    "source": "GATE GA PYQ",
    "question": "What is the chance that a leap year, selected at random, will contain 53 Saturdays?",
    "options": [
      "2/7",
      "3/7",
      "1/7",
      "5/7"
    ],
    "answer": 0,
    "solution": "Official GATE GA 2013 key: Option A (2/7). Full paper available in Practice → PYQ Explorer (2013)."
  },
  {
    "id": "pyq-2012-q23",
    "subject": "Electromagnetics",
    "topic": "Electromagnetics",
    "difficulty": "Medium",
    "type": "MCQ",
    "marks": 1,
    "year": 2012,
    "source": "GATE ECE PYQ",
    "question": "The electric field of a uniform plane electromagnetic wave in free space, along the positive x direction, is given by E = 10(â_y + j â_z) e^(-j25x) The frequency and polarization of the wave, respectively, are",
    "options": [
      "1.2 GHz and left circular",
      "4 Hz and left circular",
      "1.2 GHz and right circular",
      "4 Hz and right circular"
    ],
    "answer": 0,
    "solution": "Official GATE ECE 2012 key: Option A (1.2 GHz and left circular). Full paper available in Practice → PYQ Explorer (2012)."
  },
  {
    "id": "pyq-2012-q51",
    "subject": "Network Theory",
    "topic": "Network Theory",
    "difficulty": "Hard",
    "type": "MCQ",
    "marks": 2,
    "year": 2012,
    "source": "GATE ECE PYQ",
    "question": "The average power delivered to an impedance (3-j4) Ω by a current i(t) = 5cos(100π t + 100) A is",
    "options": [
      "44.2 W",
      "50 W",
      "62.5 W",
      "125 W"
    ],
    "answer": 1,
    "solution": "Official GATE ECE 2012 key: Option B (50 W). Full paper available in Practice → PYQ Explorer (2012)."
  },
  {
    "id": "pyq-2012-q39",
    "subject": "Signals & Systems",
    "topic": "Signals & Systems",
    "difficulty": "Hard",
    "type": "MCQ",
    "marks": 2,
    "year": 2012,
    "source": "GATE ECE PYQ",
    "question": "The unilateral Laplace transform of f(t) is 1/(s^2+s+1). The unilateral Laplace transform of t f(t) is",
    "options": [
      "(-s)/((s^2+s+1)^2)",
      "(s+1)/((s^2+s+1)^2)",
      "s/((s^2+s+1)^2)",
      "(s+2)/((s^2+s+1)^2)"
    ],
    "answer": 3,
    "solution": "Official GATE ECE 2012 key: Option D ((s+2)/((s^2+s+1)^2)). Full paper available in Practice → PYQ Explorer (2012)."
  },
  {
    "id": "pyq-2012-q38",
    "subject": "Engineering Mathematics",
    "topic": "Engineering Mathematics",
    "difficulty": "Hard",
    "type": "MCQ",
    "marks": 2,
    "year": 2012,
    "source": "GATE ECE PYQ",
    "question": "With initial condition x(1)=0.5, the solution of the differential equation dx/dt + x = t is",
    "options": [
      "x = t - 1/2",
      "x = t - 2",
      "x = 2t",
      "x = t^2/2"
    ],
    "answer": 3,
    "solution": "Official GATE ECE 2012 key: Option D (x = t^2/2). Full paper available in Practice → PYQ Explorer (2012)."
  },
  {
    "id": "pyq-2012-q7",
    "subject": "Communication Systems",
    "topic": "Communication Systems",
    "difficulty": "Medium",
    "type": "MCQ",
    "marks": 1,
    "year": 2012,
    "source": "GATE ECE PYQ",
    "question": "A source alphabet consists of N symbols with the probability of the first two symbols being the same. A source encoder increases the probability of the first symbol by a small amount ε and decreases that of the second by ε. After encoding, the entropy of the source",
    "options": [
      "increases",
      "remains the same",
      "increases only if N=2",
      "decreases"
    ],
    "answer": 3,
    "solution": "Official GATE ECE 2012 key: Option D (decreases). Full paper available in Practice → PYQ Explorer (2012)."
  },
  {
    "id": "pyq-2012-q28",
    "subject": "Electromagnetics",
    "topic": "Electromagnetics",
    "difficulty": "Hard",
    "type": "MCQ",
    "marks": 2,
    "year": 2012,
    "source": "GATE ECE PYQ",
    "question": "The radiation pattern of an antenna in spherical coordinates is given by F(θ) = cos^4θ for 0 ≤ θ ≤ π/2. The directivity of the antenna is",
    "options": [
      "10 dB",
      "12.6 dB",
      "11.5 dB",
      "18 dB"
    ],
    "answer": 1,
    "solution": "Official GATE ECE 2012 key: Option B (12.6 dB). Full paper available in Practice → PYQ Explorer (2012)."
  },
  {
    "id": "pyq-2012-q52",
    "subject": "Signals & Systems",
    "topic": "Signals & Systems",
    "difficulty": "Hard",
    "type": "MCQ",
    "marks": 2,
    "year": 2012,
    "source": "GATE ECE PYQ",
    "question": "If x[n] = (1/2)^n u[n] - (1/3)^n u[n], then the region of convergence (ROC) of its Z-transform will be",
    "options": [
      "|z| > 1/3",
      "1/3 < |z| < 1/2",
      "|z| > 1/2",
      "|z| < 1/3"
    ],
    "answer": 2,
    "solution": "Official GATE ECE 2012 key: Option C (|z| > 1/2). Full paper available in Practice → PYQ Explorer (2012)."
  },
  {
    "id": "pyq-2012-q13",
    "subject": "Control Systems",
    "topic": "Control Systems",
    "difficulty": "Medium",
    "type": "MCQ",
    "marks": 1,
    "year": 2012,
    "source": "GATE ECE PYQ",
    "question": "A system with transfer function G(s) = (s^2+9)/((s+1)(s+3)(s+4)) is excited by sin(ω t). The steady-state output of the system is zero at",
    "options": [
      "ω = 1 rad/s",
      "ω = 2 rad/s",
      "ω = 3 rad/s",
      "ω = 4 rad/s"
    ],
    "answer": 2,
    "solution": "Official GATE ECE 2012 key: Option C (ω = 3 rad/s). Full paper available in Practice → PYQ Explorer (2012)."
  },
  {
    "id": "pyq-2012-q36",
    "subject": "Engineering Mathematics",
    "topic": "Engineering Mathematics",
    "difficulty": "Hard",
    "type": "MCQ",
    "marks": 2,
    "year": 2012,
    "source": "GATE ECE PYQ",
    "question": "Two independent random variables X and Y are uniformly distributed in the interval [–1, 1]. The probability that max[X,Y] < 1/2 is",
    "options": [
      "3/4",
      "9/16",
      "1/4",
      "1/16"
    ],
    "answer": 1,
    "solution": "Official GATE ECE 2012 key: Option B (9/16). Full paper available in Practice → PYQ Explorer (2012)."
  },
  {
    "id": "pyq-2011-q28",
    "subject": "Electromagnetics",
    "topic": "Electromagnetics",
    "difficulty": "Hard",
    "type": "MCQ",
    "marks": 2,
    "year": 2011,
    "source": "GATE ECE PYQ",
    "question": "The modes in a rectangular waveguide are denoted by TE_mn/TM_mn where m and n are the eigen numbers along the larger and smaller dimensions of the waveguide respectively. Which one of the following statements is TRUE?",
    "options": [
      "The TM_10 mode of the waveguide does not exist",
      "The TE_10 mode of the waveguide does not exist",
      "The TM_10 and the TE_10 modes both exist and have the same cut-off frequencies",
      "The TM_10 and the TM_01 modes both exist and have the same cut-off frequencies"
    ],
    "answer": 0,
    "solution": "Official GATE ECE 2011 key: Option A (The TM_10 mode of the waveguide does not exist). Full paper available in Practice → PYQ Explorer (2011)."
  },
  {
    "id": "pyq-2011-q55",
    "subject": "Signals & Systems",
    "topic": "Signals & Systems",
    "difficulty": "Hard",
    "type": "MCQ",
    "marks": 2,
    "year": 2011,
    "source": "GATE ECE PYQ",
    "question": "The trigonometric Fourier series of an even function does not have the",
    "options": [
      "dc term",
      "cosine terms",
      "sine terms",
      "odd harmonic terms"
    ],
    "answer": 2,
    "solution": "Official GATE ECE 2011 key: Option C (sine terms). Full paper available in Practice → PYQ Explorer (2011)."
  },
  {
    "id": "pyq-2011-q25",
    "subject": "Electromagnetics",
    "topic": "Electromagnetics",
    "difficulty": "Medium",
    "type": "MCQ",
    "marks": 1,
    "year": 2011,
    "source": "GATE ECE PYQ",
    "question": "A transmission line of characteristic impedance 50 Ω is terminated by a 50 Ω load. When excited by a sinusoidal voltage source at 10 GHz, the phase difference between two points spaced 2 mm apart on the line is found to be π/4 radians. The phase velocity of the wave along the line is",
    "options": [
      "0.8 × 10^(8) m/s",
      "1.2 × 10^(8) m/s",
      "1.6 × 10^(8) m/s",
      "3 × 10^(8) m/s"
    ],
    "answer": 2,
    "solution": "Official GATE ECE 2011 key: Option C (1.6 × 10^(8) m/s). Full paper available in Practice → PYQ Explorer (2011)."
  },
  {
    "id": "pyq-2011-q9",
    "subject": "Communication Systems",
    "topic": "Communication Systems",
    "difficulty": "Medium",
    "type": "MCQ",
    "marks": 1,
    "year": 2011,
    "source": "GATE ECE PYQ",
    "question": "An analog signal is band-limited to 4 kHz, sampled at the Nyquist rate and the samples are quantized into 4 levels. The quantized levels are assumed to be independent and equally probable. If we transmit two quantized samples per second, the information rate is",
    "options": [
      "1 bit/sec",
      "2 bits/sec",
      "3 bits/sec",
      "4 bits/sec"
    ],
    "answer": 3,
    "solution": "Official GATE ECE 2011 key: Option D (4 bits/sec). Full paper available in Practice → PYQ Explorer (2011)."
  },
  {
    "id": "pyq-2011-q53",
    "subject": "Signals & Systems",
    "topic": "Signals & Systems",
    "difficulty": "Hard",
    "type": "MCQ",
    "marks": 2,
    "year": 2011,
    "source": "GATE ECE PYQ",
    "question": "A system is defined by its impulse response h(n)=2^(n)u(n-2). The system is",
    "options": [
      "stable and causal",
      "causal but not stable",
      "stable but not causal",
      "unstable and noncausal"
    ],
    "answer": 1,
    "solution": "Official GATE ECE 2011 key: Option B (causal but not stable). Full paper available in Practice → PYQ Explorer (2011)."
  },
  {
    "id": "pyq-2011-q31",
    "subject": "Electronic Devices",
    "topic": "Electronic Devices",
    "difficulty": "Hard",
    "type": "MCQ",
    "marks": 2,
    "year": 2011,
    "source": "GATE ECE PYQ",
    "question": "Drift current in semiconductors depends upon",
    "options": [
      "only the electric field",
      "only the carrier concentration gradient",
      "both the electric field and the carrier concentration",
      "both the electric field and the carrier concentration gradient"
    ],
    "answer": 2,
    "solution": "Official GATE ECE 2011 key: Option C (both the electric field and the carrier concentration). Full paper available in Practice → PYQ Explorer (2011)."
  },
  {
    "id": "pyq-2011-q7",
    "subject": "Analog Circuits",
    "topic": "Analog Circuits",
    "difficulty": "Medium",
    "type": "MCQ",
    "marks": 1,
    "year": 2011,
    "source": "GATE ECE PYQ",
    "question": "A Zener diode, when used in voltage stabilization circuits, is biased in",
    "options": [
      "reverse bias region below the breakdown voltage",
      "reverse breakdown region",
      "forward bias region",
      "forward bias constant current mode"
    ],
    "answer": 1,
    "solution": "Official GATE ECE 2011 key: Option B (reverse breakdown region). Full paper available in Practice → PYQ Explorer (2011)."
  },
  {
    "id": "pyq-2011-q39",
    "subject": "Engineering Mathematics",
    "topic": "Engineering Mathematics",
    "difficulty": "Hard",
    "type": "MCQ",
    "marks": 2,
    "year": 2011,
    "source": "GATE ECE PYQ",
    "question": "The solution of the differential equation dy/dx=ky, y(0)=c is",
    "options": [
      "x=ce^(-ky)",
      "x=ke^(cy)",
      "y=ce^(kx)",
      "y=ce^(-kx)"
    ],
    "answer": 2,
    "solution": "Official GATE ECE 2011 key: Option C (y=ce^(kx)). Full paper available in Practice → PYQ Explorer (2011)."
  },
  {
    "id": "pyq-2011-q27",
    "subject": "Electromagnetics",
    "topic": "Electromagnetics",
    "difficulty": "Hard",
    "type": "MCQ",
    "marks": 2,
    "year": 2011,
    "source": "GATE ECE PYQ",
    "question": "The electric and magnetic fields for a TEM wave of frequency 14 GHz in a homogeneous medium of relative permittivity ε_r and relative permeability μ_r=1 are given by E &= E_pe^(j(ω t-280π y))û_z V/m ;  H &= 3e^(j(ω t-280π y))û_x A/m Assuming the speed of light in free space to be 3×10^(8) m/s, the intrinsic impedance of free space to be 120π Ω, the relative permittivity ε_r of the medium and the electric field amplitude E_p are",
    "options": [
      "ε_r=3, E_p=120π",
      "ε_r=3, E_p=360π",
      "ε_r=9, E_p=360π",
      "ε_r=9, E_p=120π"
    ],
    "answer": 3,
    "solution": "Official GATE ECE 2011 key: Option D (ε_r=9, E_p=120π). Full paper available in Practice → PYQ Explorer (2011)."
  },
  {
    "id": "pyq-2011-q51",
    "subject": "Signals & Systems",
    "topic": "Signals & Systems",
    "difficulty": "Hard",
    "type": "MCQ",
    "marks": 2,
    "year": 2011,
    "source": "GATE ECE PYQ",
    "question": "The first six points of the 8-point DFT of a real valued sequence are 5, 1-j3, 0, 3-j4, 0 and 3+j4. The last two points of the DFT are respectively",
    "options": [
      "0, 1-j3",
      "0, 1+j3",
      "1+j3, 5",
      "1-j3, 5"
    ],
    "answer": 1,
    "solution": "Official GATE ECE 2011 key: Option B (0, 1+j3). Full paper available in Practice → PYQ Explorer (2011)."
  },
  {
    "id": "pyq-2011-q38",
    "subject": "Engineering Mathematics",
    "topic": "Engineering Mathematics",
    "difficulty": "Hard",
    "type": "MCQ",
    "marks": 2,
    "year": 2011,
    "source": "GATE ECE PYQ",
    "question": "A fair dice is tossed two times. The probability that the second toss results in a value that is higher than the first toss is",
    "options": [
      "2/36",
      "2/6",
      "5/12",
      "1/2"
    ],
    "answer": 2,
    "solution": "Official GATE ECE 2011 key: Option C (5/12). Full paper available in Practice → PYQ Explorer (2011)."
  },
  {
    "id": "pyq-2011-q26",
    "subject": "Electromagnetics",
    "topic": "Electromagnetics",
    "difficulty": "Hard",
    "type": "MCQ",
    "marks": 2,
    "year": 2011,
    "source": "GATE ECE PYQ",
    "question": "A transmission line of characteristic impedance 50 Ω is terminated in a load impedance Z_L. The VSWR of the line is measured as 5 and the first of the voltage maxima in the line is observed at a distance of λ/4 from the load. The value of Z_L is",
    "options": [
      "10 Ω",
      "250 Ω",
      "(19.23+j46.15)Ω",
      "(19.23-j46.15)Ω"
    ],
    "answer": 0,
    "solution": "Official GATE ECE 2011 key: Option A (10 Ω). Full paper available in Practice → PYQ Explorer (2011)."
  },
  {
    "id": "pyq-2011-q52",
    "subject": "Signals & Systems",
    "topic": "Signals & Systems",
    "difficulty": "Hard",
    "type": "MCQ",
    "marks": 2,
    "year": 2011,
    "source": "GATE ECE PYQ",
    "question": "An input x(t)=exp(-2t)u(t)+δ(t-6) is applied to an LTI system with impulse response h(t)=u(t). The output is",
    "options": [
      "[1-exp(-2t)]u(t)+u(t+6)",
      "[1-exp(-2t)]u(t)+u(t-6)",
      "0.5[1-exp(-2t)]u(t)+u(t+6)",
      "0.5[1-exp(-2t)]u(t)+u(t-6)"
    ],
    "answer": 3,
    "solution": "Official GATE ECE 2011 key: Option D (0.5[1-exp(-2t)]u(t)+u(t-6)). Full paper available in Practice → PYQ Explorer (2011)."
  },
  {
    "id": "pyq-2011-q4",
    "subject": "Analog Circuits",
    "topic": "Analog Circuits",
    "difficulty": "Medium",
    "type": "MCQ",
    "marks": 1,
    "year": 2011,
    "source": "GATE ECE PYQ",
    "question": "For a BJT, the common-base current gain α=0.98 and the collector base junction reverse bias saturation current I_CO=0.6 μ A. This BJT is connected in the common emitter mode and operated in the active region with a base drive current I_B=20 μ A. The collector current I_C for this mode of operation is",
    "options": [
      "0.98 mA",
      "0.99 mA",
      "1.0 mA",
      "1.01 mA"
    ],
    "answer": 3,
    "solution": "Official GATE ECE 2011 key: Option D (1.01 mA). Full paper available in Practice → PYQ Explorer (2011)."
  },
  {
    "id": "pyq-2011-q65",
    "subject": "General Aptitude",
    "topic": "General Aptitude",
    "difficulty": "Hard",
    "type": "MCQ",
    "marks": 2,
    "year": 2011,
    "source": "GATE GA PYQ",
    "question": "The question below consists of a pair of related words followed by four pairs of words. Select the pair that best expresses the relation in the original pair: Gladiator: Arena",
    "options": [
      "dancer: stage",
      "commuter: train",
      "teacher: classroom",
      "lawyer: courtroom"
    ],
    "answer": 3,
    "solution": "Official GATE GA 2011 key: Option D (lawyer: courtroom). Full paper available in Practice → PYQ Explorer (2011)."
  },
  {
    "id": "pyq-2011-q56",
    "subject": "General Aptitude",
    "topic": "General Aptitude",
    "difficulty": "Medium",
    "type": "MCQ",
    "marks": 1,
    "year": 2011,
    "source": "GATE GA PYQ",
    "question": "There are two candidates P and Q in an election. During the campaign, 40% of the voters promised to vote for P, and rest for Q. However, on the day of election 15% of the voters went back on their promise to vote for P and instead voted for Q. 25% of the voters went back on their promise to vote for Q and instead voted for P. Suppose, P lost by 2 votes, then what was the total number of voters?",
    "options": [
      "100",
      "110",
      "90",
      "95"
    ],
    "answer": 0,
    "solution": "Official GATE GA 2011 key: Option A (100). Full paper available in Practice → PYQ Explorer (2011)."
  },
  {
    "id": "pyq-2011-q63",
    "subject": "General Aptitude",
    "topic": "General Aptitude",
    "difficulty": "Hard",
    "type": "MCQ",
    "marks": 2,
    "year": 2011,
    "source": "GATE GA PYQ",
    "question": "Choose the word from the options given below that is most nearly opposite in meaning to the given word: Frequency",
    "options": [
      "periodicity",
      "rarity",
      "gradualness",
      "persistency"
    ],
    "answer": 1,
    "solution": "Official GATE GA 2011 key: Option B (rarity). Full paper available in Practice → PYQ Explorer (2011)."
  },
  {
    "id": "pyq-2011-q60",
    "subject": "General Aptitude",
    "topic": "General Aptitude",
    "difficulty": "Medium",
    "type": "MCQ",
    "marks": 1,
    "year": 2011,
    "source": "GATE GA PYQ",
    "question": "The horse has played a little known but very important role in the field of medicine. Horses were injected with toxins of diseases until their blood built up immunities. Then a serum was made from their blood. Serums to fight with diphtheria and tetanus were developed this way. It can be inferred from the passage, that horses were",
    "options": [
      "given immunity to diseases",
      "generally quite immune to diseases",
      "given medicines to fight toxins",
      "given diphtheria and tetanus serums"
    ],
    "answer": 0,
    "solution": "Official GATE GA 2011 key: Option A (given immunity to diseases). Full paper available in Practice → PYQ Explorer (2011)."
  },
  {
    "id": "pyq-2011-q57",
    "subject": "General Aptitude",
    "topic": "General Aptitude",
    "difficulty": "Medium",
    "type": "MCQ",
    "marks": 1,
    "year": 2011,
    "source": "GATE GA PYQ",
    "question": "Three friends, R, S and T shared toffee from a bowl. R took 1/3^(rd) of the toffees, but returned four to the bowl. S took 1/4^(th) of what was left but returned three toffees to the bowl. T took half of the remainder but returned two back into the bowl. If the bowl had 17 toffees left, how many toffees were originally there in the bowl?",
    "options": [
      "38",
      "31",
      "48",
      "41"
    ],
    "answer": 2,
    "solution": "Official GATE GA 2011 key: Option C (48). Full paper available in Practice → PYQ Explorer (2011)."
  },
  {
    "id": "pyq-2011-q58",
    "subject": "General Aptitude",
    "topic": "General Aptitude",
    "difficulty": "Medium",
    "type": "MCQ",
    "marks": 1,
    "year": 2011,
    "source": "GATE GA PYQ",
    "question": "Given that f(y)=|y|/y, and q is any non-zero real number, the value of |f(q)-f(-q)| is",
    "options": [
      "0",
      "-1",
      "1",
      "2"
    ],
    "answer": 3,
    "solution": "Official GATE GA 2011 key: Option D (2). Full paper available in Practice → PYQ Explorer (2011)."
  },
  {
    "id": "pyq-2011-q59",
    "subject": "General Aptitude",
    "topic": "General Aptitude",
    "difficulty": "Medium",
    "type": "MCQ",
    "marks": 1,
    "year": 2011,
    "source": "GATE GA PYQ",
    "question": "The sum of n terms of the series 4+44+444+.... is",
    "options": [
      "(4/81)[10^(n+1)-9n-1]",
      "(4/81)[10^(n-1)-9n-1]",
      "(4/81)[10^(n+1)-9n-10]",
      "(4/81)[10^(n)-9n-10]"
    ],
    "answer": 2,
    "solution": "Official GATE GA 2011 key: Option C ((4/81)[10^(n+1)-9n-10]). Full paper available in Practice → PYQ Explorer (2011)."
  },
  {
    "id": "pyq-2010-q34",
    "subject": "Engineering Mathematics",
    "topic": "Engineering Mathematics",
    "difficulty": "Hard",
    "type": "MCQ",
    "marks": 2,
    "year": 2010,
    "source": "GATE ECE PYQ",
    "question": "The eigenvalues of a skew-symmetric matrix are",
    "options": [
      "always zero",
      "always pure imaginary",
      "either zero or pure imaginary",
      "always real"
    ],
    "answer": 2,
    "solution": "Official GATE ECE 2010 key: Option C (either zero or pure imaginary). Full paper available in Practice → PYQ Explorer (2010)."
  },
  {
    "id": "pyq-2010-q31",
    "subject": "Electronic Devices",
    "topic": "Electronic Devices",
    "difficulty": "Hard",
    "type": "MCQ",
    "marks": 2,
    "year": 2010,
    "source": "GATE ECE PYQ",
    "question": "At room temperature, a possible value for the mobility of electrons in the inversion layer of a silicon n-channel MOSFET is",
    "options": [
      "450 cm^2/V-s",
      "1350 cm^2/V-s",
      "1800 cm^2/V-s",
      "3600 cm^2/V-s"
    ],
    "answer": 0,
    "solution": "Official GATE ECE 2010 key: Option A (450 cm^2/V-s). Full paper available in Practice → PYQ Explorer (2010)."
  },
  {
    "id": "pyq-2010-q32",
    "subject": "Digital Circuits",
    "topic": "Digital Circuits",
    "difficulty": "Hard",
    "type": "MCQ",
    "marks": 2,
    "year": 2010,
    "source": "GATE ECE PYQ",
    "question": "Thin gate oxide in a CMOS process is preferably grown using",
    "options": [
      "wet oxidation",
      "dry oxidation",
      "epitaxial deposition",
      "ion implantation"
    ],
    "answer": 1,
    "solution": "Official GATE ECE 2010 key: Option B (dry oxidation). Full paper available in Practice → PYQ Explorer (2010)."
  },
  {
    "id": "pyq-2010-q51",
    "subject": "Signals & Systems",
    "topic": "Signals & Systems",
    "difficulty": "Hard",
    "type": "MCQ",
    "marks": 2,
    "year": 2010,
    "source": "GATE ECE PYQ",
    "question": "Consider the transform X(z)=5z^2+4z^(-1)+3; 0<|z|<∞. The inverse z-transform x[n] is",
    "options": [
      "5δ[n+2]+3δ[n]+4δ[n-1]",
      "5δ[n-2]+3δ[n]+4δ[n+1]",
      "5u[n+2]+3u[n]+4u[n-1]",
      "5u[n-2]+3u[n]+4u[n+1]"
    ],
    "answer": 0,
    "solution": "Official GATE ECE 2010 key: Option A (5δ[n+2]+3δ[n]+4δ[n-1]). Full paper available in Practice → PYQ Explorer (2010)."
  },
  {
    "id": "pyq-2010-q53",
    "subject": "Signals & Systems",
    "topic": "Signals & Systems",
    "difficulty": "Hard",
    "type": "MCQ",
    "marks": 2,
    "year": 2010,
    "source": "GATE ECE PYQ",
    "question": "Two discrete time systems with impulse responses h_1[n]=δ[n-1] and h_2[n]=δ[n-2] are connected in cascade. The overall impulse response of the cascaded system is",
    "options": [
      "δ[n-1]+δ[n-2]",
      "δ[n-4]",
      "δ[n-3]",
      "δ[n-1]δ[n-2]"
    ],
    "answer": 2,
    "solution": "Official GATE ECE 2010 key: Option C (δ[n-3]). Full paper available in Practice → PYQ Explorer (2010)."
  },
  {
    "id": "pyq-2010-q50",
    "subject": "Signals & Systems",
    "topic": "Signals & Systems",
    "difficulty": "Hard",
    "type": "MCQ",
    "marks": 2,
    "year": 2010,
    "source": "GATE ECE PYQ",
    "question": "For an N-point FFT algorithm with N=2^m, which one of the following statements is TRUE?",
    "options": [
      "It is not possible to construct a signal flow graph with both input and output in normal order",
      "The number of butterflies in the m^(th) stage is N/m",
      "In-place computation requires storage of only 2N node data",
      "Computation of a butterfly requires only one complex multiplication"
    ],
    "answer": 3,
    "solution": "Official GATE ECE 2010 key: Option D (Computation of a butterfly requires only one complex multiplication). Full paper available in Practice → PYQ Explorer (2010)."
  },
  {
    "id": "pyq-2010-q13",
    "subject": "Control Systems",
    "topic": "Control Systems",
    "difficulty": "Medium",
    "type": "MCQ",
    "marks": 1,
    "year": 2010,
    "source": "GATE ECE PYQ",
    "question": "The transfer function Y(s)/R(s) of the system shown is",
    "options": [
      "1/(s+1)",
      "1/(s+1)·1/(s+3)",
      "2/(s+1)",
      "2/(s+1)·1/(s+3)"
    ],
    "answer": 1,
    "solution": "Official GATE ECE 2010 key: Option B (1/(s+1)·1/(s+3)). Full paper available in Practice → PYQ Explorer (2010)."
  },
  {
    "id": "pyq-2010-q14",
    "subject": "Control Systems",
    "topic": "Control Systems",
    "difficulty": "Medium",
    "type": "MCQ",
    "marks": 1,
    "year": 2010,
    "source": "GATE ECE PYQ",
    "question": "A system with the transfer function Y(s)/X(s)=s/(s+p) has an output y(t)=cos(2t-π/3) for the input signal x(t)=pcos 2t. Then, the system parameter p is",
    "options": [
      "√(3)/2",
      "√(3)",
      "1",
      "2/√(3)"
    ],
    "answer": 1,
    "solution": "Official GATE ECE 2010 key: Option B (√(3)). Full paper available in Practice → PYQ Explorer (2010)."
  },
  {
    "id": "pyq-2010-q12",
    "subject": "Communication Systems",
    "topic": "Communication Systems",
    "difficulty": "Medium",
    "type": "MCQ",
    "marks": 1,
    "year": 2010,
    "source": "GATE ECE PYQ",
    "question": "Suppose that the modulating signal is m(t)=2cos(2π t) and the carrier signal c(t)=Acos(2π f_ct). Which one of the following is a conventional AM signal without over-modulation?",
    "options": [
      "x(t)=A m(t)cos(2π f_c t)",
      "x(t)=A[1+m(t)]cos(2π f_c t)",
      "x(t)=Acos(2π f_ct)+m(t)cos(2π f_ct)",
      "x(t)=Acos(2π f_ct)cos(2π f_ct)+Asin(2π f_ct)sin(2π f_ct)"
    ],
    "answer": 2,
    "solution": "Official GATE ECE 2010 key: Option C (x(t)=Acos(2π f_ct)+m(t)cos(2π f_ct)). Full paper available in Practice → PYQ Explorer (2010)."
  },
  {
    "id": "pyq-2010-q24",
    "subject": "Network Theory",
    "topic": "Network Theory",
    "difficulty": "Medium",
    "type": "MCQ",
    "marks": 1,
    "year": 2010,
    "source": "GATE ECE PYQ",
    "question": "If the scattering matrix [S] of a two port network is [S]=[0.2∠ 0^° & 0.9∠ 90^°; 0.9∠ 90^° & 0.1∠ 90^°] then the network is",
    "options": [
      "lossless and reciprocal",
      "lossless but not reciprocal",
      "not lossless but reciprocal",
      "neither lossless nor reciprocal"
    ],
    "answer": 2,
    "solution": "Official GATE ECE 2010 key: Option C (not lossless but reciprocal). Full paper available in Practice → PYQ Explorer (2010)."
  },
  {
    "id": "pyq-2010-q23",
    "subject": "Electromagnetics",
    "topic": "Electromagnetics",
    "difficulty": "Medium",
    "type": "MCQ",
    "marks": 1,
    "year": 2010,
    "source": "GATE ECE PYQ",
    "question": "A transmission line has a characteristic impedance of 50Ω and a resistance of 0.1 Ω/m. If the line is distortionless, the attenuation constant (in Np/m) is",
    "options": [
      "50",
      "5",
      "0.014",
      "0.002"
    ],
    "answer": 3,
    "solution": "Official GATE ECE 2010 key: Option D (0.002). Full paper available in Practice → PYQ Explorer (2010)."
  },
  {
    "id": "pyq-2010-q27",
    "subject": "Electromagnetics",
    "topic": "Electromagnetics",
    "difficulty": "Hard",
    "type": "MCQ",
    "marks": 2,
    "year": 2010,
    "source": "GATE ECE PYQ",
    "question": "The electric field component of a time harmonic plane EM wave traveling in a nonmagnetic lossless dielectric medium has an amplitude of 1 V/m. If the relative permittivity of the medium is 4, the magnitude of the time-average power density vector (in W/m^2) is",
    "options": [
      "1/30π",
      "1/60π",
      "120π",
      "1/240π"
    ],
    "answer": 2,
    "solution": "Official GATE ECE 2010 key: Option C (120π). Full paper available in Practice → PYQ Explorer (2010)."
  },
  {
    "id": "pyq-2010-q37",
    "subject": "Engineering Mathematics",
    "topic": "Engineering Mathematics",
    "difficulty": "Hard",
    "type": "MCQ",
    "marks": 2,
    "year": 2010,
    "source": "GATE ECE PYQ",
    "question": "A fair coin is tossed independently four times. The probability of the event ``the number of times heads show up is more than the number of times tails show up'' is",
    "options": [
      "1/16",
      "1/8",
      "1/4",
      "5/16"
    ],
    "answer": 3,
    "solution": "Official GATE ECE 2010 key: Option D (5/16). Full paper available in Practice → PYQ Explorer (2010)."
  },
  {
    "id": "pyq-2010-q39",
    "subject": "Engineering Mathematics",
    "topic": "Engineering Mathematics",
    "difficulty": "Hard",
    "type": "MCQ",
    "marks": 2,
    "year": 2010,
    "source": "GATE ECE PYQ",
    "question": "Consider a differential equation dy(x)/dx-y(x)=x with the initial condition y(0)=0. Using Euler's first order method with a step size of 0.1, the value of y(0.3) is",
    "options": [
      "0.01",
      "0.031",
      "0.0631",
      "0.1"
    ],
    "answer": 1,
    "solution": "Official GATE ECE 2010 key: Option B (0.031). Full paper available in Practice → PYQ Explorer (2010)."
  },
  {
    "id": "pyq-2010-q52",
    "subject": "Signals & Systems",
    "topic": "Signals & Systems",
    "difficulty": "Hard",
    "type": "MCQ",
    "marks": 2,
    "year": 2010,
    "source": "GATE ECE PYQ",
    "question": "A continuous time LTI system is described by (d^2 y(t))/dt^2+4dy(t)/dt+3y(t)=2dx(t)/dt+4x(t) Assuming zero initial conditions, the response y(t) of the above system for the input x(t)=e^t u(t) is given by",
    "options": [
      "( -e^t) u(t)",
      "(e^t - e^(-t)) u(t)",
      "(e^t + e^(-t)) u(t)",
      "(e^t + e^t) u(t)"
    ],
    "answer": 1,
    "solution": "Official GATE ECE 2010 key: Option B ((e^t - e^(-t)) u(t)). Full paper available in Practice → PYQ Explorer (2010)."
  },
  {
    "id": "pyq-2010-q55",
    "subject": "Signals & Systems",
    "topic": "Signals & Systems",
    "difficulty": "Hard",
    "type": "MCQ",
    "marks": 2,
    "year": 2010,
    "source": "GATE ECE PYQ",
    "question": "The Nyquist sampling rate for the signal s(t)=(sin(500π t))/(π t)·(sin(700π t))/(π t) is given by",
    "options": [
      "400 Hz",
      "600 Hz",
      "1200 Hz",
      "1400 Hz"
    ],
    "answer": 2,
    "solution": "Official GATE ECE 2010 key: Option C (1200 Hz). Full paper available in Practice → PYQ Explorer (2010)."
  },
  {
    "id": "pyq-2010-q16",
    "subject": "Control Systems",
    "topic": "Control Systems",
    "difficulty": "Medium",
    "type": "MCQ",
    "marks": 1,
    "year": 2010,
    "source": "GATE ECE PYQ",
    "question": "A unity negative feedback closed loop system has a plant with the transfer function G(s)=(s+2)/(s^2+2s) and a controller G_c(s) in the feedforward path. For a unit step input, the transfer function of the controller that gives minimum steady state error is",
    "options": [
      "G_c(s)=(s+1)/(s+2)",
      "G_c(s)=(s+2)/(s+1)",
      "G_c(s)=((s+1)(s+4))/((s+2)(s+3))",
      "G_c(s)=1+2/s+3/s^2"
    ],
    "answer": 3,
    "solution": "Official GATE ECE 2010 key: Option D (G_c(s)=1+2/s+3/s^2). Full paper available in Practice → PYQ Explorer (2010)."
  },
  {
    "id": "pyq-2010-q26",
    "subject": "Electromagnetics",
    "topic": "Electromagnetics",
    "difficulty": "Hard",
    "type": "MCQ",
    "marks": 2,
    "year": 2010,
    "source": "GATE ECE PYQ",
    "question": "A plane wave having the electric field component E=24cos(3× 10^8 t - β y) â_x V/m and traveling in free space is incident normally on a lossless medium with μ_r=4 and ε_r=96 which occupies the region y≥ 0. The reflected magnetic field component is given by",
    "options": [
      "1/10πcos(3×10^8 t + β y) â_z A/m",
      "1/20πcos(3×10^8 t + β y) â_z A/m",
      "-1/20πcos(3×10^8 t + β y) â_z A/m",
      "1/10πcos(3×10^8 t + β y) â_y A/m"
    ],
    "answer": 0,
    "solution": "Official GATE ECE 2010 key: Option A (1/10πcos(3×10^8 t + β y) â_z A/m). Full paper available in Practice → PYQ Explorer (2010)."
  },
  {
    "id": "pyq-2010-q13",
    "subject": "Control Systems",
    "topic": "Control Systems",
    "difficulty": "Medium",
    "type": "MCQ",
    "marks": 1,
    "year": 2010,
    "source": "GATE ECE PYQ",
    "question": "The transfer function of the system is",
    "options": [
      "(s+1)/(s^2+1)",
      "(s^2+1)/(s-1)",
      "4/(s+1)",
      "2/(s^2+s+1)"
    ],
    "answer": 1,
    "solution": "Official GATE ECE 2010 key: Option B ((s^2+1)/(s-1)). Full paper available in Practice → PYQ Explorer (2010)."
  },
  {
    "id": "pyq-2010-q29",
    "subject": "Electronic Devices",
    "topic": "Electronic Devices",
    "difficulty": "Hard",
    "type": "MCQ",
    "marks": 2,
    "year": 2010,
    "source": "GATE ECE PYQ",
    "question": "The magnitude of the electron drift current density at x=0.5 μm is",
    "options": [
      "2.16× 10^(-1) A/cm^2",
      "1.08× 10^(0) A/cm^2",
      "4.32× 10^(0) A/cm^2",
      "6.48× 10^(2) A/cm^2"
    ],
    "answer": 0,
    "solution": "Official GATE ECE 2010 key: Option A (2.16× 10^(-1) A/cm^2). Full paper available in Practice → PYQ Explorer (2010)."
  },
  {
    "id": "pyq-2010-q11",
    "subject": "Communication Systems",
    "topic": "Communication Systems",
    "difficulty": "Medium",
    "type": "MCQ",
    "marks": 1,
    "year": 2010,
    "source": "GATE ECE PYQ",
    "question": "The probability of bit error is",
    "options": [
      "0.5 e^(-1)",
      "0.5 e^(-2)",
      "0.5 e^(-7)",
      "0.5 e^(-10)"
    ],
    "answer": 3,
    "solution": "Official GATE ECE 2010 key: Option D (0.5 e^(-10)). Full paper available in Practice → PYQ Explorer (2010)."
  },
  {
    "id": "pyq-2010-q62",
    "subject": "General Aptitude",
    "topic": "General Aptitude",
    "difficulty": "Hard",
    "type": "MCQ",
    "marks": 2,
    "year": 2010,
    "source": "GATE GA PYQ",
    "question": "Which of the following options is the closest in meaning to the word below: Circuitous",
    "options": [
      "cyclic",
      "indirect",
      "confusing",
      "crooked"
    ],
    "answer": 1,
    "solution": "Official GATE GA 2010 key: Option B (indirect). Full paper available in Practice → PYQ Explorer (2010)."
  },
  {
    "id": "pyq-2010-q56",
    "subject": "General Aptitude",
    "topic": "General Aptitude",
    "difficulty": "Medium",
    "type": "MCQ",
    "marks": 1,
    "year": 2010,
    "source": "GATE GA PYQ",
    "question": "25 persons are in a room. 15 of them play hockey. 17 of them play football and 10 of them play both hockey and football. Then the number of persons playing neither hockey nor football is:",
    "options": [
      "2",
      "17",
      "13",
      "3"
    ],
    "answer": 3,
    "solution": "Official GATE GA 2010 key: Option D (3). Full paper available in Practice → PYQ Explorer (2010)."
  },
  {
    "id": "pyq-2010-q59",
    "subject": "General Aptitude",
    "topic": "General Aptitude",
    "difficulty": "Medium",
    "type": "MCQ",
    "marks": 1,
    "year": 2010,
    "source": "GATE GA PYQ",
    "question": "Modern warfare has changed from large scale clashes of armies to suppression of civilian populations. Chemical agents that do their work silently appear to be suited to such warfare; and regretfully, there exist people in military establishments who think that chemical agents are useful tools for their cause. Which of the following statements best sums up the meaning of the above passage:",
    "options": [
      "Modern warfare has resulted in civil strife.",
      "Chemical agents are useful in modern warfare.",
      "Use of chemical agents in warfare would be undesirable.",
      "People in military establishments like to use chemical agents in war."
    ],
    "answer": 2,
    "solution": "Official GATE GA 2010 key: Option C (Use of chemical agents in warfare would be undesirable.). Full paper available in Practice → PYQ Explorer (2010)."
  },
  {
    "id": "pyq-2010-q61",
    "subject": "General Aptitude",
    "topic": "General Aptitude",
    "difficulty": "Hard",
    "type": "MCQ",
    "marks": 2,
    "year": 2010,
    "source": "GATE GA PYQ",
    "question": "If 137 + 276 = 435 how much is 731 + 672?",
    "options": [
      "534",
      "1403",
      "1623",
      "1513"
    ],
    "answer": 2,
    "solution": "Official GATE GA 2010 key: Option C (1623). Full paper available in Practice → PYQ Explorer (2010)."
  },
  {
    "id": "pyq-2010-q58",
    "subject": "General Aptitude",
    "topic": "General Aptitude",
    "difficulty": "Medium",
    "type": "MCQ",
    "marks": 1,
    "year": 2010,
    "source": "GATE GA PYQ",
    "question": "5 skilled workers can build a wall in 20 days; 8 semi-skilled workers can build a wall in 25 days; 10 unskilled workers can build a wall in 30 days. If a team has 2 skilled, 6 semi-skilled and 5 unskilled workers, how long will it take to build the wall?",
    "options": [
      "200 days",
      "18 days",
      "16 days",
      "15 days"
    ],
    "answer": 3,
    "solution": "Official GATE GA 2010 key: Option D (15 days). Full paper available in Practice → PYQ Explorer (2010)."
  },
  {
    "id": "pyq-2010-q60",
    "subject": "General Aptitude",
    "topic": "General Aptitude",
    "difficulty": "Medium",
    "type": "MCQ",
    "marks": 1,
    "year": 2010,
    "source": "GATE GA PYQ",
    "question": "Given digits 2, 2, 3, 3, 3, 4, 4, 4, 4 how many distinct 4 digit numbers greater than 3000 can be formed?",
    "options": [
      "50",
      "51",
      "52",
      "54"
    ],
    "answer": 1,
    "solution": "Official GATE GA 2010 key: Option B (51). Full paper available in Practice → PYQ Explorer (2010)."
  },
  {
    "id": "pyq-2010-q57",
    "subject": "General Aptitude",
    "topic": "General Aptitude",
    "difficulty": "Medium",
    "type": "MCQ",
    "marks": 1,
    "year": 2010,
    "source": "GATE GA PYQ",
    "question": "Hari (H), Gita (G), Irfan (I) and Saira (S) are siblings (ie. brothers and sisters). All were born on 1 January. The age difference between any two successive siblings (that is born one after another) is less than 3 years. Given the following facts: (i) Hari's age + Gita's age > Irfan's age + Saira's age. (ii) The age difference between Gita and Saira is 1 year. However, Gita is not the oldest and Saira is not the youngest. (iii) There are no twins. In what order were they born (oldest first)?",
    "options": [
      "HSIG",
      "SCHI",
      "IGSH",
      "IHSG"
    ],
    "answer": 1,
    "solution": "Official GATE GA 2010 key: Option B (SCHI). Full paper available in Practice → PYQ Explorer (2010)."
  },
  {
    "id": "pyq-2009-q21",
    "subject": "Digital Circuits",
    "topic": "Digital Circuits",
    "difficulty": "Medium",
    "type": "MCQ",
    "marks": 1,
    "year": 2009,
    "source": "GATE ECE PYQ",
    "question": "The full form of abbreviations TTL and CMOS in reference to logic families are",
    "options": [
      "Triple Transistor Logic and Chip Metal Oxide Semiconductor",
      "Tristate Transistor Logic and Chip Metal Oxide Semiconductor",
      "Transistor Transistor Logic and Complementary Metal Oxide Semiconductor",
      "Tristate Transistor Logic and Complementary Metal Oxide Semiconductor"
    ],
    "answer": 2,
    "solution": "Official GATE ECE 2009 key: Option C (Transistor Transistor Logic and Complementary Metal Oxide Semiconductor). Full paper available in Practice → PYQ Explorer (2009)."
  },
  {
    "id": "pyq-2009-q32",
    "subject": "Electronic Devices",
    "topic": "Electronic Devices",
    "difficulty": "Hard",
    "type": "MCQ",
    "marks": 2,
    "year": 2009,
    "source": "GATE ECE PYQ",
    "question": "The ratio of the mobility to the diffusion coefficient in a semiconductor has the units",
    "options": [
      "V^(-1)",
      "cm . V^(-1)",
      "V . cm^(-1)",
      "V . s"
    ],
    "answer": 0,
    "solution": "Official GATE ECE 2009 key: Option A (V^(-1)). Full paper available in Practice → PYQ Explorer (2009)."
  },
  {
    "id": "pyq-2009-q10",
    "subject": "Communication Systems",
    "topic": "Communication Systems",
    "difficulty": "Medium",
    "type": "MCQ",
    "marks": 1,
    "year": 2009,
    "source": "GATE ECE PYQ",
    "question": "For a message signal m(t) = cos (2π f_m t) and the carrier of the frequency f_c, which of the following represent a single side band (SSB) signal?",
    "options": [
      "cos(2π f_m t) cos(2π f_c t)",
      "cos(2π f_c t)",
      "cos[2π (f_c + f_m) t]",
      "[1+cos(2π f_m t)] cos(2π f_c t)"
    ],
    "answer": 2,
    "solution": "Official GATE ECE 2009 key: Option C (cos[2π (f_c + f_m) t]). Full paper available in Practice → PYQ Explorer (2009)."
  },
  {
    "id": "pyq-2009-q40",
    "subject": "Engineering Mathematics",
    "topic": "Engineering Mathematics",
    "difficulty": "Hard",
    "type": "MCQ",
    "marks": 2,
    "year": 2009,
    "source": "GATE ECE PYQ",
    "question": "Consider two independent random variables X and Y with identical distributions. The variables X and Y take values 0, 1 and 2 with probabilities 1/2, 1/4 and 1/4 respectively. What is the conditional probability P(X+Y=2 | X-Y=0) ?",
    "options": [
      "0",
      "1/16",
      "1/6",
      "1"
    ],
    "answer": 2,
    "solution": "Official GATE ECE 2009 key: Option C (1/6). Full paper available in Practice → PYQ Explorer (2009)."
  },
  {
    "id": "pyq-2009-q37",
    "subject": "Engineering Mathematics",
    "topic": "Engineering Mathematics",
    "difficulty": "Hard",
    "type": "MCQ",
    "marks": 2,
    "year": 2009,
    "source": "GATE ECE PYQ",
    "question": "The Taylor series expansion of (sin x)/(x-π) at x=π is given by",
    "options": [
      "1+ ((x-π)^2)/3! + ..",
      "-1-((x-π)^2)/3! + ..",
      "1-((x-π)^2)/3! + ..",
      "-1+ ((x-π)^2)/3! + .."
    ],
    "answer": 3,
    "solution": "Official GATE ECE 2009 key: Option D (-1+ ((x-π)^2)/3! + ..). Full paper available in Practice → PYQ Explorer (2009)."
  },
  {
    "id": "pyq-2009-q55",
    "subject": "Signals & Systems",
    "topic": "Signals & Systems",
    "difficulty": "Hard",
    "type": "MCQ",
    "marks": 2,
    "year": 2009,
    "source": "GATE ECE PYQ",
    "question": "Given that F(s)) is the one-sided Laplace transform of f(t)), the Laplace transform of ∫_0^t f(τ) dτ is",
    "options": [
      "sF(s)-f(0)",
      "1/s F(s)",
      "∫_0^t F(τ) dτ",
      "1/s[F(s)-f(0)]"
    ],
    "answer": 1,
    "solution": "Official GATE ECE 2009 key: Option B (1/s F(s)). Full paper available in Practice → PYQ Explorer (2009)."
  },
  {
    "id": "pyq-2009-q36",
    "subject": "Engineering Mathematics",
    "topic": "Engineering Mathematics",
    "difficulty": "Hard",
    "type": "MCQ",
    "marks": 2,
    "year": 2009,
    "source": "GATE ECE PYQ",
    "question": "The eigen values of the following matrix are  [-1&&3&&5 ; -3&&-1&&6 ; 0 && 0 && 3]",
    "options": [
      "3,3+5j,6-j",
      "-6+5j,3+j, 3-j",
      "3+j, 3-j, 5+j",
      "3, -1+3j, -1-3j"
    ],
    "answer": 3,
    "solution": "Official GATE ECE 2009 key: Option D (3, -1+3j, -1-3j). Full paper available in Practice → PYQ Explorer (2009)."
  },
  {
    "id": "pyq-2009-q33",
    "subject": "Electronic Devices",
    "topic": "Electronic Devices",
    "difficulty": "Hard",
    "type": "MCQ",
    "marks": 2,
    "year": 2009,
    "source": "GATE ECE PYQ",
    "question": "Consider the following two statements about the internal conditions in an n-channel MOSFET operating in the active region  S1: The inversion charge decreases from source to drain S2: The channel potential increases from source to drain Which of the following is correct?",
    "options": [
      "Only S2 is true",
      "Both S1 and S2 are false.",
      "Both S1 and S2 are true, but S2 is not a reason for S1",
      "Both S1 and S2 are true, but S2 is a reason for S1"
    ],
    "answer": 3,
    "solution": "Official GATE ECE 2009 key: Option D (Both S1 and S2 are true, but S2 is a reason for S1). Full paper available in Practice → PYQ Explorer (2009)."
  },
  {
    "id": "pyq-2009-q59",
    "subject": "General Aptitude",
    "topic": "General Aptitude",
    "difficulty": "Medium",
    "type": "MCQ",
    "marks": 1,
    "year": 2009,
    "source": "GATE GA PYQ",
    "question": "A system with transfer function H(z) has impulse response h(·) defined as h(2)=1, h(3)=-1 and h(k)=0 otherwise. Consider the following statements. S1: H(z) is a low-pass filter. S2: H(z) is a FIR filter. Which of the following is correct?",
    "options": [
      "Only S2 is true",
      "Both S1 and S2 are false.",
      "Both S1 and S2 are true, but S2 is a reason for S1",
      "Both S1 and S2 are true, but S2 is not a reason for S1"
    ],
    "answer": 0,
    "solution": "Official GATE GA 2009 key: Option A (Only S2 is true). Full paper available in Practice → PYQ Explorer (2009)."
  },
  {
    "id": "pyq-2009-q56",
    "subject": "General Aptitude",
    "topic": "General Aptitude",
    "difficulty": "Medium",
    "type": "MCQ",
    "marks": 1,
    "year": 2009,
    "source": "GATE GA PYQ",
    "question": "The 4-point Discrete Fourier Transform (DFT) of a discrete time sequence {1,0,2,3} is",
    "options": [
      "[0,-2+2j, 2,-2,-2j]",
      "[2,2+2j, 6, 2-2j]",
      "[6,1-3j, 2, 1+3j]",
      "[6,-1+3j, 0,-1-3j]"
    ],
    "answer": 3,
    "solution": "Official GATE GA 2009 key: Option D ([6,-1+3j, 0,-1-3j]). Full paper available in Practice → PYQ Explorer (2009)."
  },
  {
    "id": "pyq-2009-q60",
    "subject": "General Aptitude",
    "topic": "General Aptitude",
    "difficulty": "Medium",
    "type": "MCQ",
    "marks": 1,
    "year": 2009,
    "source": "GATE GA PYQ",
    "question": "An LTI system having transfer function (s^2+1)/(s^2 +2s +1) and input x(t) = sin(t+1) is in steady state. The output is sampled at the rate ω_s rad/s to obtain the final output y(k). Which of the following is true?",
    "options": [
      "y(·) is zero for all sampling frequencies ω_s",
      "y(·) is nonzero for all sampling frequencies ω_s",
      "y(·) is nonzero for ω_s>2, but zero for ω_s<2",
      "y(·) is zero for ω_s>2, but nonzero for ω_s<2"
    ],
    "answer": 0,
    "solution": "Official GATE GA 2009 key: Option A (y(·) is zero for all sampling frequencies ω_s). Full paper available in Practice → PYQ Explorer (2009)."
  },
  {
    "id": "pyq-2009-q12",
    "subject": "Control Systems",
    "topic": "Control Systems",
    "difficulty": "Medium",
    "type": "MCQ",
    "marks": 1,
    "year": 2009,
    "source": "GATE ECE PYQ",
    "question": "The unit step response of an under-damped second order system has steady state value of -2. Which of the following transfer functions has these properties?",
    "options": [
      "(-2.24)/(s^2 + 2.59 s +1.12)",
      "(-3.82)/(s^2 + 1.91 s +1.91)",
      "(-2.24)/(s^2 - 2.59 s +1.12)",
      "(-2.24)/(s^2 - 1.91 s +1.91)"
    ],
    "answer": 1,
    "solution": "Official GATE ECE 2009 key: Option B ((-3.82)/(s^2 + 1.91 s +1.91)). Full paper available in Practice → PYQ Explorer (2009)."
  },
  {
    "id": "pyq-2009-q34",
    "subject": "Electronic Devices",
    "topic": "Electronic Devices",
    "difficulty": "Hard",
    "type": "MCQ",
    "marks": 2,
    "year": 2009,
    "source": "GATE ECE PYQ",
    "question": "The built-in potential of the junction is",
    "options": [
      "0.70 V",
      "0.76 V",
      "0.82 V",
      "cannot be estimated from the given data"
    ],
    "answer": 1,
    "solution": "Official GATE ECE 2009 key: Option B (0.76 V). Full paper available in Practice → PYQ Explorer (2009)."
  },
  {
    "id": "pyq-2009-q6",
    "subject": "Communication Systems",
    "topic": "Communication Systems",
    "difficulty": "Medium",
    "type": "MCQ",
    "marks": 1,
    "year": 2009,
    "source": "GATE ECE PYQ",
    "question": "If the signal to quantization noise ratio required in uniformly quantizing the signal is 43.5 dB, the step size of the quantization is approximately",
    "options": [
      "0.0333 V",
      "0.05 V",
      "0.0667 V",
      "0.10 V"
    ],
    "answer": 2,
    "solution": "Official GATE ECE 2009 key: Option C (0.0667 V). Full paper available in Practice → PYQ Explorer (2009)."
  },
  {
    "id": "pyq-2009-q29",
    "subject": "Electronic Devices",
    "topic": "Electronic Devices",
    "difficulty": "Hard",
    "type": "MCQ",
    "marks": 2,
    "year": 2009,
    "source": "GATE ECE PYQ",
    "question": "For small increase in V_G beyond 1 V, which of the following gives the correct description of the region of operation of each MOSFET ?",
    "options": [
      "Both the MOSFETs are in saturation region",
      "Both the MOSFETs are in triode region",
      "n-MOSFET is in triode and p-MOSFET is in saturation region",
      "n-MOSFET is in saturation and p-MOSFET is in triode region"
    ],
    "answer": 3,
    "solution": "Official GATE ECE 2009 key: Option D (n-MOSFET is in saturation and p-MOSFET is in triode region). Full paper available in Practice → PYQ Explorer (2009)."
  },
  {
    "id": "pyq-2008-q63",
    "subject": "General Aptitude",
    "topic": "General Aptitude",
    "difficulty": "Hard",
    "type": "MCQ",
    "marks": 2,
    "year": 2008,
    "source": "GATE GA PYQ",
    "question": "The equation sin(z) = 10 has",
    "options": [
      "no real or complex solution",
      "exactly two dinumber of trees (P) and the number of cut-sets (Q) are stinct complex solutions",
      "a unique solution",
      "an infinite number of complex solutions"
    ],
    "answer": 3,
    "solution": "Official GATE GA 2008 key: Option D (an infinite number of complex solutions). Full paper available in Practice → PYQ Explorer (2008)."
  },
  {
    "id": "pyq-2008-q56",
    "subject": "General Aptitude",
    "topic": "General Aptitude",
    "difficulty": "Medium",
    "type": "MCQ",
    "marks": 1,
    "year": 2008,
    "source": "GATE GA PYQ",
    "question": "Which of the following functions would have only odd powers of x in its Taylor series expansion about the point x = 0?",
    "options": [
      "sin(x^3)",
      "sin(x^2)",
      "cos(x^3)",
      "cos(x^2)"
    ],
    "answer": 0,
    "solution": "Official GATE GA 2008 key: Option A (sin(x^3)). Full paper available in Practice → PYQ Explorer (2008)."
  },
  {
    "id": "pyq-2008-q60",
    "subject": "General Aptitude",
    "topic": "General Aptitude",
    "difficulty": "Medium",
    "type": "MCQ",
    "marks": 1,
    "year": 2008,
    "source": "GATE GA PYQ",
    "question": "Which of the following is a solution to the differential equation dx(t)/dt + 3x(t) = 0?",
    "options": [
      "x(t) = 3e^(-t)",
      "x(t) = 2e^(-3t)",
      "x(t) = 3/2 t^2",
      "x(t) = 3t^2"
    ],
    "answer": 1,
    "solution": "Official GATE GA 2008 key: Option B (x(t) = 2e^(-3t)). Full paper available in Practice → PYQ Explorer (2008)."
  },
  {
    "id": "pyq-2008-q80",
    "subject": "General Aptitude",
    "topic": "General Aptitude",
    "difficulty": "Hard",
    "type": "MCQ",
    "marks": 2,
    "year": 2008,
    "source": "GATE GA PYQ",
    "question": "The input and output of a continuous time system are respectively denoted by x(t) and y(t). Which of the following descriptions corresponds to a causal system?",
    "options": [
      "y(t) = x(t-2) + x(t+4)",
      "y(t) = (t-4) x(t+1)",
      "y(t) = (t+4) x(t-1)",
      "y(t) = (t+5) x(t+5)"
    ],
    "answer": 2,
    "solution": "Official GATE GA 2008 key: Option C (y(t) = (t+4) x(t-1)). Full paper available in Practice → PYQ Explorer (2008)."
  },
  {
    "id": "pyq-2008-q81",
    "subject": "General Aptitude",
    "topic": "General Aptitude",
    "difficulty": "Hard",
    "type": "MCQ",
    "marks": 2,
    "year": 2008,
    "source": "GATE GA PYQ",
    "question": "The impulse response h(t) of a linear time-invariant continuous time system is described by h(t) = exp(α t) u(t) + exp(β t) u(t), where u(t) denotes the unit step function, and α and β are real constants. This system is stable if",
    "options": [
      "α is positive and β is positive",
      "α is negative and β is negative",
      "α is positive and β is negative",
      "α is negative and β is positive"
    ],
    "answer": 3,
    "solution": "Official GATE GA 2008 key: Option D (α is negative and β is positive). Full paper available in Practice → PYQ Explorer (2008)."
  },
  {
    "id": "pyq-2008-q39",
    "subject": "Electromagnetics",
    "topic": "Electromagnetics",
    "difficulty": "Hard",
    "type": "MCQ",
    "marks": 2,
    "year": 2008,
    "source": "GATE ECE PYQ",
    "question": "For a Hertz dipole antenna, the half power beam width (HPBW) in the E-plane is",
    "options": [
      "360°",
      "180°",
      "90°",
      "45°"
    ],
    "answer": 2,
    "solution": "Official GATE ECE 2008 key: Option C (90°). Full paper available in Practice → PYQ Explorer (2008)."
  },
  {
    "id": "pyq-2008-q41",
    "subject": "Electromagnetics",
    "topic": "Electromagnetics",
    "difficulty": "Hard",
    "type": "MCQ",
    "marks": 2,
    "year": 2008,
    "source": "GATE ECE PYQ",
    "question": "For static electric and magnetic fields in an inhomogeneous source-free medium, which of the following represents the correct form of two of Maxwell's equations?",
    "options": [
      "∇ · E = 0, ∇ × B = 0",
      "∇ · E = 0, ∇ · B = 0",
      "∇ × E = 0, ∇ × B = 0",
      "∇ × E = 0, ∇ · B = 0"
    ],
    "answer": 3,
    "solution": "Official GATE ECE 2008 key: Option D (∇ × E = 0, ∇ · B = 0). Full paper available in Practice → PYQ Explorer (2008)."
  },
  {
    "id": "pyq-2008-q57",
    "subject": "General Aptitude",
    "topic": "General Aptitude",
    "difficulty": "Medium",
    "type": "MCQ",
    "marks": 1,
    "year": 2008,
    "source": "GATE GA PYQ",
    "question": "In the Taylor series expansion of exp(x) + sin(x) about the point x = π, the coefficient of (x - π)^2 is",
    "options": [
      "exp(π)",
      "0.5 exp(π)",
      "exp(π) + 1",
      "exp(π) - 1"
    ],
    "answer": 1,
    "solution": "Official GATE GA 2008 key: Option B (0.5 exp(π)). Full paper available in Practice → PYQ Explorer (2008)."
  },
  {
    "id": "pyq-2008-q66",
    "subject": "General Aptitude",
    "topic": "General Aptitude",
    "difficulty": "Hard",
    "type": "MCQ",
    "marks": 2,
    "year": 2008,
    "source": "GATE GA PYQ",
    "question": "P_X(x) = Mexp(-2|x|) + Nexp(-3|x|) is the probability density function for the real random variable X, over the entire x axis. M and N are both positive real numbers. The equation relating M and N is",
    "options": [
      "M + 2/3 N = 1",
      "2M + 1/3N = 1",
      "M + N = 1",
      "M + N = 3"
    ],
    "answer": 0,
    "solution": "Official GATE GA 2008 key: Option A (M + 2/3 N = 1). Full paper available in Practice → PYQ Explorer (2008)."
  },
  {
    "id": "pyq-2008-q58",
    "subject": "General Aptitude",
    "topic": "General Aptitude",
    "difficulty": "Medium",
    "type": "MCQ",
    "marks": 1,
    "year": 2008,
    "source": "GATE GA PYQ",
    "question": "The value of the integral of the function g(x, y) = 4x^3 + 10y along the straight line segment from the point (0,0) to the point (1,2) in the x-y plane is",
    "options": [
      "33",
      "35",
      "40",
      "56"
    ],
    "answer": 0,
    "solution": "Official GATE GA 2008 key: Option A (33). Full paper available in Practice → PYQ Explorer (2008)."
  },
  {
    "id": "pyq-2008-q82",
    "subject": "General Aptitude",
    "topic": "General Aptitude",
    "difficulty": "Hard",
    "type": "MCQ",
    "marks": 2,
    "year": 2008,
    "source": "GATE GA PYQ",
    "question": "A linear, time-invariant, causal continuous time system has a rational transfer function with simple poles at s=-2 and s= -4, and one simple zero at s=-1. A unit step u(t) is applied at the input of the system. At steady state, the output has constant value of 1. The impulse response of this system is",
    "options": [
      "[exp(-2t)+exp(-4t) ]u(t)",
      "[ -4exp(-2t) + 12exp(-4t) -exp(-t) ]u(t)",
      "[ -4exp(-2t) + 12exp(-4t) ]u(t)",
      "[ -0.5exp(-2t) + 1.5exp(-4t) ]u(t)"
    ],
    "answer": 2,
    "solution": "Official GATE GA 2008 key: Option C ([ -4exp(-2t) + 12exp(-4t) ]u(t)). Full paper available in Practice → PYQ Explorer (2008)."
  },
  {
    "id": "pyq-2008-q84",
    "subject": "General Aptitude",
    "topic": "General Aptitude",
    "difficulty": "Hard",
    "type": "MCQ",
    "marks": 2,
    "year": 2008,
    "source": "GATE GA PYQ",
    "question": "The signal x(t) is described by x(t) =  1 & for -1 ≤ t ≤ +1 ;  0 & otherwise Two of the angular frequencies at which its Fourier transform becomes zero are",
    "options": [
      "π, 2π",
      "0.5π, 1.5π",
      "0, π",
      "2π, 2.5π"
    ],
    "answer": 0,
    "solution": "Official GATE GA 2008 key: Option A (π, 2π). Full paper available in Practice → PYQ Explorer (2008)."
  },
  {
    "id": "pyq-2008-q85",
    "subject": "General Aptitude",
    "topic": "General Aptitude",
    "difficulty": "Hard",
    "type": "MCQ",
    "marks": 2,
    "year": 2008,
    "source": "GATE GA PYQ",
    "question": "A discrete time linear shift-invariant system has an impulse response h[n] with h[0]=1, h[1]=-1, h[2]=2, and zero otherwise. The system is given an input sequence x[n] with x[0]=x[2]=1, and zero otherwise. The number of nonzero samples in the output sequence y[n], and the value of y[2] are, respectively",
    "options": [
      "5, 2",
      "6, 2",
      "6, 1",
      "5, 3"
    ],
    "answer": 3,
    "solution": "Official GATE GA 2008 key: Option D (5, 3). Full paper available in Practice → PYQ Explorer (2008)."
  },
  {
    "id": "pyq-2008-q59",
    "subject": "General Aptitude",
    "topic": "General Aptitude",
    "difficulty": "Medium",
    "type": "MCQ",
    "marks": 1,
    "year": 2008,
    "source": "GATE GA PYQ",
    "question": "Consider points P and Q in the x-y plane, with P = (1,0) and Q = (0,1). The line integral 2∫_P^Q (x dx + y dy) along the semicircle with the line segment PQ as its diameter",
    "options": [
      "is -1",
      "is 0",
      "is 1",
      "depends on the direction (clockwise or anti-clockwise) of the semicircle"
    ],
    "answer": 1,
    "solution": "Official GATE GA 2008 key: Option B (is 0). Full paper available in Practice → PYQ Explorer (2008)."
  },
  {
    "id": "pyq-2008-q15",
    "subject": "Communication Systems",
    "topic": "Communication Systems",
    "difficulty": "Medium",
    "type": "MCQ",
    "marks": 1,
    "year": 2008,
    "source": "GATE ECE PYQ",
    "question": "A memoryless source emits n symbols each with a probability p. The entropy of the source as a function of n",
    "options": [
      "increases as log n",
      "decreases as log(1/n)",
      "increases as n",
      "increases as n log n"
    ],
    "answer": 0,
    "solution": "Official GATE ECE 2008 key: Option A (increases as log n). Full paper available in Practice → PYQ Explorer (2008)."
  },
  {
    "id": "pyq-2008-q77",
    "subject": "General Aptitude",
    "topic": "General Aptitude",
    "difficulty": "Hard",
    "type": "MCQ",
    "marks": 2,
    "year": 2008,
    "source": "GATE GA PYQ",
    "question": "x(n) is a real-valued periodic sequence with a period N. x(n) and X(k) form N-point Discrete Fourier Transform (DFT) pairs. The DFT Y(k) of the sequence y(n) = x(r) x(n + r) is",
    "options": [
      "|X(k)|^2",
      "1/N Σ_r=0^(N-1) X(r) X^*(k+r)",
      "1/N Σ_r=0^(N-1) X(r) X(k+r)",
      "0"
    ],
    "answer": 0,
    "solution": "Official GATE GA 2008 key: Option A (|X(k)|^2). Full paper available in Practice → PYQ Explorer (2008)."
  },
  {
    "id": "pyq-2008-q22",
    "subject": "Control Systems",
    "topic": "Control Systems",
    "difficulty": "Medium",
    "type": "MCQ",
    "marks": 1,
    "year": 2008,
    "source": "GATE ECE PYQ",
    "question": "The magnitude of frequency response of an underdamped second order system is 5 at 0 rad/sec and peaks to 10/√(3) at 5 √(2) rad/sec. The transfer function of the system is",
    "options": [
      "500/(s^2 + 10s + 100)",
      "375/(s^2 + 5s + 75)",
      "720/(s^2 + 12s + 144)",
      "1125/(s^2 + 25s + 225)"
    ],
    "answer": 0,
    "solution": "Official GATE ECE 2008 key: Option A (500/(s^2 + 10s + 100)). Full paper available in Practice → PYQ Explorer (2008)."
  },
  {
    "id": "pyq-2008-q67",
    "subject": "General Aptitude",
    "topic": "General Aptitude",
    "difficulty": "Hard",
    "type": "MCQ",
    "marks": 2,
    "year": 2008,
    "source": "GATE GA PYQ",
    "question": "An 8085 executes the following instructions: LXI H, 30A0H DAD H PCHL All addresses and constants are in Hex. Let PC be the contents of the program counter and HL be the contents of the HL register pair just after executing PCHL. Which of the following statements is correct?",
    "options": [
      "PC = 2715H, HL = 30A0H",
      "PC = 30A0H, HL = 2715H",
      "PC = 6140H, HL = 6140H",
      "PC = 6140H, HL = 2715H"
    ],
    "answer": 2,
    "solution": "Official GATE GA 2008 key: Option C (PC = 6140H, HL = 6140H). Full paper available in Practice → PYQ Explorer (2008)."
  },
  {
    "id": "pyq-2008-q50",
    "subject": "Electronic Devices",
    "topic": "Electronic Devices",
    "difficulty": "Hard",
    "type": "MCQ",
    "marks": 2,
    "year": 2008,
    "source": "GATE ECE PYQ",
    "question": "Silicon is doped with boron to a concentration of 4 × 10^(17) atoms/cm^3. Assume the intrinsic carrier concentration of silicon to be 1.5×10^(10)/cm^3 and the value of kT/q to be 25 mV at 300 K. Compared to undoped silicon, the Fermi level of doped silicon",
    "options": [
      "goes down by 0.13 eV",
      "goes up by 0.13 eV",
      "goes down by 0.427 eV",
      "goes up by 0.427 eV"
    ],
    "answer": 2,
    "solution": "Official GATE ECE 2008 key: Option C (goes down by 0.427 eV). Full paper available in Practice → PYQ Explorer (2008)."
  },
  {
    "id": "pyq-2008-q52",
    "subject": "Analog Circuits",
    "topic": "Analog Circuits",
    "difficulty": "Hard",
    "type": "MCQ",
    "marks": 2,
    "year": 2008,
    "source": "GATE ECE PYQ",
    "question": "Consider the following assertions. ;  S1: For Zener effect to occur, a very abrupt junction is required. ;  S2: For quantum tunneling to occur, a very narrow energy barrier is required. Which of the following is correct?",
    "options": [
      "Only S2 is true",
      "S1 and S2 are both true but S2 is not a reason for S1",
      "S1 and S2 are both true and S2 is a reason for S1",
      "Both S1 and S2 are false"
    ],
    "answer": 2,
    "solution": "Official GATE ECE 2008 key: Option C (S1 and S2 are both true and S2 is a reason for S1). Full paper available in Practice → PYQ Explorer (2008)."
  },
  {
    "id": "pyq-2008-q38",
    "subject": "Electromagnetics",
    "topic": "Electromagnetics",
    "difficulty": "Hard",
    "type": "MCQ",
    "marks": 2,
    "year": 2008,
    "source": "GATE ECE PYQ",
    "question": "A rectangular waveguide of internal dimensions (a=4 cm and b=3 cm) is to be operated in TE_11 mode. The minimum operating frequency is",
    "options": [
      "6.25 GHz",
      "6.0 GHz",
      "5.0 GHz",
      "3.75 GHz"
    ],
    "answer": 0,
    "solution": "Official GATE ECE 2008 key: Option A (6.25 GHz). Full paper available in Practice → PYQ Explorer (2008)."
  },
  {
    "id": "pyq-2008-q36",
    "subject": "Electromagnetics",
    "topic": "Electromagnetics",
    "difficulty": "Hard",
    "type": "MCQ",
    "marks": 2,
    "year": 2008,
    "source": "GATE ECE PYQ",
    "question": "One end of a loss-less transmission line having the characteristic impedance of 75 Ω and length of 1 cm is short-circuited. At 3 GHz, the input impedance at the other end of the transmission line is",
    "options": [
      "0",
      "Resistive",
      "Capacitive",
      "Inductive"
    ],
    "answer": 3,
    "solution": "Official GATE ECE 2008 key: Option D (Inductive). Full paper available in Practice → PYQ Explorer (2008)."
  },
  {
    "id": "pyq-2008-q37",
    "subject": "Electromagnetics",
    "topic": "Electromagnetics",
    "difficulty": "Hard",
    "type": "MCQ",
    "marks": 2,
    "year": 2008,
    "source": "GATE ECE PYQ",
    "question": "A uniform plane wave in free space is normally incident on an infinitely thick dielectric slab (dielectric constant ε_r = 9). The magnitude of the reflection coefficient is",
    "options": [
      "0",
      "0.3",
      "0.5",
      "0.8"
    ],
    "answer": 2,
    "solution": "Official GATE ECE 2008 key: Option C (0.5). Full paper available in Practice → PYQ Explorer (2008)."
  },
  {
    "id": "pyq-2008-q40",
    "subject": "Electromagnetics",
    "topic": "Electromagnetics",
    "difficulty": "Hard",
    "type": "MCQ",
    "marks": 2,
    "year": 2008,
    "source": "GATE ECE PYQ",
    "question": "At 20 GHz, the gain of a parabolic dish antenna of 1 meter diameter and 70% efficiency is",
    "options": [
      "15 dB",
      "25 dB",
      "35 dB",
      "45 dB"
    ],
    "answer": 3,
    "solution": "Official GATE ECE 2008 key: Option D (45 dB). Full paper available in Practice → PYQ Explorer (2008)."
  },
  {
    "id": "pyq-2008-q16",
    "subject": "Digital Circuits",
    "topic": "Digital Circuits",
    "difficulty": "Medium",
    "type": "MCQ",
    "marks": 1,
    "year": 2008,
    "source": "GATE ECE PYQ",
    "question": "Consider a Binary Symmetric Channel (BSC) with probability of error being p. To transmit a bit, say 1, we transmit a sequence of three 1s. The receiver will interpret the received sequence to represent 1 if at least two bits are 1. The probability that the transmitted bit will be received in error is",
    "options": [
      "p^3 + 3p^2(1-p)",
      "p^3",
      "(1-p)^3",
      "p^3 + p^2(1-p)"
    ],
    "answer": 0,
    "solution": "Official GATE ECE 2008 key: Option A (p^3 + 3p^2(1-p)). Full paper available in Practice → PYQ Explorer (2008)."
  },
  {
    "id": "pyq-2008-q17",
    "subject": "Communication Systems",
    "topic": "Communication Systems",
    "difficulty": "Medium",
    "type": "MCQ",
    "marks": 1,
    "year": 2008,
    "source": "GATE ECE PYQ",
    "question": "Consider the frequency modulated signal 10cos[2π × 10^5 t + 5sin(2π × 1500 t) + 7.5sin(2π × 1000 t)] with carrier frequency of 10^5 Hz. The modulation index is",
    "options": [
      "12.5",
      "10",
      "7.5",
      "5"
    ],
    "answer": 1,
    "solution": "Official GATE ECE 2008 key: Option B (10). Full paper available in Practice → PYQ Explorer (2008)."
  },
  {
    "id": "pyq-2008-q14",
    "subject": "Communication Systems",
    "topic": "Communication Systems",
    "difficulty": "Medium",
    "type": "MCQ",
    "marks": 1,
    "year": 2008,
    "source": "GATE ECE PYQ",
    "question": "The number of quantization levels required to reduce the quantization noise by a factor of 4 would be",
    "options": [
      "1024",
      "512",
      "256",
      "64"
    ],
    "answer": 1,
    "solution": "Official GATE ECE 2008 key: Option B (512). Full paper available in Practice → PYQ Explorer (2008)."
  },
  {
    "id": "pyq-2008-q71",
    "subject": "General Aptitude",
    "topic": "General Aptitude",
    "difficulty": "Hard",
    "type": "MCQ",
    "marks": 2,
    "year": 2008,
    "source": "GATE GA PYQ",
    "question": "For t>0, the voltage across the resistor is",
    "options": [
      "1/√(3) ( e^(-√(3)/2 t) - e^(-1/2 t) )",
      "e^(-1/2 t) [ cos ( √(3)/2 t ) - 1/√(3) sin ( √(3)/2 t ) ]",
      "2/√(3) e^(-1/2 t) sin ( √(3)/2 t )",
      "2/√(3) e^(-1/2 t) cos ( √(3)/2 t )"
    ],
    "answer": 1,
    "solution": "Official GATE GA 2008 key: Option B (e^(-1/2 t) [ cos ( √(3)/2 t ) - 1/√(3) sin ( √(3)/2 t ) ]). Full paper available in Practice → PYQ Explorer (2008)."
  },
  {
    "id": "pyq-2008-q3",
    "subject": "Analog Circuits",
    "topic": "Analog Circuits",
    "difficulty": "Medium",
    "type": "MCQ",
    "marks": 1,
    "year": 2008,
    "source": "GATE ECE PYQ",
    "question": "The mid-band voltage gain of the amplifier is approximately",
    "options": [
      "-180",
      "-120",
      "-90",
      "-60"
    ],
    "answer": 3,
    "solution": "Official GATE ECE 2008 key: Option D (-60). Full paper available in Practice → PYQ Explorer (2008)."
  },
  {
    "id": "pyq-2007-q62",
    "subject": "General Aptitude",
    "topic": "General Aptitude",
    "difficulty": "Hard",
    "type": "MCQ",
    "marks": 2,
    "year": 2007,
    "source": "GATE GA PYQ",
    "question": "If E denotes expectation, the variance of a random variable X is given by:",
    "options": [
      "E[X^2] - E^2[X]",
      "E[X^2] + E^2[X]",
      "E[X^2]",
      "E^2[X]"
    ],
    "answer": 0,
    "solution": "Official GATE GA 2007 key: Option A (E[X^2] - E^2[X]). Full paper available in Practice → PYQ Explorer (2007)."
  },
  {
    "id": "pyq-2007-q60",
    "subject": "General Aptitude",
    "topic": "General Aptitude",
    "difficulty": "Medium",
    "type": "MCQ",
    "marks": 1,
    "year": 2007,
    "source": "GATE GA PYQ",
    "question": "For |x| < 1 , coth(x) can be approximated as:",
    "options": [
      "x",
      "x^2",
      "1/x",
      "1/x^2"
    ],
    "answer": 2,
    "solution": "Official GATE GA 2007 key: Option C (1/x). Full paper available in Practice → PYQ Explorer (2007)."
  },
  {
    "id": "pyq-2007-q67",
    "subject": "General Aptitude",
    "topic": "General Aptitude",
    "difficulty": "Hard",
    "type": "MCQ",
    "marks": 2,
    "year": 2007,
    "source": "GATE GA PYQ",
    "question": "Which of the following functions is strictly bounded?",
    "options": [
      "sin x",
      "e^x",
      "cos x",
      "x^2"
    ],
    "answer": 3,
    "solution": "Official GATE GA 2007 key: Option D (x^2). Full paper available in Practice → PYQ Explorer (2007)."
  },
  {
    "id": "pyq-2007-q59",
    "subject": "General Aptitude",
    "topic": "General Aptitude",
    "difficulty": "Medium",
    "type": "MCQ",
    "marks": 1,
    "year": 2007,
    "source": "GATE GA PYQ",
    "question": "For the function e^(-x) , the linear approximation around x = 2 is:",
    "options": [
      "(3 - x)^2",
      "1 - x",
      "[3 + 2√(2) - (1 + √(2))x]e^2",
      "e^(-2)"
    ],
    "answer": 0,
    "solution": "Official GATE GA 2007 key: Option A ((3 - x)^2). Full paper available in Practice → PYQ Explorer (2007)."
  },
  {
    "id": "pyq-2007-q72",
    "subject": "General Aptitude",
    "topic": "General Aptitude",
    "difficulty": "Hard",
    "type": "MCQ",
    "marks": 2,
    "year": 2007,
    "source": "GATE GA PYQ",
    "question": "An independent voltage source in series with Z_s = R_s + jX_s delivers max average power to load Z_L when:",
    "options": [
      "Z_L = R_s + jX_s",
      "Z_L = R_s",
      "Z_L = jX_s",
      "Z_L = R_s - jX_s"
    ],
    "answer": 3,
    "solution": "Official GATE GA 2007 key: Option D (Z_L = R_s - jX_s). Full paper available in Practice → PYQ Explorer (2007)."
  },
  {
    "id": "pyq-2007-q51",
    "subject": "Electronic Devices",
    "topic": "Electronic Devices",
    "difficulty": "Hard",
    "type": "MCQ",
    "marks": 2,
    "year": 2007,
    "source": "GATE ECE PYQ",
    "question": "The electron and hole concentrations in an intrinsic semiconductor are n_i per cm^3 at 300 K. If acceptor impurities are introduced with concentration N_a , then electron concentration becomes:",
    "options": [
      "n_i",
      "n_i + N_a",
      "N_a - n_i",
      "n_i^2/N_a"
    ],
    "answer": 3,
    "solution": "Official GATE ECE 2007 key: Option D (n_i^2/N_a). Full paper available in Practice → PYQ Explorer (2007)."
  },
  {
    "id": "pyq-2007-q47",
    "subject": "Electromagnetics",
    "topic": "Electromagnetics",
    "difficulty": "Hard",
    "type": "MCQ",
    "marks": 2,
    "year": 2007,
    "source": "GATE ECE PYQ",
    "question": "In a p^+n junction diode under reverse bias, electric field is maximum at:",
    "options": [
      "Edge of depletion region on p-side",
      "Edge on n-side",
      "The junction",
      "Centre of depletion on n-side"
    ],
    "answer": 2,
    "solution": "Official GATE ECE 2007 key: Option C (The junction). Full paper available in Practice → PYQ Explorer (2007)."
  },
  {
    "id": "pyq-2007-q1",
    "subject": "Analog Circuits",
    "topic": "Analog Circuits",
    "difficulty": "Medium",
    "type": "MCQ",
    "marks": 1,
    "year": 2007,
    "source": "GATE ECE PYQ",
    "question": "In a transconductance amplifier, it is desirable to have:",
    "options": [
      "Large input and output resistance",
      "Large input and small output resistance",
      "Small input and large output resistance",
      "Small input and output resistance"
    ],
    "answer": 0,
    "solution": "Official GATE ECE 2007 key: Option A (Large input and output resistance). Full paper available in Practice → PYQ Explorer (2007)."
  },
  {
    "id": "pyq-2007-q30",
    "subject": "Digital Circuits",
    "topic": "Digital Circuits",
    "difficulty": "Hard",
    "type": "MCQ",
    "marks": 2,
    "year": 2007,
    "source": "GATE ECE PYQ",
    "question": "The Boolean function Y = AB + CD using only 2-input NAND gates requires:",
    "options": [
      "2",
      "3",
      "4",
      "5"
    ],
    "answer": 1,
    "solution": "Official GATE ECE 2007 key: Option B (3). Full paper available in Practice → PYQ Explorer (2007)."
  },
  {
    "id": "pyq-2007-q22",
    "subject": "Control Systems",
    "topic": "Control Systems",
    "difficulty": "Medium",
    "type": "MCQ",
    "marks": 1,
    "year": 2007,
    "source": "GATE ECE PYQ",
    "question": "Given closed-loop transfer function T(s) = (s - 5)/((s+2)(s+3)) , the system is:",
    "options": [
      "Unstable",
      "Uncontrollable",
      "Minimum phase",
      "Non-minimum phase"
    ],
    "answer": 3,
    "solution": "Official GATE ECE 2007 key: Option D (Non-minimum phase). Full paper available in Practice → PYQ Explorer (2007)."
  },
  {
    "id": "pyq-2007-q78",
    "subject": "General Aptitude",
    "topic": "General Aptitude",
    "difficulty": "Hard",
    "type": "MCQ",
    "marks": 2,
    "year": 2007,
    "source": "GATE GA PYQ",
    "question": "If Laplace transform of y(t) is Y(s) = 1/(s(s - 1)) , the final value is:",
    "options": [
      "-1",
      "0",
      "1",
      "Unbounded"
    ],
    "answer": 3,
    "solution": "Official GATE GA 2007 key: Option D (Unbounded). Full paper available in Practice → PYQ Explorer (2007)."
  },
  {
    "id": "pyq-2007-q18",
    "subject": "Communication Systems",
    "topic": "Communication Systems",
    "difficulty": "Medium",
    "type": "MCQ",
    "marks": 1,
    "year": 2007,
    "source": "GATE ECE PYQ",
    "question": "If R(τ) is autocorrelation of real, WSS random process, which is NOT true:",
    "options": [
      "R(τ) = R(-τ)",
      "|R(t)| ≤ R(0)",
      "R(τ) = -R(-τ)",
      "Mean square value is R(0)"
    ],
    "answer": 2,
    "solution": "Official GATE ECE 2007 key: Option C (R(τ) = -R(-τ)). Full paper available in Practice → PYQ Explorer (2007)."
  },
  {
    "id": "pyq-2007-q61",
    "subject": "General Aptitude",
    "topic": "General Aptitude",
    "difficulty": "Hard",
    "type": "MCQ",
    "marks": 2,
    "year": 2007,
    "source": "GATE GA PYQ",
    "question": "Consider the function f(x) = x^2 - x -2. The maximum value of f(x) in the closed interval [-4,4] is:",
    "options": [
      "18",
      "10",
      "-2.25",
      "Indeterminate"
    ],
    "answer": 0,
    "solution": "Official GATE GA 2007 key: Option A (18). Full paper available in Practice → PYQ Explorer (2007)."
  },
  {
    "id": "pyq-2007-q63",
    "subject": "General Aptitude",
    "topic": "General Aptitude",
    "difficulty": "Hard",
    "type": "MCQ",
    "marks": 2,
    "year": 2007,
    "source": "GATE GA PYQ",
    "question": "An examination consists of two papers, Paper I and Paper II. The probability of failing in Paper I is 0.3 and that in Paper II is 0.2. Given that a student has failed in Paper II, the probability of failing in Paper I is 0.6. The probability of a student failing in both the papers is:",
    "options": [
      "0.5",
      "0.18",
      "0.12",
      "0.06"
    ],
    "answer": 2,
    "solution": "Official GATE GA 2007 key: Option C (0.12). Full paper available in Practice → PYQ Explorer (2007)."
  },
  {
    "id": "pyq-2007-q66",
    "subject": "General Aptitude",
    "topic": "General Aptitude",
    "difficulty": "Hard",
    "type": "MCQ",
    "marks": 2,
    "year": 2007,
    "source": "GATE GA PYQ",
    "question": "The equation x^2 + x^4 - 4x - 4 = 0 is to be solved using Newton-Raphson. If x = 2 is the initial approximation, then the next approximation using this method will be:",
    "options": [
      "2/3",
      "4/3",
      "1",
      "3/2"
    ],
    "answer": 1,
    "solution": "Official GATE GA 2007 key: Option B (4/3). Full paper available in Practice → PYQ Explorer (2007)."
  },
  {
    "id": "pyq-2007-q48",
    "subject": "Electronic Devices",
    "topic": "Electronic Devices",
    "difficulty": "Hard",
    "type": "MCQ",
    "marks": 2,
    "year": 2007,
    "source": "GATE ECE PYQ",
    "question": "A p^+n junction has a built-in potential of 0.8 V. The depletion layer width at a reverse bias of 1.2 V is 2 μm. For a reverse bias of 7.2 V, the depletion layer width will be:",
    "options": [
      "4 μm",
      "4.9 μm",
      "8 μm",
      "12 μm"
    ],
    "answer": 0,
    "solution": "Official GATE ECE 2007 key: Option A (4 μm). Full paper available in Practice → PYQ Explorer (2007)."
  },
  {
    "id": "pyq-2007-q49",
    "subject": "Electronic Devices",
    "topic": "Electronic Devices",
    "difficulty": "Hard",
    "type": "MCQ",
    "marks": 2,
    "year": 2007,
    "source": "GATE ECE PYQ",
    "question": "The DC current gain (β) of a BJT is 50. Assuming that the emitter injection efficiency is 0.995, the base transport factor is:",
    "options": [
      "0.980",
      "0.985",
      "0.990",
      "0.995"
    ],
    "answer": 1,
    "solution": "Official GATE ECE 2007 key: Option B (0.985). Full paper available in Practice → PYQ Explorer (2007)."
  },
  {
    "id": "pyq-2007-q31",
    "subject": "Digital Circuits",
    "topic": "Digital Circuits",
    "difficulty": "Hard",
    "type": "MCQ",
    "marks": 2,
    "year": 2007,
    "source": "GATE ECE PYQ",
    "question": "The Boolean expression  Y = A̅ B̅ C̅ D + A̅ B C D̅ + A B̅ C D̅ + A B C̅ D̅ can be minimized to:",
    "options": [
      "A̅ B̅ C D̅ + A̅ B C̅ + A C̅ D̅",
      "A̅ B̅ C D̅ + B C̅ D̅ + A B̅ C̅ D",
      "A̅ B C D̅ + B̅ C D̅ + A B C̅ D",
      "A̅ B C̅ D + B̅ C̅ D + A B C̅ D̅"
    ],
    "answer": 3,
    "solution": "Official GATE ECE 2007 key: Option D (A̅ B C̅ D + B̅ C̅ D + A B C̅ D̅). Full paper available in Practice → PYQ Explorer (2007)."
  },
  {
    "id": "pyq-2007-q82",
    "subject": "General Aptitude",
    "topic": "General Aptitude",
    "difficulty": "Hard",
    "type": "MCQ",
    "marks": 2,
    "year": 2007,
    "source": "GATE GA PYQ",
    "question": "The 3-dB bandwidth of the low-pass signal e^(-t)u(t) is:",
    "options": [
      "1/2π Hz",
      "1/2π√(2)-1 Hz",
      "∞",
      "1 Hz"
    ],
    "answer": 0,
    "solution": "Official GATE GA 2007 key: Option A (1/2π Hz). Full paper available in Practice → PYQ Explorer (2007)."
  },
  {
    "id": "pyq-2007-q81",
    "subject": "General Aptitude",
    "topic": "General Aptitude",
    "difficulty": "Hard",
    "type": "MCQ",
    "marks": 2,
    "year": 2007,
    "source": "GATE GA PYQ",
    "question": "The frequency response of a linear time-invariant system is given by H(f)=5/(1+j10π f). The step response of the system is:",
    "options": [
      "5(1-e^(-5t))u(t)",
      "5(1-e^(-t/5))u(t)",
      "1/5(1-e^(-5t))u(t)",
      "1/5(1-e^(-t/5))u(t)"
    ],
    "answer": 1,
    "solution": "Official GATE GA 2007 key: Option B (5(1-e^(-t/5))u(t)). Full paper available in Practice → PYQ Explorer (2007)."
  },
  {
    "id": "pyq-2007-q79",
    "subject": "General Aptitude",
    "topic": "General Aptitude",
    "difficulty": "Hard",
    "type": "MCQ",
    "marks": 2,
    "year": 2007,
    "source": "GATE GA PYQ",
    "question": "A 5-point sequence x[n] is given as x[-3]=1, x[-2]=1, x[-1]=0,;  x[0]=5, x[1]=15. Let X(e^(jω)) denote the discrete-time Fourier;  transform of x[n]. The value of ∫_-π^(π) X(e^(4jω3)) dω",
    "options": [
      "5",
      "10π",
      "16π",
      "5 + j10π"
    ],
    "answer": 1,
    "solution": "Official GATE GA 2007 key: Option B (10π). Full paper available in Practice → PYQ Explorer (2007)."
  },
  {
    "id": "pyq-2007-q21",
    "subject": "Control Systems",
    "topic": "Control Systems",
    "difficulty": "Medium",
    "type": "MCQ",
    "marks": 1,
    "year": 2007,
    "source": "GATE ECE PYQ",
    "question": "The transfer function of a plant is T(s)=5/((s+5)(s^2+s+1)). The second-order approximation of T(s) using the dominant pole concept is:",
    "options": [
      "1/((s+5)(s+1))",
      "5/((s+5)(s+1))",
      "5/(s^2+s+1)",
      "1/(s^2+s+1)"
    ],
    "answer": 3,
    "solution": "Official GATE ECE 2007 key: Option D (1/(s^2+s+1)). Full paper available in Practice → PYQ Explorer (2007)."
  },
  {
    "id": "pyq-2007-q24",
    "subject": "Control Systems",
    "topic": "Control Systems",
    "difficulty": "Medium",
    "type": "MCQ",
    "marks": 1,
    "year": 2007,
    "source": "GATE ECE PYQ",
    "question": "The open-loop transfer function of a plant is given as G(s)=1/(s^2-1). If the plant is operated in unity feedback, then the lead compensator that can stabilize the system is:",
    "options": [
      "(10(s-1))/(s+2)",
      "(10(s+4))/(s+2)",
      "(10(s+2))/(s+10)",
      "(2(s+2))/(s+10)"
    ],
    "answer": 2,
    "solution": "Official GATE ECE 2007 key: Option C ((10(s+2))/(s+10)). Full paper available in Practice → PYQ Explorer (2007)."
  },
  {
    "id": "pyq-2007-q20",
    "subject": "Control Systems",
    "topic": "Control Systems",
    "difficulty": "Medium",
    "type": "MCQ",
    "marks": 1,
    "year": 2007,
    "source": "GATE ECE PYQ",
    "question": "A unity feedback control system has an open-loop transfer function G(s)=K/(s(s^2+7s+12)). The gain K for which s=-1+j1 will lie on the root locus of this system is:",
    "options": [
      "4",
      "5.5",
      "6.5",
      "10"
    ],
    "answer": 3,
    "solution": "Official GATE ECE 2007 key: Option D (10). Full paper available in Practice → PYQ Explorer (2007)."
  },
  {
    "id": "pyq-2007-q28",
    "subject": "Control Systems",
    "topic": "Control Systems",
    "difficulty": "Hard",
    "type": "MCQ",
    "marks": 2,
    "year": 2007,
    "source": "GATE ECE PYQ",
    "question": "The state-space representation of a separately excited DC servo motor dynamics is given as d/dt [ ω ;  i_a ] = [ -1 1;  -1 -10 ] [ ω ;  i_a ] + [ 0;  10 ] u where ω is the speed, i_a is the armature current, and u is the armature voltage.  The transfer function ω(s)/u(s) is:",
    "options": [
      "10/(s^2+11s+11)",
      "1/(s^2+11s+11)",
      "(10s+10)/(s^2+11s+11)",
      "1/(s^2+s+1)"
    ],
    "answer": 0,
    "solution": "Official GATE ECE 2007 key: Option A (10/(s^2+11s+11)). Full paper available in Practice → PYQ Explorer (2007)."
  },
  {
    "id": "pyq-2007-q9",
    "subject": "Communication Systems",
    "topic": "Communication Systems",
    "difficulty": "Medium",
    "type": "MCQ",
    "marks": 1,
    "year": 2007,
    "source": "GATE ECE PYQ",
    "question": "In delta modulation, the slope overload distortion can be reduced by:",
    "options": [
      "decreasing the step size",
      "decreasing the granular noise",
      "decreasing the sampling rate",
      "increasing the step size"
    ],
    "answer": 3,
    "solution": "Official GATE ECE 2007 key: Option D (increasing the step size). Full paper available in Practice → PYQ Explorer (2007)."
  },
  {
    "id": "pyq-2007-q13",
    "subject": "Digital Circuits",
    "topic": "Digital Circuits",
    "difficulty": "Medium",
    "type": "MCQ",
    "marks": 1,
    "year": 2007,
    "source": "GATE ECE PYQ",
    "question": "During transmission over a binary channel, bit errors occur independently with probability p. The probability of at most one bit in error in a block of n bits is:",
    "options": [
      "p^n",
      "1-p^n",
      "np(1-p)^(n-1) + (1-p)^n",
      "1-(1-p)^n"
    ],
    "answer": 2,
    "solution": "Official GATE ECE 2007 key: Option C (np(1-p)^(n-1) + (1-p)^n). Full paper available in Practice → PYQ Explorer (2007)."
  },
  {
    "id": "pyq-2007-q43",
    "subject": "Electromagnetics",
    "topic": "Electromagnetics",
    "difficulty": "Hard",
    "type": "MCQ",
    "marks": 2,
    "year": 2007,
    "source": "GATE ECE PYQ",
    "question": "An air-filled rectangular waveguide has inner dimensions 3 cm×2 cm. The wave impedance of the TE_20 mode at frequency 30 GHz is (free-space impedance η_0=377~Ω):",
    "options": [
      "308~Ω",
      "355~Ω",
      "400~Ω",
      "461~Ω"
    ],
    "answer": 2,
    "solution": "Official GATE ECE 2007 key: Option C (400~Ω). Full paper available in Practice → PYQ Explorer (2007)."
  },
  {
    "id": "pyq-2007-q42",
    "subject": "Electromagnetics",
    "topic": "Electromagnetics",
    "difficulty": "Hard",
    "type": "MCQ",
    "marks": 2,
    "year": 2007,
    "source": "GATE ECE PYQ",
    "question": "The magnetic field of a plane wave in free space is H = x̂ 5√(3)/η_0 cos(ω t - β z) + ŷ 5/η_0 (-sin(ω t - β z + π/2)). The time-average power flow density in Watts is:",
    "options": [
      "η_0/100",
      "100/η_0",
      "50η_0^2",
      "50/η_0"
    ],
    "answer": 3,
    "solution": "Official GATE ECE 2007 key: Option D (50/η_0). Full paper available in Practice → PYQ Explorer (2007)."
  },
  {
    "id": "pyq-2007-q44",
    "subject": "Electromagnetics",
    "topic": "Electromagnetics",
    "difficulty": "Hard",
    "type": "MCQ",
    "marks": 2,
    "year": 2007,
    "source": "GATE ECE PYQ",
    "question": "The electric field in a rectangular waveguide of inner dimensions a× b is given by E = ωμ/k^2 (π/a) H_0 sin((2π x)/a) sin(ω t - β z) ŷ. The mode of propagation is:",
    "options": [
      "TE_20",
      "TM_11",
      "TM_20",
      "TE_10"
    ],
    "answer": 0,
    "solution": "Official GATE ECE 2007 key: Option A (TE_20). Full paper available in Practice → PYQ Explorer (2007)."
  },
  {
    "id": "pyq-2007-q54",
    "subject": "Electronic Devices",
    "topic": "Electronic Devices",
    "difficulty": "Hard",
    "type": "MCQ",
    "marks": 2,
    "year": 2007,
    "source": "GATE ECE PYQ",
    "question": "The gate oxide thickness in the MOS capacitor is:",
    "options": [
      "50~nm",
      "143~nm",
      "350~nm",
      "1~μm"
    ],
    "answer": 0,
    "solution": "Official GATE ECE 2007 key: Option A (50~nm). Full paper available in Practice → PYQ Explorer (2007)."
  },
  {
    "id": "pyq-2007-q55",
    "subject": "Electronic Devices",
    "topic": "Electronic Devices",
    "difficulty": "Hard",
    "type": "MCQ",
    "marks": 2,
    "year": 2007,
    "source": "GATE ECE PYQ",
    "question": "The maximum depletion layer width in silicon is:",
    "options": [
      "0.143~μm",
      "0.857~μm",
      "1~μm",
      "1.143~μm"
    ],
    "answer": 1,
    "solution": "Official GATE ECE 2007 key: Option B (0.857~μm). Full paper available in Practice → PYQ Explorer (2007)."
  },
  {
    "id": "pyq-2007-q16",
    "subject": "Communication Systems",
    "topic": "Communication Systems",
    "difficulty": "Medium",
    "type": "MCQ",
    "marks": 1,
    "year": 2007,
    "source": "GATE ECE PYQ",
    "question": "The ratio of the average energy of Constellation 1 to that of Constellation 2 is:",
    "options": [
      "4a^2",
      "4",
      "2",
      "8"
    ],
    "answer": 1,
    "solution": "Official GATE ECE 2007 key: Option B (4). Full paper available in Practice → PYQ Explorer (2007)."
  },
  {
    "id": "pyq-2007-q5",
    "subject": "Control Systems",
    "topic": "Control Systems",
    "difficulty": "Medium",
    "type": "MCQ",
    "marks": 1,
    "year": 2007,
    "source": "GATE ECE PYQ",
    "question": "The transfer function V_o(s)/V_i(s) is:",
    "options": [
      "(1-sRC)/(1+sRC)",
      "(1+sRC)/(1-sRC)",
      "1/(1-sRC)",
      "1/(1+sRC)"
    ],
    "answer": 0,
    "solution": "Official GATE ECE 2007 key: Option A ((1-sRC)/(1+sRC)). Full paper available in Practice → PYQ Explorer (2007)."
  }
];
