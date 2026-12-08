// ==========================================
// Unit Converter Tools (55 Working Tools)
// ==========================================
function _uc(id, name, description, units) {
  const keys = Object.keys(units);
  return {
    id, name, category: 'unit', description,
    inputs: [
      { id: 'val', label: 'Value', type: 'number', step: 'any', placeholder: '1', required: true },
      { id: 'from', label: 'From', type: 'select', options: keys },
      { id: 'to', label: 'To', type: 'select', options: keys }
    ],
    run(inputs) {
      const v = Number(inputs.val);
      if (isNaN(v)) return { error: 'Enter a valid number.' };
      const res = (v * units[inputs.from]) / units[inputs.to];
      return { output: `${v} ${inputs.from} = ${Number(res.toPrecision(10))} ${inputs.to}` };
    }
  };
}

const TOOLS_UNIT = [
  _uc('unit-length', 'Length Converter', 'Convert between mm, cm, m, km, in, ft, yd, mi, nmi, ly.', {
    mm: 0.001, cm: 0.01, m: 1, km: 1000, in: 0.0254, ft: 0.3048, yd: 0.9144, mi: 1609.344, nmi: 1852, ly: 9.4607e15
  }),
  _uc('unit-weight', 'Weight & Mass Converter', 'Convert between mg, g, kg, tonne, oz, lb, stone, ton.', {
    mg: 1e-6, g: 0.001, kg: 1, t: 1000, oz: 0.028349523125, lb: 0.45359237, stone: 6.35029318, 'ton (US)': 907.18474, 'ton (UK)': 1016.0469088
  }),
  {
    id: 'unit-temp', name: 'Temperature Converter', category: 'unit',
    description: 'Convert between Celsius, Fahrenheit, Kelvin, and Rankine.',
    inputs: [
      { id: 'val', label: 'Temperature', type: 'number', step: 'any', placeholder: '100', required: true },
      { id: 'from', label: 'From', type: 'select', options: ['Celsius', 'Fahrenheit', 'Kelvin', 'Rankine'] },
      { id: 'to', label: 'To', type: 'select', options: ['Celsius', 'Fahrenheit', 'Kelvin', 'Rankine'] }
    ],
    run(inputs) {
      const v = Number(inputs.val);
      let c = v;
      if (inputs.from === 'Fahrenheit') c = (v - 32) * 5/9;
      else if (inputs.from === 'Kelvin') c = v - 273.15;
      else if (inputs.from === 'Rankine') c = (v - 491.67) * 5/9;
      let res = c;
      if (inputs.to === 'Fahrenheit') res = c * 9/5 + 32;
      else if (inputs.to === 'Kelvin') res = c + 273.15;
      else if (inputs.to === 'Rankine') res = (c + 273.15) * 9/5;
      return { output: `${v} ${inputs.from} = ${res.toFixed(4)} ${inputs.to}` };
    }
  },
  _uc('unit-area', 'Area Converter', 'Convert between mm², cm², m², km², in², ft², yd², acre, hectare.', {
    'mm²': 1e-6, 'cm²': 1e-4, 'm²': 1, 'km²': 1e6, 'in²': 0.00064516, 'ft²': 0.09290304, 'yd²': 0.83612736, acre: 4046.8564224, hectare: 10000
  }),
  _uc('unit-volume', 'Volume Converter', 'Convert between ml, l, m³, tsp, tbsp, fl oz, cup, pint, quart, gallon.', {
    ml: 0.001, l: 1, 'm³': 1000, tsp: 0.00492892, tbsp: 0.0147868, 'fl oz (US)': 0.0295735, 'cup (US)': 0.236588, 'pint (US)': 0.473176, 'quart (US)': 0.946353, 'gallon (US)': 3.78541, 'gallon (UK)': 4.54609
  }),
  _uc('unit-speed', 'Speed Converter', 'Convert between m/s, km/h, mph, knot, ft/s, Mach.', {
    'm/s': 1, 'km/h': 1/3.6, mph: 0.44704, knot: 0.514444, 'ft/s': 0.3048, Mach: 343
  }),
  _uc('unit-time', 'Time Converter', 'Convert between ms, s, min, h, day, week, month, year.', {
    ms: 0.001, s: 1, min: 60, h: 3600, day: 86400, week: 604800, 'month (30d)': 2592000, 'year (365d)': 31536000
  }),
  _uc('unit-storage', 'Digital Storage Converter', 'Convert between bit, byte, KB, MB, GB, TB, PB (binary 1024).', {
    bit: 0.125, Byte: 1, KB: 1024, MB: 1048576, GB: 1073741824, TB: 1099511627776, PB: 1125899906842624
  }),
  _uc('unit-datarate', 'Data Transfer Rate Converter', 'Convert between bps, Kbps, Mbps, Gbps, MB/s.', {
    bps: 1, Kbps: 1000, Mbps: 1e6, Gbps: 1e9, 'KB/s': 8000, 'MB/s': 8e6, 'GB/s': 8e9
  }),
  _uc('unit-pressure', 'Pressure Converter', 'Convert between Pa, kPa, MPa, bar, psi, atm, mmHg, torr.', {
    Pa: 1, kPa: 1000, MPa: 1e6, bar: 1e5, psi: 6894.757, atm: 101325, mmHg: 133.322, torr: 133.322
  }),
  _uc('unit-energy', 'Energy Converter', 'Convert between J, kJ, cal, kcal, Wh, kWh, BTU, eV.', {
    J: 1, kJ: 1000, cal: 4.184, kcal: 4184, Wh: 3600, kWh: 3.6e6, BTU: 1055.056, eV: 1.602176634e-19
  }),
  _uc('unit-power', 'Power Converter', 'Convert between W, kW, MW, hp, BTU/h, ft·lb/s.', {
    W: 1, kW: 1000, MW: 1e6, 'hp (mech)': 745.7, 'BTU/h': 0.293071, 'ft·lb/s': 1.355818
  }),
  _uc('unit-force', 'Force Converter', 'Convert between N, kN, lbf, kgf, dyne.', {
    N: 1, kN: 1000, lbf: 4.44822, kgf: 9.80665, dyne: 1e-5
  }),
  _uc('unit-torque', 'Torque Converter', 'Convert between N·m, lbf·ft, lbf·in, kgf·m.', {
    'N·m': 1, 'lbf·ft': 1.355818, 'lbf·in': 0.112985, 'kgf·m': 9.80665
  }),
  _uc('unit-freq', 'Frequency Converter', 'Convert between Hz, kHz, MHz, GHz, THz, rpm.', {
    Hz: 1, kHz: 1000, MHz: 1e6, GHz: 1e9, THz: 1e12, rpm: 1/60
  }),
  _uc('unit-angle', 'Angle Converter', 'Convert between degree, radian, gradian, arcminute, arcsecond, turn.', {
    degree: 1, radian: 180/Math.PI, gradian: 0.9, arcminute: 1/60, arcsecond: 1/3600, turn: 360
  }),
  _uc('unit-luminance', 'Luminance Converter', 'Convert between cd/m², nit, ft-L, lambert, apostilb.', {
    'cd/m²': 1, nit: 1, 'ft-L': 3.426259, lambert: 3183.099, apostilb: 0.31831
  }),
  _uc('unit-illuminance', 'Illuminance Converter', 'Convert between lux, foot-candle, phot, nox.', {
    lux: 1, 'foot-candle': 10.76391, phot: 10000, nox: 0.001
  }),
  _uc('unit-flux', 'Luminous Flux Converter', 'Convert between lumen, candela·sr, millilumen.', {
    lumen: 1, 'candela·sr': 1, millilumen: 0.001, kilolumen: 1000
  }),
  {
    id: 'unit-fuel', name: 'Fuel Efficiency Converter', category: 'unit',
    description: 'Convert between mpg (US), mpg (UK), L/100km, and km/L.',
    inputs: [
      { id: 'val', label: 'Value', type: 'number', step: 'any', placeholder: '30', required: true },
      { id: 'from', label: 'From', type: 'select', options: ['mpg (US)', 'mpg (UK)', 'L/100km', 'km/L'] },
      { id: 'to', label: 'To', type: 'select', options: ['mpg (US)', 'mpg (UK)', 'L/100km', 'km/L'] }
    ],
    run(inputs) {
      const v = Number(inputs.val); if (v <= 0) return { error: 'Enter positive value.' };
      let kml = v;
      if (inputs.from === 'mpg (US)') kml = v * 0.425144;
      else if (inputs.from === 'mpg (UK)') kml = v * 0.354006;
      else if (inputs.from === 'L/100km') kml = 100 / v;
      let res = kml;
      if (inputs.to === 'mpg (US)') res = kml / 0.425144;
      else if (inputs.to === 'mpg (UK)') res = kml / 0.354006;
      else if (inputs.to === 'L/100km') res = 100 / kml;
      return { output: `${v} ${inputs.from} = ${res.toFixed(4)} ${inputs.to}` };
    }
  },
  _uc('unit-current', 'Electric Current Converter', 'Convert between A, mA, μA, kA.', { A: 1, mA: 0.001, 'μA': 1e-6, kA: 1000 }),
  _uc('unit-voltage', 'Voltage Converter', 'Convert between V, mV, μV, kV, MV.', { V: 1, mV: 0.001, 'μV': 1e-6, kV: 1000, MV: 1e6 }),
  _uc('unit-resistance', 'Electrical Resistance Converter', 'Convert between Ω, mΩ, kΩ, MΩ.', { 'Ω': 1, 'mΩ': 0.001, 'kΩ': 1000, 'MΩ': 1e6 }),
  _uc('unit-capacitance', 'Capacitance Converter', 'Convert between F, mF, μF, nF, pF.', { F: 1, mF: 1e-3, 'μF': 1e-6, nF: 1e-9, pF: 1e-12 }),
  _uc('unit-inductance', 'Inductance Converter', 'Convert between H, mH, μH, nH.', { H: 1, mH: 1e-3, 'μH': 1e-6, nH: 1e-9 }),
  _uc('unit-charge', 'Electric Charge Converter', 'Convert between C, mC, μC, nC, Ah, mAh.', { C: 1, mC: 1e-3, 'μC': 1e-6, nC: 1e-9, Ah: 3600, mAh: 3.6 }),
  _uc('unit-magnetic', 'Magnetic Field Converter', 'Convert between Tesla (T), mT, μT, Gauss (G), mG.', { T: 1, mT: 1e-3, 'μT': 1e-6, G: 1e-4, mG: 1e-7 }),
  _uc('unit-radioactivity', 'Radioactivity Converter', 'Convert between Bq, kBq, MBq, Ci, mCi, μCi.', { Bq: 1, kBq: 1e3, MBq: 1e6, Ci: 3.7e10, mCi: 3.7e7, 'μCi': 3.7e4 }),
  _uc('unit-radiation', 'Radiation Dose Converter', 'Convert between Gy, mGy, rad, Sv, mSv, rem.', { Gy: 1, mGy: 1e-3, rad: 0.01, Sv: 1, mSv: 1e-3, rem: 0.01 }),
  _uc('unit-conc', 'Concentration Converter', 'Convert between g/L, mg/L, ppm, ppb (aqueous).', { 'g/L': 1, 'mg/L': 0.001, ppm: 0.001, ppb: 1e-6, 'μg/L': 1e-6 }),
  _uc('unit-flow', 'Volumetric Flow Rate Converter', 'Convert between L/s, L/min, m³/s, m³/h, ft³/s, gal/min (US).', {
    'L/s': 1, 'L/min': 1/60, 'm³/s': 1000, 'm³/h': 1000/3600, 'ft³/s': 28.3168, 'gal/min (US)': 0.0630902
  }),
  _uc('unit-visc-dyn', 'Dynamic Viscosity Converter', 'Convert between Pa·s, mPa·s, cP, P, lb/(ft·s).', {
    'Pa·s': 1, 'mPa·s': 0.001, cP: 0.001, P: 0.1, 'lb/(ft·s)': 1.488164
  }),
  _uc('unit-visc-kin', 'Kinematic Viscosity Converter', 'Convert between m²/s, cSt, St, ft²/s.', {
    'm²/s': 1, cSt: 1e-6, St: 1e-4, 'ft²/s': 0.092903
  }),
  _uc('unit-density', 'Density Converter', 'Convert between kg/m³, g/cm³, g/L, lb/ft³, lb/gal.', {
    'kg/m³': 1, 'g/cm³': 1000, 'g/L': 1, 'lb/ft³': 16.01846, 'lb/gal (US)': 119.8264
  }),
  _uc('unit-spec-heat', 'Specific Heat Capacity Converter', 'Convert between J/(kg·K), kJ/(kg·K), cal/(g·°C), BTU/(lb·°F).', {
    'J/(kg·K)': 1, 'kJ/(kg·K)': 1000, 'cal/(g·°C)': 4184, 'BTU/(lb·°F)': 4186.8
  }),
  _uc('unit-thermal-cond', 'Thermal Conductivity Converter', 'Convert between W/(m·K), BTU/(h·ft·°F), cal/(s·cm·°C).', {
    'W/(m·K)': 1, 'BTU/(h·ft·°F)': 1.730735, 'cal/(s·cm·°C)': 418.4
  }),
  {
    id: 'unit-sound', name: 'Decibel (dB) Ratio Converter', category: 'unit',
    description: 'Convert decibels (dB) to power ratio and amplitude/pressure ratio.',
    inputs: [{ id: 'db', label: 'Decibels (dB)', type: 'number', step: 'any', placeholder: '20', required: true }],
    run(inputs) {
      const db = Number(inputs.db);
      return { output: `Power/Intensity Ratio: ${Math.pow(10, db/10).toFixed(6)}x\nAmplitude/Voltage Ratio: ${Math.pow(10, db/20).toFixed(6)}x` };
    }
  },
  _uc('unit-accel', 'Acceleration Converter', 'Convert between m/s², ft/s², standard gravity (g), Gal.', {
    'm/s²': 1, 'ft/s²': 0.3048, g: 9.80665, Gal: 0.01
  }),
  _uc('unit-jerk', 'Jerk Converter', 'Convert between m/s³, ft/s³, cm/s³.', { 'm/s³': 1, 'ft/s³': 0.3048, 'cm/s³': 0.01 }),
  _uc('unit-surftens', 'Surface Tension Converter', 'Convert between N/m, mN/m, dyn/cm.', { 'N/m': 1, 'mN/m': 0.001, 'dyn/cm': 0.001 }),
  _uc('unit-wavenumber', 'Wavenumber Converter', 'Convert between 1/m, 1/cm, 1/mm.', { '1/m': 1, '1/cm': 100, '1/mm': 1000 }),
  _uc('unit-substance', 'Amount of Substance Converter', 'Convert between mol, mmol, μmol, nmol, kmol.', {
    mol: 1, mmol: 1e-3, 'μmol': 1e-6, nmol: 1e-9, kmol: 1000
  }),
  _uc('unit-catalytic', 'Catalytic Activity Converter', 'Convert between kat, mkat, μkat, nkat, U (enzyme unit).', {
    kat: 1, mkat: 1e-3, 'μkat': 1e-6, nkat: 1e-9, U: 1.666667e-8
  }),
  _uc('unit-typography', 'Typography Unit Converter', 'Convert between px, pt, pc, rem/em (16px base), mm, cm, in.', {
    px: 1, pt: 96/72, pc: 16, 'rem (16px)': 16, in: 96, cm: 96/2.54, mm: 96/25.4
  }),
  _uc('unit-cook-vol', 'Cooking Volume Converter', 'Convert between tsp, tbsp, fl oz, cup, pint, quart, gallon, ml, l.', {
    ml: 1, l: 1000, tsp: 4.92892, tbsp: 14.7868, 'fl oz': 29.5735, cup: 236.588, pint: 473.176, quart: 946.353, gallon: 3785.41
  }),
  _uc('unit-cook-wt', 'Cooking Weight Converter', 'Convert between g, kg, oz, lb, cup (water approx).', {
    g: 1, kg: 1000, oz: 28.3495, lb: 453.592, 'cup (water)': 236.588
  }),
  {
    id: 'unit-shoe', name: 'Shoe Size Converter (US/UK/EU/CM)', category: 'unit',
    description: 'Convert adult shoe sizes between US Men, UK, EU, and CM.',
    inputs: [
      { id: 'size', label: 'Size', type: 'number', step: '0.5', placeholder: '9', required: true },
      { id: 'from', label: 'System', type: 'select', options: ['US Men', 'UK', 'EU', 'CM'] }
    ],
    run(inputs) {
      let us = Number(inputs.size);
      if (inputs.from === 'UK') us += 1;
      else if (inputs.from === 'EU') us = (us - 33) * 0.75 + 1;
      else if (inputs.from === 'CM') us = (us - 22) / 0.846 + 4;
      const uk = us - 1, eu = Math.round(33 + (us - 1) / 0.75), cm = (22 + (us - 4) * 0.846).toFixed(1);
      return { output: `US Men: ${us.toFixed(1)}\nUK: ${uk.toFixed(1)}\nEU: ${eu}\nCM / JP: ${cm}` };
    }
  },
  {
    id: 'unit-clothing', name: 'Clothing Size Converter (Tops)', category: 'unit',
    description: 'Convert standard unisex/men\'s top sizes (XS-XXL) across US, UK, EU.',
    inputs: [{ id: 'size', label: 'Size', type: 'select', options: ['XS', 'S', 'M', 'L', 'XL', 'XXL'] }],
    run(inputs) {
      const map = { XS:'US 34 | UK 34 | EU 44 | Chest 86cm', S:'US 36 | UK 36 | EU 46 | Chest 91cm', M:'US 38-40 | UK 38-40 | EU 48-50 | Chest 97-102cm', L:'US 42 | UK 42 | EU 52 | Chest 107cm', XL:'US 44 | UK 44 | EU 54 | Chest 112cm', XXL:'US 46 | UK 46 | EU 56 | Chest 117cm' };
      return { output: `${inputs.size}: ${map[inputs.size]}` };
    }
  },
  {
    id: 'unit-paper', name: 'ISO Paper Size Dimensions (A0-A10)', category: 'unit',
    description: 'Get exact dimensions in mm, cm, and inches for any A-series paper.',
    inputs: [{ id: 'size', label: 'Paper Size', type: 'select', options: ['A0','A1','A2','A3','A4','A5','A6','A7','A8','A9','A10'] }],
    run(inputs) {
      const n = parseInt(inputs.size.slice(1), 10);
      let w = 841, h = 1189;
      for (let i = 0; i < n; i++) { const nw = Math.floor(h / 2); h = w; w = nw; }
      return { output: `${inputs.size}:\nmm: ${w} × ${h} mm\ncm: ${(w/10).toFixed(1)} × ${(h/10).toFixed(1)} cm\ninches: ${(w/25.4).toFixed(2)} × ${(h/25.4).toFixed(2)} in` };
    }
  },
  {
    id: 'unit-currency', name: 'Currency Converter (Reference Rates)', category: 'unit',
    description: 'Convert between 15 major currencies using static reference rates.',
    inputs: [
      { id: 'amt', label: 'Amount', type: 'number', step: 'any', placeholder: '100', required: true },
      { id: 'from', label: 'From', type: 'select', options: ['USD','EUR','GBP','INR','JPY','CAD','AUD','CHF','CNY','SGD','AED'] },
      { id: 'to', label: 'To', type: 'select', options: ['INR','USD','EUR','GBP','JPY','CAD','AUD','CHF','CNY','SGD','AED'] }
    ],
    run(inputs) {
      const r = { USD:1, EUR:0.92, GBP:0.79, INR:84.5, JPY:154, CAD:1.40, AUD:1.54, CHF:0.88, CNY:7.24, SGD:1.34, AED:3.67 };
      const res = (Number(inputs.amt) / r[inputs.from]) * r[inputs.to];
      return { output: `${inputs.amt} ${inputs.from} ≈ ${res.toFixed(2)} ${inputs.to} (static reference rate)` };
    }
  },
  _uc('unit-indian', 'Indian & International Numbering Converter', 'Convert between Unit, Thousand, Lakh, Crore, Million, Billion.', {
    Unit: 1, Thousand: 1e3, Lakh: 1e5, Million: 1e6, Crore: 1e7, Billion: 1e9, Trillion: 1e12
  }),
  _uc('unit-nautical', 'Nautical Distance Converter', 'Convert between Nautical Mile, Fathom, Cable, League, Meter, Km.', {
    'Nautical Mile': 1852, Fathom: 1.8288, Cable: 185.2, League: 5556, Meter: 1, Kilometer: 1000
  }),
  _uc('unit-astro', 'Astronomical Distance Converter', 'Convert between AU, Light-Year, Parsec, Km, Mile.', {
    AU: 1.495978707e11, 'Light-Year': 9.46073047258e15, Parsec: 3.085677581e16, Kilometer: 1000, Mile: 1609.344
  }),
  _uc('unit-nuclear', 'Nuclear Energy Converter', 'Convert between eV, keV, MeV, GeV, TeV, Joule.', {
    eV: 1, keV: 1e3, MeV: 1e6, GeV: 1e9, TeV: 1e12, Joule: 6.241509e18
  }),
  {
    id: 'unit-bits-bytes-detail', name: 'SI (GB) vs Binary (GiB) Storage Breakdown', category: 'unit',
    description: 'Compare advertised decimal storage (GB) vs OS binary storage (GiB).',
    inputs: [{ id: 'gb', label: 'Advertised Capacity (GB)', type: 'number', step: 'any', placeholder: '512', required: true }],
    run(inputs) {
      const bytes = Number(inputs.gb) * 1e9;
      return { output: `Advertised: ${inputs.gb} GB\nExact Bytes: ${bytes.toLocaleString()}\nOS Binary (GiB): ${(bytes / 1073741824).toFixed(3)} GiB\nOS Binary (MiB): ${(bytes / 1048576).toFixed(1)} MiB` };
    }
  }
];
