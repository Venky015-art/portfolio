// Chapter groupings organize the app's topic list; the official syllabus remains authoritative.
export const chapters = {
  maths: [
    { title: 'Linear Algebra', topics: ['Linear Algebra'] },
    { title: 'Calculus and Differential Equations', topics: ['Calculus', 'Differential Equations'] },
    { title: 'Complex Analysis', topics: ['Complex Analysis'] },
    { title: 'Probability and Statistics', topics: ['Probability & Statistics'] },
  ],
  aptitude: [
    { title: 'Verbal and Numerical Ability', topics: ['Verbal Ability', 'Numerical Ability'] },
  ],
  network: [
    { title: 'Circuit Elements and Analysis', topics: ['Network Elements & Circuit Analysis'] },
    { title: 'Network Theorems', topics: ['Network Theorems'] },
    { title: 'Circuit Response', topics: ['Transient Analysis', 'Sinusoidal Steady State & Resonance'] },
    { title: 'Network Functions', topics: ['Two-Port Networks'] },
  ],
  signals: [
    { title: 'Signal Representation', topics: ['Signal Representation'] },
    { title: 'Linear Time-Invariant Systems', topics: ['LTI Systems'] },
    { title: 'Transform Methods', topics: ['Fourier Series & Transform', 'Laplace & Z-Transform'] },
    { title: 'Sampling', topics: ['Sampling'] },
  ],
  devices: [
    { title: 'Semiconductor Fundamentals', topics: ['Semiconductor Physics', 'P-N Junctions'] },
    { title: 'Electronic Devices', topics: ['Diode Circuits', 'BJT Operation', 'MOSFET Operation'] },
  ],
  analog: [
    { title: 'Diodes and Amplifiers', topics: ['Diode Applications', 'BJT & MOSFET Amplifiers'] },
    { title: 'Feedback and Op-Amps', topics: ['Feedback Amplifiers', 'Operational Amplifiers'] },
    { title: 'Oscillators and Filters', topics: ['Oscillators & Filters'] },
  ],
  digital: [
    { title: 'Number Systems and Logic', topics: ['Number Systems & Codes', 'Boolean Algebra'] },
    { title: 'Circuit Design', topics: ['Combinational Circuits', 'Sequential Circuits'] },
    { title: 'Data Conversion', topics: ['ADC & DAC'] },
  ],
  control: [
    { title: 'System Modelling and Response', topics: ['System Modelling', 'Time Response'] },
    { title: 'Stability and Design', topics: ['Stability Analysis', 'Frequency Response', 'Compensation & Controllers'] },
  ],
  communication: [
    { title: 'Analogue Communication', topics: ['Amplitude Modulation', 'Angle Modulation'] },
    { title: 'Noise and Digital Communication', topics: ['Random Processes & Noise', 'Digital Modulation', 'Information Theory'] },
  ],
  electromagnetics: [
    { title: 'Static Fields and Maxwell Equations', topics: ['Electrostatics', 'Magnetostatics', 'Maxwell’s Equations'] },
    { title: 'Waves and Guided Media', topics: ['Plane Waves', 'Transmission Lines & Waveguides'] },
  ],
};
