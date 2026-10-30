export type ToolLink = 'ohms' | 'resistor' | 'networks' | 'ac' | 'residential' | 'cec' | 'formulas'

export type StudyTopic = {
  id: string
  title: string
  summary: string
  concepts: string[]
  formulas: string[]
  tool?: ToolLink
}

export type StudyPart = {
  id: string
  title: string
  topics: StudyTopic[]
}

export const STUDY_PARTS: StudyPart[] = [
  {
    id: 'fundamentals',
    title: 'Basic Electricity & DC',
    topics: [
      {
        id: 'safety',
        title: 'Electrical Safety',
        summary: 'Current through the body causes injury. Lockout and verifying a circuit is de-energized come before anything else.',
        concepts: [
          'Body current of roughly 0.1 A to 0.2 A across the chest can be fatal',
          'Lockout/tagout: isolate, lock, tag, then test before touch',
          'Ground-fault protection trips at about 5 mA of leakage',
          'Use test equipment with the correct CAT rating for the circuit',
        ],
        formulas: ['I_body = V / R_body'],
        tool: 'cec',
      },
      {
        id: 'atomic',
        title: 'Unit 1 · Atomic Structure',
        summary: 'All matter is made of atoms, and every electrical quantity is based on the electron. Free valence electrons explain conductors, insulators, heating and the difference between AC and DC.',
        concepts: [
          'Why it matters: voltage, current and watts are all derived from measuring electrons, so electron flow removes the "mystery" of electricity',
          'Matter is anything with mass that takes up space. An element is a substance made of one kind of atom, and a molecule is the smallest particle of a compound',
          'Atom: a nucleus of protons (positive) and neutrons (no charge), with electrons (negative) in orbits (shells) around it',
          'Atomic number = the number of protons in the nucleus. Hydrogen is 1 and copper is 29',
          'Attraction and repulsion: unlike charges attract and like charges repel. This holds electrons in their orbits',
          'Valence electrons sit in the outermost orbit and decide how a material behaves electrically',
          'Conductors have 1 to 3 valence electrons that move easily. Copper, silver and aluminum are good conductors',
          'Insulators have 5 to 8 valence electrons held tightly. Examples are rubber, glass and plastic. Semiconductors have 4',
          'A conductor heats up because moving electrons collide with atoms, and those collisions release energy as heat',
          'Direct current (DC) flows in one direction only, for example from batteries, solar cells and rectified supplies',
          'Alternating current (AC) is bidirectional: it reverses direction periodically, at 60 Hz in Canada. Generators produce AC',
          'Sources of electricity: chemical (batteries), magnetism (generators), light (solar), heat (thermocouples), pressure (piezoelectric) and friction (static)',
        ],
        formulas: ['Charge: 1 C = 6.25 × 10¹⁸ electrons', 'Atomic number = number of protons', 'Neutral atom: protons = electrons', 'Max electrons per shell = 2n²'],
      },
      {
        id: 'ohms',
        title: "Unit 2 · Electrical Quantities & Ohm's Law",
        summary: "Voltage is the force that pushes electrons. Current is the quantity of electrons flowing per second. Resistance opposes that flow, and watts measure the power used. Ohm's law ties them together.",
        concepts: [
          'Why it matters: every job uses these measuring terms to work with electric components and control devices',
          'Coulomb: a quantity of charge equal to 6.25 × 10¹⁸ electrons',
          'Ampere (I): one coulomb passing a point in one second. Current is the actual amount of electricity that flows',
          'Volt (E): the electrical pressure (EMF or potential difference) that pushes electrons. Voltage cannot flow, but it causes current to flow',
          'Ohm (R): the opposition to current. 1 V pushes 1 A through 1 Ω',
          'Watt (P): the amount of power used. 1 W is used when 1 V pushes 1 A',
          'Current is directly proportional to voltage and inversely proportional to resistance',
          'An open circuit has no current. A short circuit has very low resistance, so current is very high',
          'Any two known quantities give you the other two (use the Ohm’s law chart)',
          '1 hp ≈ 746 W. Efficiency = output ÷ input',
        ],
        formulas: ['I = Q / t', 'E = I · R', 'I = E / R', 'R = E / I', 'P = E · I', 'P = I² · R', 'P = E² / R', 'Eff = P_out / P_in'],
        tool: 'ohms',
      },
      {
        id: 'static',
        title: 'Unit 3 · Static Electricity',
        summary: 'Static electricity is charge at rest. An object that gains electrons becomes negatively charged, and an object that loses electrons becomes positively charged. Like charges repel and unlike charges attract.',
        concepts: [
          'Why it matters: copy machines, laser printers, electronic air cleaners (precipitators) and electrostatic paint spraying all rely on static charges',
          'Adding electrons makes an object negative. Removing electrons makes it positive. Only electrons move; protons stay in the nucleus',
          'Charging methods: friction (rubbing two materials), contact (touching a charged object) and induction (bringing a charge near without touching)',
          'Electrostatic charges build up on insulators because the charge cannot drain away',
          'Electroscope: a device that detects a static charge. Its two thin leaves spread apart because like charges repel',
          'Thunderclouds: rising air and ice crystals separate charge. The top of the cloud is usually positive and the bottom negative, which induces a positive charge on the ground below',
          'Lightning is a huge static discharge that occurs when the voltage between cloud and ground (or cloud to cloud) breaks down the air',
          'Lightning rods give lightning a low-resistance path to ground so it does not pass through the building',
          'Preventing static: grounding and bonding, humidity control, anti-static wrist straps, mats and bags',
          'Electrostatic discharge (ESD) as small as a few hundred volts can damage semiconductors, even when you cannot feel it',
        ],
        formulas: ['F = k · q₁q₂ / d²', 'k ≈ 9 × 10⁹ N·m²/C²', 'Q = C · E'],
      },
      {
        id: 'resistors',
        title: 'Resistors',
        summary: 'Resistors are identified by their value, tolerance and power rating. Colour bands encode the value.',
        concepts: [
          'Fixed, variable (rheostat and potentiometer) and specialty types such as thermistors and LDRs',
          'Standard E12 and E24 value series',
          'Choose a power rating of at least 2 × the dissipated power',
        ],
        formulas: ['R = ρ · L / A'],
        tool: 'resistor',
      },
      {
        id: 'series',
        title: 'Unit 6 · Series Circuits',
        summary: 'A series circuit has one path for current. Voltage divides across the loads in proportion to their resistance. These rules are the foundation for analysing combination circuits.',
        concepts: [
          'Why it matters: series rules explain how parts of combination circuits relate to each other, and they appear in some street-lighting systems',
          'Current is the same at every point because there is only one path',
          'Each added series device adds resistance, so total opposition rises and current falls',
          "Kirchhoff's voltage law: the voltage drops add up to the source voltage",
          'The largest resistance takes the largest voltage drop and dissipates the most power',
          'An open anywhere in the circuit stops current everywhere and the full source voltage appears across the open',
          'A shorted device drops 0 V, which raises current and the drops across the remaining devices',
          'Total power is the sum of the power in each device',
          'Chassis ground: the metal frame or chassis is used as a common return or reference point, often marked with a separate symbol from earth ground',
          'Voltage polarity: the side of a load where current enters is negative (electron flow), so drops can be measured with respect to a common reference',
        ],
        formulas: [
          'I_T = I₁ = I₂ = I₃',
          'R_T = R₁ + R₂ + R₃ + …',
          'E_T = E₁ + E₂ + E₃ + …',
          'P_T = P₁ + P₂ + P₃ + …',
          'E_x = E_T · R_x / R_T',
        ],
        tool: 'networks',
      },
      {
        id: 'parallel',
        title: 'Unit 7 · Parallel Circuits',
        summary: 'A parallel circuit has more than one path for current. Every branch sees the same voltage, the branch currents add, and total resistance is less than the smallest branch.',
        concepts: [
          'Why it matters: more devices are connected in parallel than any other way, including almost every receptacle and lighting outlet in a home',
          'Circuit branch: each separate path for current between the same two points',
          'Load: any device that uses power, such as a lamp, heater or motor',
          'The voltage across every branch is the same as the source voltage',
          'Total current is the sum of the branch currents (Kirchhoff��s current law)',
          'Each added branch is another path, so total resistance decreases and total current increases',
          'Current dividers: current splits between branches in inverse proportion to their resistance, so the lowest resistance carries the most current',
          'An open branch stops only that branch. The others keep working at full voltage',
          'Total power is the sum of the power in each branch',
          'Equal resistors in parallel: R_T = R / N',
        ],
        formulas: [
          'E_T = E₁ = E₂ = E₃',
          'I_T = I₁ + I₂ + I₃ + …',
          '1/R_T = 1/R₁ + 1/R₂ + 1/R₃ + …',
          'R_T = (R₁ · R₂) / (R₁ + R₂)',
          'R_T = R / N',
          'P_T = P₁ + P₂ + P₃ + …',
          'I_x = I_T · R_T / R_x',
        ],
        tool: 'networks',
      },
      {
        id: 'combination',
        title: 'Unit 8 · Combination Circuits',
        summary: 'A combination circuit has some parts in series and some in parallel. Use series rules for the series parts and parallel rules for the parallel parts, then apply Ohm’s law.',
        concepts: [
          'Why it matters: knowing how voltage, current and resistance relate in combination circuits is the basis for troubleshooting real circuits',
          'Use series rules for parts in series: the same current flows through each, and their voltages add',
          'Use parallel rules for parts in parallel: each has the same voltage, and their currents add',
          'Reduce the circuit: start with the parts farthest from the source and combine them into one equivalent resistor at a time',
          'Keep reducing until only one resistance (R_T) is left, then find I_T = E_T / R_T',
          'Work back out: redraw each step and use Ohm’s law to find the voltage, current and power for every part',
          'A shorted series part raises the voltage on the rest of the circuit. An open parallel branch raises total resistance and changes the voltage on the other parts',
          'Check your work: the voltage drops around any path add up to the source voltage, and total power equals the sum of the power in each part',
        ],
        formulas: [
          'Series: R = R₁ + R₂,  I is the same,  E adds',
          'Parallel: R = (R₁ · R₂) / (R₁ + R₂),  E is the same,  I adds',
          'I_T = E_T / R_T',
          'E_x = I_x · R_x',
          'P_T = E_T · I_T = P₁ + P₂ + …',
        ],
        tool: 'networks',
      },
      {
        id: 'theorems',
        title: 'Unit 9 · Kirchhoff’s Laws, Thevenin, Norton & Superposition',
        summary: 'Some circuits are hard to solve with Ohm’s law alone, especially those with more than one power source. Kirchhoff’s laws and the Thevenin, Norton and superposition theorems turn them into simpler problems.',
        concepts: [
          'Why it matters: circuits with more than one source, or a load that keeps changing, are hard to solve by series-parallel reduction alone',
          'Kirchhoff’s voltage law (KVL): around any closed loop, the voltage rises equal the voltage drops, so they add to zero',
          'Kirchhoff’s current law (KCL): the current flowing into a junction (node) equals the current flowing out of it',
          'With KVL and KCL, give each branch a current direction and write one equation per loop or node. A negative answer just means the current flows the other way',
          'Thevenin’s theorem: any two-terminal circuit can be replaced by one voltage source (E_TH) in series with one resistor (R_TH)',
          'To find E_TH, remove the load and find the open-circuit voltage across the terminals. To find R_TH, replace each voltage source with a short and look back into the terminals',
          'Norton’s theorem: the same circuit can be replaced by one current source (I_N) in parallel with one resistor (R_N). R_N equals R_TH',
          'To find I_N, short the load terminals and find the current. Convert between the two with E_TH = I_N · R_N',
          'Superposition: with several sources, find the effect of each source alone (short the other voltage sources, open the other current sources), then add the results, minding their direction',
          'Maximum power is delivered to a load when the load resistance equals R_TH',
          'A Wheatstone bridge is balanced when no current flows through the meter between its midpoints',
        ],
        formulas: [
          'KVL: ΣE_rises = ΣE_drops  (ΣE = 0 around a loop)',
          'KCL: ΣI_in = ΣI_out',
          'I_L = E_TH / (R_TH + R_L)',
          'I_N = E_TH / R_TH,  R_N = R_TH',
          'Max power transfer: R_L = R_TH',
          'R_x = R₃ · (R₂ / R₁)  (balanced bridge)',
        ],
        tool: 'networks',
      },
      {
        id: 'meters',
        title: 'Measuring Instruments',
        summary: 'Connect a voltmeter in parallel and an ammeter in series. Measure resistance only with the circuit de-energized.',
        concepts: [
          'DMMs, clamp-on ammeters and megohmmeters (insulation testers)',
          'Meter loading and input impedance',
          'Shunts for ammeters and multipliers for voltmeters',
        ],
        formulas: ['R_shunt = (I_m · R_m) / (I_T − I_m)'],
      },
      {
        id: 'batteries',
        title: 'Cells & Batteries',
        summary: 'Cells turn chemical energy into electrical energy. Series connection adds voltage and parallel connection adds capacity.',
        concepts: [
          'Primary cells are not rechargeable, secondary cells are',
          'Capacity is rated in amp-hours (Ah)',
          'Internal resistance lowers the terminal voltage under load',
        ],
        formulas: ['V_terminal = E − I · r_internal'],
      },
    ],
  },
  {
    id: 'magnetism',
    title: 'Magnetism & Induction',
    topics: [
      {
        id: 'magnetism',
        title: 'Magnetism & Electromagnetism',
        summary: 'Current produces a magnetic field. Coils with iron cores concentrate the field.',
        concepts: [
          'Left-hand rule for electron flow (right-hand rule for conventional current)',
          'Flux, flux density, permeability and reluctance',
          'Saturation and hysteresis',
        ],
        formulas: ['F_m = N · I  (ampere-turns)', 'B = Φ / A'],
      },
      {
        id: 'induction',
        title: 'Magnetic Induction',
        summary: 'A changing magnetic field induces a voltage. The polarity always opposes the change that caused it (Lenz’s law).',
        concepts: [
          "Faraday's law: induced voltage depends on turns and the rate of change of flux",
          'Factors: number of turns, field strength and speed',
          'Basis of generators and transformers',
        ],
        formulas: ['e = N · ΔΦ / Δt'],
      },
    ],
  },
  {
    id: 'ac',
    title: 'Alternating Current',
    topics: [
      {
        id: 'ac-basics',
        title: 'AC Fundamentals',
        summary: 'A sine wave is described by its peak, peak-to-peak, RMS and average values plus its frequency. Canada uses 60 Hz.',
        concepts: [
          'RMS is the value that does the same work as DC',
          'Period and frequency are reciprocals',
          'Phase angle and phasor diagrams',
        ],
        formulas: ['V_rms = 0.707 · V_peak', 'V_avg = 0.637 · V_peak', 'f = 1 / T'],
        tool: 'ac',
      },
      {
        id: 'inductance',
        title: 'Inductance & Inductive Reactance',
        summary: 'Inductors oppose a change in current. In a pure inductor, current lags voltage by 90°.',
        concepts: [
          'The RL time constant sets the rise and decay time',
          'The circuit is fully charged or discharged after about 5 τ',
          'Q (quality factor) of a coil',
        ],
        formulas: ['X_L = 2πfL', 'τ = L / R', 'Q = X_L / R'],
        tool: 'ac',
      },
      {
        id: 'capacitance',
        title: 'Capacitance & Capacitive Reactance',
        summary: 'Capacitors store charge and oppose a change in voltage. In a pure capacitor, current leads voltage by 90°.',
        concepts: [
          'Capacitance depends on plate area, plate spacing and the dielectric',
          'Series capacitors combine like parallel resistors',
          'Remember ELI the ICE man',
        ],
        formulas: ['X_C = 1 / (2πfC)', 'τ = R · C', 'Q = C · V'],
        tool: 'ac',
      },
      {
        id: 'rlc',
        title: 'RL, RC & RLC Circuits',
        summary: 'Impedance combines resistance and net reactance as vectors. At resonance, X_L = X_C.',
        concepts: [
          'Impedance triangle and power triangle',
          'True power (W), reactive power (VAR) and apparent power (VA)',
          'Power-factor correction with capacitors',
        ],
        formulas: ['Z = √(R² + (X_L − X_C)²)', 'PF = cos θ = P / S', 'f_r = 1 / (2π√(LC))'],
        tool: 'ac',
      },
    ],
  },
  {
    id: 'power',
    title: 'Power Systems & Machines',
    topics: [
      {
        id: 'transformers',
        title: 'Single-Phase Transformers',
        summary: 'Transformers step voltage up or down by the turns ratio while keeping VA about constant.',
        concepts: [
          'Isolation, step-up, step-down and autotransformers',
          'Losses: copper (I²R), eddy current and hysteresis',
          'Polarity markings and parallel connections',
        ],
        formulas: ['E_p / E_s = N_p / N_s = I_s / I_p'],
        tool: 'ac',
      },
      {
        id: 'three-phase',
        title: 'Three-Phase Circuits',
        summary: 'Three voltages are 120° apart. Wye and delta connections relate line and phase values differently.',
        concepts: [
          'Wye: line voltage = √3 × phase voltage, and line current = phase current',
          'Delta: line current = √3 × phase current, and line voltage = phase voltage',
          '600 V and 347/600 V systems are common in Canadian industry',
        ],
        formulas: ['P = √3 · E_L · I_L · PF'],
        tool: 'ac',
      },
      {
        id: 'three-phase-xfmr',
        title: 'Three-Phase Transformers',
        summary: 'Banks connected Δ-Δ, Y-Y, Δ-Y or Y-Δ serve different distribution needs.',
        concepts: [
          'Open-delta carries 57.7% of the full bank rating',
          'A Δ-Y step-down bank gives you a neutral',
          'Phase shift in Δ-Y connections',
        ],
        formulas: ['Open-Δ kVA = 0.577 · (3 × single-unit kVA)'],
      },
      {
        id: 'dc-machines',
        title: 'DC Generators & Motors',
        summary: 'A commutator turns rotating AC into DC. Field connection sets the speed–torque characteristics.',
        concepts: [
          'Series, shunt and compound field connections',
          'Counter-EMF limits armature current at speed',
          'Armature reaction and interpoles',
        ],
        formulas: ['I_a = (E_applied − CEMF) / R_a'],
      },
      {
        id: 'ac-motors',
        title: 'Three-Phase & Single-Phase Motors',
        summary: 'A rotating magnetic field drives induction motors. Slip is the difference between synchronous speed and rotor speed.',
        concepts: [
          'Squirrel-cage, wound-rotor and synchronous motors',
          'Single-phase starting: split-phase, capacitor-start and shaded-pole',
          'Size motor branch circuits and overloads using the CEC rules',
        ],
        formulas: ['n_s = 120 · f / P', 'Slip = (n_s − n_r) / n_s'],
        tool: 'cec',
      },
      {
        id: 'semiconductors',
        title: 'Semiconductors & Control',
        summary: 'Doped silicon forms diodes, transistors and thyristors, which are used for rectification and control.',
        concepts: [
          'PN junction forward and reverse bias, with about 0.7 V drop for silicon',
          'Half-wave, full-wave and bridge rectifiers',
          'SCRs and TRIACs for AC phase control',
        ],
        formulas: ['V_dc ≈ 0.9 · V_rms  (full-wave)'],
      },
    ],
  },
]
