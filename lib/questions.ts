export type StudyQuestion = {
  id: string
  prompt: string
  options: string[]
  answer: number
  explanation: string
}

export type Course = {
  id: string
  title: string
  description: string
  questions: StudyQuestion[]
}

export const COURSES: Course[] = [
  {
    id: 'dc',
    title: 'DC Circuits',
    description: "Ohm's law, series and parallel networks, Kirchhoff's laws and meters.",
    questions: [
      {
        id: 'dc-1',
        prompt: 'Resistors of 10 Ω, 20 Ω and 30 Ω are in series across 120 V. What is the circuit current?',
        options: ['1 A', '2 A', '4 A', '12 A'],
        answer: 1,
        explanation: 'R_T = 10 + 20 + 30 = 60 Ω, so I = E / R_T = 120 / 60 = 2 A.',
      },
      {
        id: 'dc-2',
        prompt: 'What is the equivalent resistance of a 6 Ω and a 3 Ω resistor in parallel?',
        options: ['9 Ω', '4.5 Ω', '2 Ω', '0.5 Ω'],
        answer: 2,
        explanation: 'Product over sum: (6 × 3) / (6 + 3) = 18 / 9 = 2 Ω. A parallel total is always less than the smallest branch.',
      },
      {
        id: 'dc-3',
        prompt: 'A 10 Ω resistor carries 2 A. How much power does it dissipate?',
        options: ['20 W', '40 W', '5 W', '200 W'],
        answer: 1,
        explanation: 'P = I² · R = 2² × 10 = 40 W.',
      },
      {
        id: 'dc-4',
        prompt: 'A resistor is banded brown, black, red, gold. What is its value?',
        options: ['102 Ω ±5%', '1 kΩ ±5%', '10 kΩ ±10%', '100 Ω ±5%'],
        answer: 1,
        explanation: 'Brown = 1, black = 0, red = ×100, gold = ±5%. 10 × 100 = 1000 Ω = 1 kΩ ±5%.',
      },
      {
        id: 'dc-5',
        prompt: 'How must an ammeter be connected to measure circuit current?',
        options: ['In parallel with the load', 'In series with the load', 'Across the source', 'With the circuit de-energized'],
        answer: 1,
        explanation: 'All of the current has to pass through the ammeter, so it goes in series. Its very low internal resistance means connecting it in parallel can damage it.',
      },
      {
        id: 'dc-6',
        prompt: "Kirchhoff's voltage law states that around any closed loop:",
        options: [
          'The currents entering a node equal the currents leaving',
          'The sum of the voltage drops equals the source voltage',
          'Resistance is inversely proportional to current',
          'Power in equals power out',
        ],
        answer: 1,
        explanation: 'KVL: the algebraic sum of all voltages around a closed loop is zero, so the drops add up to the applied voltage. The node rule is KCL.',
      },
    ],
  },
  {
    id: 'magnetism',
    title: 'Magnetism & Induction',
    description: 'Magnetic quantities, electromagnets, and Faraday and Lenz.',
    questions: [
      {
        id: 'mag-1',
        prompt: 'A 200-turn coil carries 0.5 A. What is the magnetomotive force?',
        options: ['400 A·t', '100 A·t', '0.0025 A·t', '200.5 A·t'],
        answer: 1,
        explanation: 'F = N · I = 200 × 0.5 = 100 ampere-turns.',
      },
      {
        id: 'mag-2',
        prompt: 'The flux through a 100-turn coil changes by 0.02 Wb in 0.1 s. What is the average induced voltage?',
        options: ['0.2 V', '2 V', '20 V', '200 V'],
        answer: 2,
        explanation: 'Faraday: e = N · ΔΦ / Δt = 100 × 0.02 / 0.1 = 20 V.',
      },
      {
        id: 'mag-3',
        prompt: "Lenz's law states that an induced current produces a magnetic field that:",
        options: [
          'Aids the change that produced it',
          'Opposes the change that produced it',
          'Is always perpendicular to the conductor',
          'Has no effect on the original field',
        ],
        answer: 1,
        explanation: 'The induced field always opposes the change in flux that caused it. That is why the term in Faraday\'s law has a negative sign.',
      },
      {
        id: 'mag-4',
        prompt: 'What is the SI unit of magnetic flux density?',
        options: ['Weber', 'Tesla', 'Henry', 'Ampere-turn'],
        answer: 1,
        explanation: 'Flux density B is measured in teslas (1 T = 1 Wb/m²). Total flux Φ is in webers.',
      },
      {
        id: 'mag-5',
        prompt: 'A material that keeps much of its magnetism after the magnetizing force is removed has high:',
        options: ['Permeability', 'Reluctance', 'Retentivity', 'Conductance'],
        answer: 2,
        explanation: 'Retentivity is the ability to hold residual magnetism. Permanent magnets need high retentivity.',
      },
      {
        id: 'mag-6',
        prompt: 'What is the approximate relative permeability of air?',
        options: ['0', '1', '100', '5000'],
        answer: 1,
        explanation: 'Air, like a vacuum, has μr ≈ 1. Ferromagnetic materials such as iron are in the hundreds to thousands.',
      },
    ],
  },
  {
    id: 'ac',
    title: 'AC Circuits',
    description: 'Sine waves, reactance, impedance, power factor and resonance.',
    questions: [
      {
        id: 'ac-1',
        prompt: 'A sine wave has a peak voltage of 170 V. What is its RMS value?',
        options: ['85 V', '108 V', '120 V', '240 V'],
        answer: 2,
        explanation: 'V_rms = 0.707 × V_peak = 0.707 × 170 ≈ 120 V.',
      },
      {
        id: 'ac-2',
        prompt: 'What is the inductive reactance of a 0.1 H inductor at 60 Hz?',
        options: ['6 Ω', '37.7 Ω', '377 Ω', '0.0265 Ω'],
        answer: 1,
        explanation: 'X_L = 2πfL = 2π × 60 × 0.1 ≈ 37.7 Ω.',
      },
      {
        id: 'ac-3',
        prompt: 'What is the approximate capacitive reactance of a 26.5 µF capacitor at 60 Hz?',
        options: ['10 Ω', '100 Ω', '1 kΩ', '10 kΩ'],
        answer: 1,
        explanation: 'X_C = 1 / (2πfC) = 1 / (377 × 26.5 × 10⁻⁶) ≈ 100 Ω.',
      },
      {
        id: 'ac-4',
        prompt: 'In a purely inductive circuit, the current:',
        options: ['Leads the voltage by 90°', 'Lags the voltage by 90°', 'Is in phase with the voltage', 'Lags the voltage by 45°'],
        answer: 1,
        explanation: 'In an inductor, current lags voltage by 90° ("ELI the ICE man": E leads I in L).',
      },
      {
        id: 'ac-5',
        prompt: 'A series circuit has R = 30 Ω and X_L = 40 Ω. What is the impedance?',
        options: ['10 Ω', '50 Ω', '70 Ω', '1200 Ω'],
        answer: 1,
        explanation: 'Z = √(R² + X²) = √(900 + 1600) = √2500 = 50 Ω.',
      },
      {
        id: 'ac-6',
        prompt: 'A load uses 800 W of true power and has an apparent power of 1000 VA. What is the power factor?',
        options: ['0.6', '0.8', '1.25', '0.2'],
        answer: 1,
        explanation: 'PF = P / S = 800 / 1000 = 0.8. The reactive power is √(1000² − 800²) = 600 VAR.',
      },
    ],
  },
  {
    id: 'machines',
    title: 'Transformers & Machines',
    description: 'Transformers, three-phase systems, motors and generators.',
    questions: [
      {
        id: 'mach-1',
        prompt: 'A 10:1 step-down transformer has 240 V on its primary. What is the secondary voltage?',
        options: ['2.4 V', '24 V', '240 V', '2400 V'],
        answer: 1,
        explanation: 'E_s = E_p × (N_s / N_p) = 240 / 10 = 24 V.',
      },
      {
        id: 'mach-2',
        prompt: 'In a wye system with a phase voltage of 347 V, what is the line voltage?',
        options: ['200 V', '347 V', '480 V', '600 V'],
        answer: 3,
        explanation: 'In wye, E_line = √3 × E_phase = 1.732 × 347 ≈ 600 V. 347/600 V is the common Canadian commercial system.',
      },
      {
        id: 'mach-3',
        prompt: 'What is the synchronous speed of a 4-pole induction motor on 60 Hz?',
        options: ['900 rpm', '1200 rpm', '1800 rpm', '3600 rpm'],
        answer: 2,
        explanation: 'n_s = 120 · f / P = 120 × 60 / 4 = 1800 rpm.',
      },
      {
        id: 'mach-4',
        prompt: 'A motor has a synchronous speed of 1800 rpm and a rotor speed of 1750 rpm. What is the slip?',
        options: ['2.78%', '5%', '50%', '0.97%'],
        answer: 0,
        explanation: 'Slip = (n_s − n_r) / n_s = (1800 − 1750) / 1800 ≈ 0.0278 = 2.78%.',
      },
      {
        id: 'mach-5',
        prompt: 'A balanced three-phase load draws 10 A at 600 V and unity power factor. What is the true power?',
        options: ['6.0 kW', '10.39 kW', '18 kW', '3.46 kW'],
        answer: 1,
        explanation: 'P = √3 · E_L · I_L · PF = 1.732 × 600 × 10 × 1 ≈ 10 392 W.',
      },
      {
        id: 'mach-6',
        prompt: 'Which DC motor must never be started or run without a mechanical load?',
        options: ['Shunt motor', 'Series motor', 'Compound motor', 'Permanent-magnet motor'],
        answer: 1,
        explanation: "With no load, a series motor's field current falls, so its speed can climb dangerously high (runaway).",
      },
    ],
  },
  {
    id: 'math',
    title: 'Electrical Math',
    description: 'Prefixes, scientific notation, phasors, decibels and percent error.',
    questions: [
      {
        id: 'math-1',
        prompt: 'How many microamps is 0.00025 A?',
        options: ['2.5 µA', '25 µA', '250 µA', '2500 µA'],
        answer: 2,
        explanation: '1 A = 10⁶ µA, so 0.00025 × 10⁶ = 250 µA.',
      },
      {
        id: 'math-2',
        prompt: 'Write 0.0047 in engineering notation.',
        options: ['4.7 × 10⁻²', '4.7 × 10⁻³', '47 × 10⁻³', '0.47 × 10⁻²'],
        answer: 1,
        explanation: 'Engineering notation uses powers of 10 that are multiples of 3: 0.0047 = 4.7 × 10⁻³ (4.7 m).',
      },
      {
        id: 'math-3',
        prompt: 'Convert the polar value 10∠30° to rectangular form.',
        options: ['5 + j8.66', '8.66 + j5', '10 + j30', '8.66 − j5'],
        answer: 1,
        explanation: 'x = 10 cos 30° = 8.66 and y = 10 sin 30° = 5, so the value is 8.66 + j5.',
      },
      {
        id: 'math-4',
        prompt: 'Doubling the power gives a gain of approximately:',
        options: ['2 dB', '3 dB', '6 dB', '10 dB'],
        answer: 1,
        explanation: 'dB = 10 log(P₂/P₁) = 10 log 2 ≈ 3.01 dB. Doubling the voltage gives 20 log 2 ≈ 6 dB.',
      },
      {
        id: 'math-5',
        prompt: 'A 10 V source measures 10.5 V. What is the percent error?',
        options: ['0.5%', '4.76%', '5%', '10.5%'],
        answer: 2,
        explanation: '% error = (measured − true) / true × 100 = 0.5 / 10 × 100 = 5%.',
      },
      {
        id: 'math-6',
        prompt: 'What is 4.7 kΩ in ohms?',
        options: ['47 Ω', '470 Ω', '4700 Ω', '47 000 Ω'],
        answer: 2,
        explanation: 'k (kilo) = 10³, so 4.7 × 1000 = 4700 Ω.',
      },
    ],
  },
  {
    id: 'residential',
    title: 'Residential Wiring & CEC',
    description: 'Dwelling service calculations, branch circuits and boxes under the Canadian Electrical Code.',
    questions: [
      {
        id: 'res-1',
        prompt: 'Under Rule 8-200, what is the basic load for the first 90 m² of living area in a single dwelling?',
        options: ['3000 W', '5000 W', '6000 W', '10 000 W'],
        answer: 1,
        explanation: 'The basic load is 5000 W for the first 90 m², plus 1000 W for each additional 90 m² or portion of 90 m².',
      },
      {
        id: 'res-2',
        prompt: 'What minimum service ampacity is required for a single dwelling of 80 m² or more (not counting the basement)?',
        options: ['60 A', '100 A', '125 A', '200 A'],
        answer: 1,
        explanation: 'Rule 8-200 sets a minimum of 100 A when the area is 80 m² or more, and 60 A when it is less.',
      },
      {
        id: 'res-3',
        prompt: 'How is a single electric range rated up to 12 kW counted in the dwelling calculation?',
        options: ['At its full nameplate rating', '6000 W', '4000 W', '40% of the nameplate'],
        answer: 1,
        explanation: 'Count 6000 W, plus 40% of any amount by which the rating exceeds 12 kW.',
      },
      {
        id: 'res-4',
        prompt: 'What overcurrent protection is used for 14 AWG copper branch-circuit conductors in a dwelling?',
        options: ['10 A', '15 A', '20 A', '30 A'],
        answer: 1,
        explanation: '14 AWG copper is protected at 15 A, 12 AWG at 20 A and 10 AWG at 30 A.',
      },
      {
        id: 'res-5',
        prompt: 'What is the maximum total voltage drop from the supply side of the consumer\'s service to the point of use?',
        options: ['2%', '3%', '5%', '10%'],
        answer: 2,
        explanation: 'The total may not exceed 5%, and no more than 3% is allowed in the feeder or the branch circuit alone.',
      },
      {
        id: 'res-6',
        prompt: 'In box-fill calculations, what usable volume is allowed for each 14 AWG conductor?',
        options: ['16.4 cm³', '24.6 cm³', '28.7 cm³', '36.9 cm³'],
        answer: 1,
        explanation: 'A 14 AWG conductor needs 24.6 cm³ and a 12 AWG conductor needs 28.7 cm³.',
      },
    ],
  },
  {
    id: 'unit-6',
    title: 'Unit 6 · Series Circuits',
    description: 'Delmar Unit 6: current, resistance, voltage drop and power in series circuits.',
    questions: [
      {
        id: 'u6-1',
        prompt: 'In a series circuit, current is:',
        options: ['Greatest through the largest resistor', 'The same through every component', 'Divided among the components', 'Zero at the source'],
        answer: 1,
        explanation: 'There is only one path for current, so the same current flows through every component.',
      },
      {
        id: 'u6-2',
        prompt: 'Adding another resistor in series with an existing circuit will:',
        options: ['Increase total resistance and decrease current', 'Decrease total resistance and increase current', 'Leave current unchanged', 'Increase both resistance and current'],
        answer: 0,
        explanation: 'Each series device adds to the total opposition. With the source voltage fixed, I = E / R_T falls.',
      },
      {
        id: 'u6-3',
        prompt: 'Resistors of 100 Ω, 200 Ω and 300 Ω are in series across 120 V. What is the voltage drop across the 300 Ω resistor?',
        options: ['20 V', '40 V', '60 V', '120 V'],
        answer: 2,
        explanation: 'R_T = 600 Ω and I = 120 / 600 = 0.2 A. E = 0.2 × 300 = 60 V. The voltage-divider rule gives the same result: 120 × 300/600.',
      },
      {
        id: 'u6-4',
        prompt: 'A series circuit has drops of 24 V, 36 V and 60 V. What is the source voltage?',
        options: ['40 V', '60 V', '120 V', '240 V'],
        answer: 2,
        explanation: "Kirchhoff's voltage law: E_T = 24 + 36 + 60 = 120 V.",
      },
      {
        id: 'u6-5',
        prompt: 'Which resistor in a series circuit dissipates the most power?',
        options: ['The smallest resistance', 'The largest resistance', 'They all dissipate equal power', 'The one closest to the source'],
        answer: 1,
        explanation: 'The current is the same everywhere, so P = I² · R is greatest where R is greatest.',
      },
      {
        id: 'u6-6',
        prompt: 'One lamp in a series string burns open. Across which point will you read the full source voltage?',
        options: ['Across each good lamp', 'Across the open lamp', 'Nowhere, because the voltage is 0 V everywhere', 'Across the source only, never at a load'],
        answer: 1,
        explanation: 'With no current flowing, the good lamps drop 0 V, so the entire source voltage appears across the open.',
      },
      {
        id: 'u6-7',
        prompt: 'Three equal resistors are in series. One becomes shorted. What happens to the current?',
        options: ['It drops to zero', 'It decreases by one-third', 'It increases by 50%', 'It stays the same'],
        answer: 2,
        explanation: 'R_T falls from 3R to 2R, so current rises to 3/2 of its original value, an increase of 50%.',
      },
      {
        id: 'u6-8',
        prompt: 'A 2 A series circuit has resistors of 10 Ω and 20 Ω. What is the total power?',
        options: ['60 W', '80 W', '120 W', '240 W'],
        answer: 2,
        explanation: 'P₁ = 2² × 10 = 40 W and P₂ = 2² × 20 = 80 W. P_T = 40 + 80 = 120 W, which is also I² · R_T = 4 × 30.',
      },
      {
        id: 'u6-9',
        prompt: 'What does the term "chassis ground" describe?',
        options: ['A ground rod driven into the earth', 'A metal frame used as a common return or reference point', 'The neutral conductor at the service', 'A GFCI test terminal'],
        answer: 1,
        explanation: 'Chassis ground uses the metal frame of the equipment as a common connection point. It is not necessarily connected to earth.',
      },
      {
        id: 'u6-10',
        prompt: 'Two 120 V, 60 W lamps are connected in series across 120 V. How much power does each lamp use? (Assume resistance is constant.)',
        options: ['60 W', '30 W', '15 W', '120 W'],
        answer: 2,
        explanation: 'Each lamp is 240 Ω (R = E² / P). R_T = 480 Ω, so I = 0.25 A and each lamp uses 0.25² × 240 = 15 W, one quarter of its rating.',
      },
    ],
  },
]
