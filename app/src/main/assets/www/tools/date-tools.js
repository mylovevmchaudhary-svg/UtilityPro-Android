// ==========================================
// Date & Time Tools (55 Working Tools)
// ==========================================
const TOOLS_DATE = [
  {
    id: 'date-diff',
    name: 'Date Difference Calculator',
    category: 'date',
    description: 'Calculate exact difference in days, weeks, months, and years between two dates.',
    inputs: [
      { id: 'd1', label: 'Start Date (YYYY-MM-DD)', type: 'date', required: true },
      { id: 'd2', label: 'End Date (YYYY-MM-DD)', type: 'date', required: true }
    ],
    run(inputs) {
      const a = new Date(inputs.d1), b = new Date(inputs.d2);
      if (isNaN(a) || isNaN(b)) return { error: 'Please enter valid dates.' };
      const diffMs = Math.abs(b - a);
      const days = Math.floor(diffMs / 86400000);
      const weeks = (days / 7).toFixed(2);
      const months = (days / 30.4375).toFixed(2);
      const years = (days / 365.25).toFixed(2);
      return { output: `Days: ${days}\nWeeks: ${weeks}\nMonths (approx): ${months}\nYears (approx): ${years}\nHours: ${days * 24}\nMinutes: ${days * 1440}` };
    }
  },
  {
    id: 'add-days',
    name: 'Add Days to Date',
    category: 'date',
    description: 'Add a specified number of days to any date.',
    inputs: [
      { id: 'date', label: 'Start Date', type: 'date', required: true },
      { id: 'days', label: 'Days to Add', type: 'number', placeholder: '30', required: true }
    ],
    run(inputs) {
      const d = new Date(inputs.date);
      if (isNaN(d)) return { error: 'Invalid date.' };
      d.setDate(d.getDate() + Number(inputs.days));
      return { output: `Result Date: ${d.toISOString().split('T')[0]}\nDay: ${d.toLocaleDateString('en-US', { weekday: 'long' })}\nFull: ${d.toDateString()}` };
    }
  },
  {
    id: 'subtract-days',
    name: 'Subtract Days from Date',
    category: 'date',
    description: 'Subtract a specified number of days from any date.',
    inputs: [
      { id: 'date', label: 'Start Date', type: 'date', required: true },
      { id: 'days', label: 'Days to Subtract', type: 'number', placeholder: '15', required: true }
    ],
    run(inputs) {
      const d = new Date(inputs.date);
      if (isNaN(d)) return { error: 'Invalid date.' };
      d.setDate(d.getDate() - Number(inputs.days));
      return { output: `Result Date: ${d.toISOString().split('T')[0]}\nDay: ${d.toLocaleDateString('en-US', { weekday: 'long' })}\nFull: ${d.toDateString()}` };
    }
  },
  {
    id: 'age-calculator',
    name: 'Age Calculator',
    category: 'date',
    description: 'Calculate exact age in years, months, days, and total days lived.',
    inputs: [
      { id: 'dob', label: 'Date of Birth', type: 'date', required: true }
    ],
    run(inputs) {
      const dob = new Date(inputs.dob);
      const now = new Date();
      if (isNaN(dob)) return { error: 'Invalid date of birth.' };
      if (dob > now) return { error: 'Date of birth cannot be in the future.' };
      let years = now.getFullYear() - dob.getFullYear();
      let months = now.getMonth() - dob.getMonth();
      let days = now.getDate() - dob.getDate();
      if (days < 0) {
        months--;
        const prevMonth = new Date(now.getFullYear(), now.getMonth(), 0);
        days += prevMonth.getDate();
      }
      if (months < 0) { years--; months += 12; }
      const totalDays = Math.floor((now - dob) / 86400000);
      return { output: `Exact Age: ${years} years, ${months} months, ${days} days\nTotal Months: ${years * 12 + months}\nTotal Weeks: ${Math.floor(totalDays / 7)}\nTotal Days: ${totalDays.toLocaleString()}\nTotal Hours: ${(totalDays * 24).toLocaleString()}` };
    }
  },
  {
    id: 'day-of-week',
    name: 'Day of Week Finder',
    category: 'date',
    description: 'Find the day of the week for any given date.',
    inputs: [{ id: 'date', label: 'Date', type: 'date', required: true }],
    run(inputs) {
      const d = new Date(inputs.date + 'T00:00:00');
      if (isNaN(d)) return { error: 'Invalid date.' };
      const day = d.toLocaleDateString('en-US', { weekday: 'long' });
      const isWeekend = d.getDay() === 0 || d.getDay() === 6;
      return { output: `Date: ${inputs.date}\nDay of Week: ${day}\nType: ${isWeekend ? 'Weekend' : 'Weekday'}` };
    }
  },
  {
    id: 'week-number',
    name: 'ISO Week Number Finder',
    category: 'date',
    description: 'Find the ISO 8601 week number (1-53) for any date.',
    inputs: [{ id: 'date', label: 'Date', type: 'date', required: true }],
    run(inputs) {
      const d = new Date(inputs.date + 'T00:00:00');
      if (isNaN(d)) return { error: 'Invalid date.' };
      const tmp = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()));
      const dayNum = tmp.getUTCDay() || 7;
      tmp.setUTCDate(tmp.getUTCDate() + 4 - dayNum);
      const yearStart = new Date(Date.UTC(tmp.getUTCFullYear(), 0, 1));
      const weekNo = Math.ceil((((tmp - yearStart) / 86400000) + 1) / 7);
      return { output: `ISO Week Number: Week ${weekNo} of ${tmp.getUTCFullYear()}` };
    }
  },
  {
    id: 'days-until',
    name: 'Days Until Date',
    category: 'date',
    description: 'Count how many days remain until a future date.',
    inputs: [{ id: 'date', label: 'Target Date', type: 'date', required: true }],
    run(inputs) {
      const target = new Date(inputs.date + 'T00:00:00');
      const today = new Date(); today.setHours(0, 0, 0, 0);
      if (isNaN(target)) return { error: 'Invalid date.' };
      const diff = Math.ceil((target - today) / 86400000);
      if (diff < 0) return { output: `That date was ${Math.abs(diff)} day(s) ago.` };
      if (diff === 0) return { output: `That date is today!` };
      return { output: `${diff} day(s) remaining until ${inputs.date}\n(${(diff / 7).toFixed(1)} weeks)` };
    }
  },
  {
    id: 'days-since',
    name: 'Days Since Date',
    category: 'date',
    description: 'Count how many days have passed since a past date.',
    inputs: [{ id: 'date', label: 'Past Date', type: 'date', required: true }],
    run(inputs) {
      const past = new Date(inputs.date + 'T00:00:00');
      const today = new Date(); today.setHours(0, 0, 0, 0);
      if (isNaN(past)) return { error: 'Invalid date.' };
      const diff = Math.floor((today - past) / 86400000);
      if (diff < 0) return { output: `That date is ${Math.abs(diff)} day(s) in the future.` };
      return { output: `${diff} day(s) have passed since ${inputs.date}\n(${(diff / 365.25).toFixed(2)} years)` };
    }
  },
  {
    id: 'unix-to-date',
    name: 'Unix Timestamp to Date',
    category: 'date',
    description: 'Convert a Unix timestamp (seconds or milliseconds) to human-readable date.',
    inputs: [{ id: 'ts', label: 'Unix Timestamp', type: 'number', placeholder: '1700000000', required: true }],
    run(inputs) {
      let ts = Number(inputs.ts);
      if (isNaN(ts)) return { error: 'Invalid timestamp.' };
      if (Math.abs(ts) < 1e12) ts *= 1000;
      const d = new Date(ts);
      if (isNaN(d)) return { error: 'Timestamp out of range.' };
      return { output: `UTC: ${d.toUTCString()}\nISO 8601: ${d.toISOString()}\nLocal: ${d.toString()}` };
    }
  },
  {
    id: 'date-to-unix',
    name: 'Date to Unix Timestamp',
    category: 'date',
    description: 'Convert a date and time to Unix timestamp (seconds & milliseconds).',
    inputs: [
      { id: 'date', label: 'Date', type: 'date', required: true },
      { id: 'time', label: 'Time (HH:MM:SS)', type: 'text', placeholder: '00:00:00' }
    ],
    run(inputs) {
      const t = inputs.time ? inputs.time.trim() : '00:00:00';
      const d = new Date(`${inputs.date}T${t}Z`);
      if (isNaN(d)) return { error: 'Invalid date or time.' };
      return { output: `Unix (seconds): ${Math.floor(d.getTime() / 1000)}\nUnix (milliseconds): ${d.getTime()}\nISO: ${d.toISOString()}` };
    }
  },
  {
    id: 'iso-formatter',
    name: 'ISO 8601 Formatter',
    category: 'date',
    description: 'Format any date string into standard ISO 8601 formats.',
    inputs: [{ id: 'str', label: 'Date/Time String', type: 'text', placeholder: '2026-11-30 14:30:00', required: true }],
    run(inputs) {
      const d = new Date(inputs.str);
      if (isNaN(d)) return { error: 'Could not parse date string.' };
      return { output: `ISO 8601 (UTC): ${d.toISOString()}\nDate Only: ${d.toISOString().split('T')[0]}\nUTC String: ${d.toUTCString()}` };
    }
  },
  {
    id: 'date-format-converter',
    name: 'Date Format Converter',
    category: 'date',
    description: 'Convert a date into DD/MM/YYYY, MM-DD-YYYY, YYYY.MM.DD, and long formats.',
    inputs: [{ id: 'date', label: 'Date', type: 'date', required: true }],
    run(inputs) {
      const d = new Date(inputs.date + 'T00:00:00');
      if (isNaN(d)) return { error: 'Invalid date.' };
      const dd = String(d.getDate()).padStart(2, '0');
      const mm = String(d.getMonth() + 1).padStart(2, '0');
      const yyyy = d.getFullYear();
      return { output: `ISO (YYYY-MM-DD): ${yyyy}-${mm}-${dd}\nDD/MM/YYYY: ${dd}/${mm}/${yyyy}\nMM/DD/YYYY: ${mm}/${dd}/${yyyy}\nYYYY.MM.DD: ${yyyy}.${mm}.${dd}\nLong: ${d.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}` };
    }
  },
  {
    id: 'timezone-converter',
    name: 'Time Zone Converter',
    category: 'date',
    description: 'Convert a date/time between major IANA timezones.',
    inputs: [
      { id: 'dt', label: 'Date & Time (YYYY-MM-DD HH:MM)', type: 'text', placeholder: '2026-11-30 14:30', required: true },
      { id: 'tz', label: 'Target Timezone', type: 'select', options: ['UTC', 'America/New_York', 'America/Los_Angeles', 'Europe/London', 'Europe/Paris', 'Asia/Kolkata', 'Asia/Tokyo', 'Australia/Sydney'] }
    ],
    run(inputs) {
      const d = new Date(inputs.dt);
      if (isNaN(d)) return { error: 'Invalid date/time.' };
      const fmt = new Intl.DateTimeFormat('en-US', {
        timeZone: inputs.tz, year: 'numeric', month: 'short', day: '2-digit',
        hour: '2-digit', minute: '2-digit', second: '2-digit', timeZoneName: 'short'
      }).format(d);
      return { output: `Input (Local): ${d.toString()}\nTarget (${inputs.tz}): ${fmt}` };
    }
  },
  {
    id: 'business-days',
    name: 'Business Days Calculator',
    category: 'date',
    description: 'Count working weekdays (Mon-Fri) between two dates.',
    inputs: [
      { id: 'd1', label: 'Start Date', type: 'date', required: true },
      { id: 'd2', label: 'End Date', type: 'date', required: true }
    ],
    run(inputs) {
      let a = new Date(inputs.d1 + 'T00:00:00'), b = new Date(inputs.d2 + 'T00:00:00');
      if (isNaN(a) || isNaN(b)) return { error: 'Invalid dates.' };
      if (a > b) [a, b] = [b, a];
      let business = 0, weekends = 0;
      const cur = new Date(a);
      while (cur <= b) {
        const day = cur.getDay();
        if (day === 0 || day === 6) weekends++;
        else business++;
        cur.setDate(cur.getDate() + 1);
      }
      return { output: `Business Days (Mon-Fri): ${business}\nWeekend Days: ${weekends}\nTotal Days (inclusive): ${business + weekends}` };
    }
  },
  {
    id: 'add-business-days',
    name: 'Add Business Days',
    category: 'date',
    description: 'Add N working days (skipping weekends) to a date.',
    inputs: [
      { id: 'date', label: 'Start Date', type: 'date', required: true },
      { id: 'days', label: 'Business Days to Add', type: 'number', placeholder: '10', required: true }
    ],
    run(inputs) {
      const d = new Date(inputs.date + 'T00:00:00');
      let n = parseInt(inputs.days, 10);
      if (isNaN(d) || isNaN(n)) return { error: 'Invalid input.' };
      const step = n >= 0 ? 1 : -1;
      let rem = Math.abs(n);
      while (rem > 0) {
        d.setDate(d.getDate() + step);
        if (d.getDay() !== 0 && d.getDay() !== 6) rem--;
      }
      return { output: `Result Date: ${d.toISOString().split('T')[0]} (${d.toLocaleDateString('en-US', { weekday: 'long' })})` };
    }
  },
  {
    id: 'leap-year',
    name: 'Leap Year Checker',
    category: 'date',
    description: 'Check if a year is a leap year and find nearby leap years.',
    inputs: [{ id: 'year', label: 'Year', type: 'number', placeholder: '2024', required: true }],
    run(inputs) {
      const y = parseInt(inputs.year, 10);
      if (isNaN(y)) return { error: 'Invalid year.' };
      const isLeap = (yr) => (yr % 4 === 0 && yr % 100 !== 0) || (yr % 400 === 0);
      let next = y + 1; while (!isLeap(next)) next++;
      let prev = y - 1; while (!isLeap(prev)) prev--;
      return { output: `Year ${y}: ${isLeap(y) ? 'IS a Leap Year (366 days)' : 'NOT a Leap Year (365 days)'}\nPrevious Leap Year: ${prev}\nNext Leap Year: ${next}` };
    }
  },
  {
    id: 'days-in-month',
    name: 'Days in Month Calculator',
    category: 'date',
    description: 'Find how many days are in a specific month and year.',
    inputs: [
      { id: 'month', label: 'Month (1-12)', type: 'number', min: 1, max: 12, placeholder: '2', required: true },
      { id: 'year', label: 'Year', type: 'number', placeholder: '2024', required: true }
    ],
    run(inputs) {
      const m = parseInt(inputs.month, 10), y = parseInt(inputs.year, 10);
      if (m < 1 || m > 12 || isNaN(y)) return { error: 'Enter month 1-12 and valid year.' };
      const days = new Date(y, m, 0).getDate();
      const name = new Date(y, m - 1, 1).toLocaleDateString('en-US', { month: 'long' });
      return { output: `${name} ${y} has ${days} days.` };
    }
  },
  {
    id: 'quarter-of-year',
    name: 'Quarter of Year Finder',
    category: 'date',
    description: 'Determine which quarter (Q1-Q4) a date falls into.',
    inputs: [{ id: 'date', label: 'Date', type: 'date', required: true }],
    run(inputs) {
      const d = new Date(inputs.date + 'T00:00:00');
      if (isNaN(d)) return { error: 'Invalid date.' };
      const q = Math.floor(d.getMonth() / 3) + 1;
      return { output: `Date: ${inputs.date}\nQuarter: Q${q} ${d.getFullYear()}` };
    }
  },
  {
    id: 'first-last-month',
    name: 'First & Last Day of Month',
    category: 'date',
    description: 'Find the first and last day of the month for any date.',
    inputs: [{ id: 'date', label: 'Date', type: 'date', required: true }],
    run(inputs) {
      const d = new Date(inputs.date + 'T00:00:00');
      if (isNaN(d)) return { error: 'Invalid date.' };
      const first = new Date(d.getFullYear(), d.getMonth(), 1);
      const last = new Date(d.getFullYear(), d.getMonth() + 1, 0);
      return { output: `First Day: ${first.toDateString()}\nLast Day: ${last.toDateString()}\nTotal Days: ${last.getDate()}` };
    }
  },
  {
    id: 'first-last-year',
    name: 'First & Last Day of Year',
    category: 'date',
    description: 'Get the first and last day of a given year.',
    inputs: [{ id: 'year', label: 'Year', type: 'number', placeholder: '2026', required: true }],
    run(inputs) {
      const y = parseInt(inputs.year, 10);
      if (isNaN(y)) return { error: 'Invalid year.' };
      const first = new Date(y, 0, 1);
      const last = new Date(y, 11, 31);
      return { output: `First Day: ${first.toDateString()}\nLast Day: ${last.toDateString()}` };
    }
  },
  {
    id: 'time-duration',
    name: 'Time Duration Adder',
    category: 'date',
    description: 'Add two durations (HH:MM:SS) together.',
    inputs: [
      { id: 't1', label: 'Duration 1 (HH:MM:SS)', type: 'text', placeholder: '02:45:30', required: true },
      { id: 't2', label: 'Duration 2 (HH:MM:SS)', type: 'text', placeholder: '01:30:45', required: true }
    ],
    run(inputs) {
      const toSec = s => {
        const p = s.split(':').map(Number);
        if (p.some(isNaN)) return null;
        return (p[0] || 0) * 3600 + (p[1] || 0) * 60 + (p[2] || 0);
      };
      const s1 = toSec(inputs.t1), s2 = toSec(inputs.t2);
      if (s1 === null || s2 === null) return { error: 'Use HH:MM:SS format.' };
      const tot = s1 + s2;
      const h = Math.floor(tot / 3600), m = Math.floor((tot % 3600) / 60), s = tot % 60;
      return { output: `Total Duration: ${String(h).padStart(2,'0')}:${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}\nTotal Seconds: ${tot}` };
    }
  },
  {
    id: 'countdown-calc',
    name: 'Countdown Calculator',
    category: 'date',
    description: 'Calculate exact days, hours, minutes, and seconds until a target datetime.',
    inputs: [{ id: 'dt', label: 'Target Date & Time', type: 'text', placeholder: '2027-01-01 00:00:00', required: true }],
    run(inputs) {
      const target = new Date(inputs.dt);
      const now = new Date();
      if (isNaN(target)) return { error: 'Invalid datetime.' };
      const diff = target - now;
      if (diff <= 0) return { output: 'Target time is in the past!' };
      const d = Math.floor(diff / 86400000);
      const h = Math.floor((diff % 86400000) / 3600000);
      const m = Math.floor((diff % 3600000) / 60000);
      const s = Math.floor((diff % 60000) / 1000);
      return { output: `Remaining: ${d} days, ${h} hours, ${m} minutes, ${s} seconds` };
    }
  },
  {
    id: 'meeting-time-finder',
    name: 'World Meeting Time Viewer',
    category: 'date',
    description: 'View a meeting time simultaneously across 6 major global cities.',
    inputs: [{ id: 'dt', label: 'Meeting Date & Time', type: 'text', placeholder: '2026-11-30 15:00', required: true }],
    run(inputs) {
      const d = new Date(inputs.dt);
      if (isNaN(d)) return { error: 'Invalid date/time.' };
      const zones = ['UTC', 'America/New_York', 'America/Los_Angeles', 'Europe/London', 'Asia/Kolkata', 'Asia/Tokyo'];
      const lines = zones.map(z => `${z.padEnd(22)}: ${new Intl.DateTimeFormat('en-US', { timeZone: z, dateStyle: 'medium', timeStyle: 'short' }).format(d)}`);
      return { output: lines.join('\n') };
    }
  },
  {
    id: 'date-to-words',
    name: 'Date to Words Converter',
    category: 'date',
    description: 'Convert a date into full English words.',
    inputs: [{ id: 'date', label: 'Date', type: 'date', required: true }],
    run(inputs) {
      const d = new Date(inputs.date + 'T00:00:00');
      if (isNaN(d)) return { error: 'Invalid date.' };
      return { output: d.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }) };
    }
  },
  {
    id: 'month-name-finder',
    name: 'Month Name Finder',
    category: 'date',
    description: 'Get full and abbreviated month name from month number (1-12).',
    inputs: [{ id: 'num', label: 'Month Number (1-12)', type: 'number', min: 1, max: 12, required: true }],
    run(inputs) {
      const n = parseInt(inputs.num, 10);
      if (n < 1 || n > 12) return { error: 'Enter a number between 1 and 12.' };
      const d = new Date(2026, n - 1, 1);
      return { output: `Full: ${d.toLocaleDateString('en-US', { month: 'long' })}\nShort: ${d.toLocaleDateString('en-US', { month: 'short' })}` };
    }
  },
  {
    id: 'month-number-finder',
    name: 'Month Number Finder',
    category: 'date',
    description: 'Find month number (1-12) from its English name.',
    inputs: [{ id: 'name', label: 'Month Name', type: 'text', placeholder: 'November', required: true }],
    run(inputs) {
      const months = ['january','february','march','april','may','june','july','august','september','october','november','december'];
      const q = inputs.name.trim().toLowerCase();
      const idx = months.findIndex(m => m.startsWith(q.slice(0, 3)));
      if (idx === -1) return { error: 'Month name not recognized.' };
      return { output: `Month Number: ${idx + 1} (${months[idx][0].toUpperCase() + months[idx].slice(1)})` };
    }
  },
  {
    id: 'season-finder',
    name: 'Season Finder',
    category: 'date',
    description: 'Find the astronomical/meteorological season for a date and hemisphere.',
    inputs: [
      { id: 'date', label: 'Date', type: 'date', required: true },
      { id: 'hemi', label: 'Hemisphere', type: 'select', options: ['Northern', 'Southern'] }
    ],
    run(inputs) {
      const d = new Date(inputs.date + 'T00:00:00');
      if (isNaN(d)) return { error: 'Invalid date.' };
      const m = d.getMonth() + 1;
      let north = 'Winter';
      if (m >= 3 && m <= 5) north = 'Spring';
      else if (m >= 6 && m <= 8) north = 'Summer';
      else if (m >= 9 && m <= 11) north = 'Autumn';
      const opp = { Spring: 'Autumn', Summer: 'Winter', Autumn: 'Spring', Winter: 'Summer' };
      const season = inputs.hemi === 'Northern' ? north : opp[north];
      return { output: `Season (${inputs.hemi} Hemisphere): ${season}` };
    }
  },
  {
    id: 'work-hours',
    name: 'Work Hours Calculator',
    category: 'date',
    description: 'Calculate net work hours between start and end time minus break.',
    inputs: [
      { id: 'start', label: 'Start Time (HH:MM)', type: 'text', placeholder: '09:00', required: true },
      { id: 'end', label: 'End Time (HH:MM)', type: 'text', placeholder: '17:30', required: true },
      { id: 'brk', label: 'Break (minutes)', type: 'number', placeholder: '30' }
    ],
    run(inputs) {
      const parse = t => { const [h, m] = t.split(':').map(Number); return (isNaN(h) || isNaN(m)) ? null : h * 60 + m; };
      const s = parse(inputs.start), e = parse(inputs.end);
      if (s === null || e === null) return { error: 'Use HH:MM format.' };
      let mins = e - s; if (mins < 0) mins += 1440;
      mins -= (Number(inputs.brk) || 0);
      return { output: `Net Work Time: ${Math.floor(mins / 60)}h ${mins % 60}m\nDecimal Hours: ${(mins / 60).toFixed(2)} hrs` };
    }
  },
  {
    id: 'overtime-calc',
    name: 'Overtime Hours & Pay Calculator',
    category: 'date',
    description: 'Calculate regular vs overtime hours and total pay.',
    inputs: [
      { id: 'hours', label: 'Total Hours Worked', type: 'number', placeholder: '48', required: true },
      { id: 'std', label: 'Standard Hours', type: 'number', placeholder: '40' },
      { id: 'rate', label: 'Hourly Rate', type: 'number', placeholder: '25' },
      { id: 'mult', label: 'Overtime Multiplier', type: 'number', placeholder: '1.5' }
    ],
    run(inputs) {
      const h = Number(inputs.hours), std = Number(inputs.std) || 40, rate = Number(inputs.rate) || 0, mult = Number(inputs.mult) || 1.5;
      const reg = Math.min(h, std), ot = Math.max(0, h - std);
      const pay = reg * rate + ot * rate * mult;
      return { output: `Regular Hours: ${reg}\nOvertime Hours: ${ot}\nTotal Pay: ${pay.toFixed(2)}` };
    }
  },
  {
    id: 'payroll-period',
    name: 'Bi-Weekly Payroll Period Finder',
    category: 'date',
    description: 'Find the bi-weekly pay period start and end dates for a given date.',
    inputs: [{ id: 'date', label: 'Date', type: 'date', required: true }],
    run(inputs) {
      const d = new Date(inputs.date + 'T00:00:00');
      if (isNaN(d)) return { error: 'Invalid date.' };
      const epoch = new Date('2024-01-01T00:00:00');
      const diffDays = Math.floor((d - epoch) / 86400000);
      const periodStartOffset = Math.floor(diffDays / 14) * 14;
      const start = new Date(epoch); start.setDate(epoch.getDate() + periodStartOffset);
      const end = new Date(start); end.setDate(start.getDate() + 13);
      return { output: `Pay Period Start: ${start.toISOString().split('T')[0]}\nPay Period End: ${end.toISOString().split('T')[0]}` };
    }
  },
  {
    id: 'next-prev-weekday',
    name: 'Next / Previous Weekday Finder',
    category: 'date',
    description: 'Find the next or previous occurrence of a specific weekday from a date.',
    inputs: [
      { id: 'date', label: 'Reference Date', type: 'date', required: true },
      { id: 'day', label: 'Target Weekday', type: 'select', options: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'] },
      { id: 'dir', label: 'Direction', type: 'select', options: ['Next', 'Previous'] }
    ],
    run(inputs) {
      const d = new Date(inputs.date + 'T00:00:00');
      if (isNaN(d)) return { error: 'Invalid date.' };
      const target = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'].indexOf(inputs.day);
      const step = inputs.dir === 'Next' ? 1 : -1;
      do { d.setDate(d.getDate() + step); } while (d.getDay() !== target);
      return { output: `${inputs.dir} ${inputs.day}: ${d.toISOString().split('T')[0]} (${d.toDateString()})` };
    }
  },
  {
    id: 'nth-weekday-month',
    name: 'Nth Weekday of Month',
    category: 'date',
    description: 'Find e.g. the 3rd Monday of a given month and year.',
    inputs: [
      { id: 'year', label: 'Year', type: 'number', placeholder: '2026', required: true },
      { id: 'month', label: 'Month (1-12)', type: 'number', min: 1, max: 12, placeholder: '11', required: true },
      { id: 'nth', label: 'Occurrence (1-5)', type: 'number', min: 1, max: 5, placeholder: '4', required: true },
      { id: 'day', label: 'Weekday', type: 'select', options: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'] }
    ],
    run(inputs) {
      const y = Number(inputs.year), m = Number(inputs.month), nth = Number(inputs.nth);
      const target = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'].indexOf(inputs.day);
      const d = new Date(y, m - 1, 1);
      let count = 0;
      while (d.getMonth() === m - 1) {
        if (d.getDay() === target) {
          count++;
          if (count === nth) return { output: `Date: ${d.toISOString().split('T')[0]} (${d.toDateString()})` };
        }
        d.setDate(d.getDate() + 1);
      }
      return { error: `There is no ${nth}th ${inputs.day} in that month.` };
    }
  },
  {
    id: 'date-range-gen',
    name: 'Date Range Generator',
    category: 'date',
    description: 'List all dates between two dates (up to 366 days).',
    inputs: [
      { id: 'd1', label: 'Start Date', type: 'date', required: true },
      { id: 'd2', label: 'End Date', type: 'date', required: true }
    ],
    run(inputs) {
      const a = new Date(inputs.d1 + 'T00:00:00'), b = new Date(inputs.d2 + 'T00:00:00');
      if (isNaN(a) || isNaN(b) || a > b) return { error: 'Invalid date range.' };
      const out = [];
      const cur = new Date(a);
      while (cur <= b && out.length < 366) {
        out.push(cur.toISOString().split('T')[0]);
        cur.setDate(cur.getDate() + 1);
      }
      return { output: out.join('\n') };
    }
  },
  {
    id: 'birthday-countdown',
    name: 'Birthday Countdown',
    category: 'date',
    description: 'Find how many days until your next birthday and upcoming age.',
    inputs: [{ id: 'dob', label: 'Birthdate', type: 'date', required: true }],
    run(inputs) {
      const dob = new Date(inputs.dob + 'T00:00:00');
      if (isNaN(dob)) return { error: 'Invalid birthdate.' };
      const now = new Date(); now.setHours(0,0,0,0);
      let next = new Date(now.getFullYear(), dob.getMonth(), dob.getDate());
      if (next < now) next.setFullYear(now.getFullYear() + 1);
      const days = Math.ceil((next - now) / 86400000);
      const turning = next.getFullYear() - dob.getFullYear();
      return { output: `Days until next birthday: ${days}\nNext Birthday: ${next.toDateString()}\nTurning Age: ${turning}` };
    }
  },
  {
    id: 'retirement-date',
    name: 'Retirement Date Calculator',
    category: 'date',
    description: 'Calculate the exact date you reach retirement age.',
    inputs: [
      { id: 'dob', label: 'Date of Birth', type: 'date', required: true },
      { id: 'age', label: 'Retirement Age', type: 'number', placeholder: '60', required: true }
    ],
    run(inputs) {
      const dob = new Date(inputs.dob + 'T00:00:00');
      if (isNaN(dob)) return { error: 'Invalid birthdate.' };
      const ret = new Date(dob);
      ret.setFullYear(dob.getFullYear() + Number(inputs.age));
      const days = Math.ceil((ret - new Date()) / 86400000);
      return { output: `Retirement Date: ${ret.toDateString()}\nDays Remaining: ${days > 0 ? days : 0}` };
    }
  },
  {
    id: 'date-to-julian',
    name: 'Date to Julian Day Number',
    category: 'date',
    description: 'Convert a Gregorian calendar date to astronomical Julian Day Number (JDN).',
    inputs: [{ id: 'date', label: 'Date', type: 'date', required: true }],
    run(inputs) {
      const d = new Date(inputs.date + 'T12:00:00Z');
      if (isNaN(d)) return { error: 'Invalid date.' };
      const jdn = (d.getTime() / 86400000) + 2440587.5;
      return { output: `Julian Day Number (JDN): ${jdn.toFixed(1)}` };
    }
  },
  {
    id: 'julian-to-date',
    name: 'Julian Day Number to Date',
    category: 'date',
    description: 'Convert a Julian Day Number back to a Gregorian calendar date.',
    inputs: [{ id: 'jdn', label: 'Julian Day Number', type: 'number', placeholder: '2460000', required: true }],
    run(inputs) {
      const jdn = Number(inputs.jdn);
      if (isNaN(jdn)) return { error: 'Invalid JDN.' };
      const d = new Date((jdn - 2440587.5) * 86400000);
      return { output: `Gregorian Date (UTC): ${d.toUTCString()}\nISO: ${d.toISOString().split('T')[0]}` };
    }
  },
  {
    id: 'week-start-end',
    name: 'Week Start & End Finder',
    category: 'date',
    description: 'Find the Monday and Sunday dates of the week containing a given date.',
    inputs: [{ id: 'date', label: 'Date', type: 'date', required: true }],
    run(inputs) {
      const d = new Date(inputs.date + 'T00:00:00');
      if (isNaN(d)) return { error: 'Invalid date.' };
      const day = d.getDay() || 7;
      const mon = new Date(d); mon.setDate(d.getDate() - day + 1);
      const sun = new Date(mon); sun.setDate(mon.getDate() + 6);
      return { output: `Week Start (Monday): ${mon.toISOString().split('T')[0]}\nWeek End (Sunday): ${sun.toISOString().split('T')[0]}` };
    }
  },
  {
    id: 'relative-time',
    name: 'Relative Time Calculator',
    category: 'date',
    description: 'Format a past or future date as relative time (e.g., "3 days ago").',
    inputs: [{ id: 'dt', label: 'Date/Time', type: 'text', placeholder: '2026-11-25 10:00', required: true }],
    run(inputs) {
      const d = new Date(inputs.dt);
      if (isNaN(d)) return { error: 'Invalid date.' };
      const sec = Math.round((d - new Date()) / 1000);
      const abs = Math.abs(sec);
      const rtf = new Intl.RelativeTimeFormat('en', { numeric: 'auto' });
      let res = '';
      if (abs < 60) res = rtf.format(sec, 'second');
      else if (abs < 3600) res = rtf.format(Math.round(sec / 60), 'minute');
      else if (abs < 86400) res = rtf.format(Math.round(sec / 3600), 'hour');
      else if (abs < 2592000) res = rtf.format(Math.round(sec / 86400), 'day');
      else if (abs < 31536000) res = rtf.format(Math.round(sec / 2592000), 'month');
      else res = rtf.format(Math.round(sec / 31536000), 'year');
      return { output: `Relative Time: ${res}` };
    }
  },
  {
    id: 'random-date',
    name: 'Random Date Generator',
    category: 'date',
    description: 'Generate random dates within a specified range.',
    inputs: [
      { id: 'd1', label: 'Start Date', type: 'date', required: true },
      { id: 'd2', label: 'End Date', type: 'date', required: true },
      { id: 'count', label: 'How Many', type: 'number', placeholder: '5' }
    ],
    run(inputs) {
      const a = new Date(inputs.d1).getTime(), b = new Date(inputs.d2).getTime();
      if (isNaN(a) || isNaN(b) || a > b) return { error: 'Invalid range.' };
      const n = Math.min(50, Math.max(1, parseInt(inputs.count, 10) || 5));
      const out = [];
      for (let i = 0; i < n; i++) {
        out.push(new Date(a + Math.random() * (b - a)).toISOString().split('T')[0]);
      }
      return { output: out.join('\n') };
    }
  },
  {
    id: 'workday-weekend',
    name: 'Workday / Weekend Checker',
    category: 'date',
    description: 'Check whether a date falls on a workday or weekend.',
    inputs: [{ id: 'date', label: 'Date', type: 'date', required: true }],
    run(inputs) {
      const d = new Date(inputs.date + 'T00:00:00');
      if (isNaN(d)) return { error: 'Invalid date.' };
      const isWknd = d.getDay() === 0 || d.getDay() === 6;
      return { output: `${inputs.date} is a ${isWknd ? 'Weekend' : 'Workday'} (${d.toLocaleDateString('en-US', { weekday: 'long' })})` };
    }
  },
  {
    id: 'date-sorter',
    name: 'Date Sorter',
    category: 'date',
    description: 'Sort a list of dates chronologically (ascending or descending).',
    inputs: [
      { id: 'list', label: 'Dates (one per line)', type: 'textarea', placeholder: '2026-12-01\n2025-05-15\n2026-01-20', required: true },
      { id: 'order', label: 'Order', type: 'select', options: ['Ascending', 'Descending'] }
    ],
    run(inputs) {
      const lines = inputs.list.split(/\r?\n/).map(s => s.trim()).filter(Boolean);
      const parsed = lines.map(s => ({ s, t: new Date(s).getTime() }));
      if (parsed.some(p => isNaN(p.t))) return { error: 'One or more dates are invalid.' };
      parsed.sort((a, b) => inputs.order === 'Ascending' ? a.t - b.t : b.t - a.t);
      return { output: parsed.map(p => p.s).join('\n') };
    }
  },
  {
    id: 'meeting-end-time',
    name: 'Meeting End Time Calculator',
    category: 'date',
    description: 'Calculate meeting end time from start time and duration in minutes.',
    inputs: [
      { id: 'start', label: 'Start Time (HH:MM)', type: 'text', placeholder: '14:30', required: true },
      { id: 'dur', label: 'Duration (minutes)', type: 'number', placeholder: '45', required: true }
    ],
    run(inputs) {
      const [h, m] = inputs.start.split(':').map(Number);
      if (isNaN(h) || isNaN(m)) return { error: 'Invalid start time.' };
      const total = (h * 60 + m + Number(inputs.dur)) % 1440;
      const eh = String(Math.floor(total / 60)).padStart(2, '0');
      const em = String(total % 60).padStart(2, '0');
      return { output: `End Time: ${eh}:${em}` };
    }
  },
  {
    id: '24h-to-12h',
    name: '24-Hour to 12-Hour Converter',
    category: 'date',
    description: 'Convert 24-hour military time to 12-hour AM/PM format.',
    inputs: [{ id: 'time', label: '24h Time (HH:MM)', type: 'text', placeholder: '17:45', required: true }],
    run(inputs) {
      const [h, m] = inputs.time.split(':').map(Number);
      if (isNaN(h) || isNaN(m) || h < 0 || h > 23 || m < 0 || m > 59) return { error: 'Enter valid HH:MM (00:00 - 23:59).' };
      const ampm = h >= 12 ? 'PM' : 'AM';
      const h12 = h % 12 || 12;
      return { output: `${h12}:${String(m).padStart(2, '0')} ${ampm}` };
    }
  },
  {
    id: '12h-to-24h',
    name: '12-Hour to 24-Hour Converter',
    category: 'date',
    description: 'Convert 12-hour AM/PM time to 24-hour format.',
    inputs: [
      { id: 'time', label: '12h Time (HH:MM)', type: 'text', placeholder: '05:45', required: true },
      { id: 'ampm', label: 'AM/PM', type: 'select', options: ['AM', 'PM'] }
    ],
    run(inputs) {
      let [h, m] = inputs.time.split(':').map(Number);
      if (isNaN(h) || isNaN(m) || h < 1 || h > 12 || m < 0 || m > 59) return { error: 'Enter valid 12h time.' };
      if (inputs.ampm === 'PM' && h !== 12) h += 12;
      if (inputs.ampm === 'AM' && h === 12) h = 0;
      return { output: `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}` };
    }
  },
  {
    id: 'sec-to-hms',
    name: 'Seconds to HH:MM:SS',
    category: 'date',
    description: 'Convert total seconds into HH:MM:SS format.',
    inputs: [{ id: 'sec', label: 'Total Seconds', type: 'number', placeholder: '3665', required: true }],
    run(inputs) {
      const s = Math.max(0, Math.floor(Number(inputs.sec)));
      const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), rem = s % 60;
      return { output: `${String(h).padStart(2,'0')}:${String(m).padStart(2,'0')}:${String(rem).padStart(2,'0')}` };
    }
  },
  {
    id: 'hms-to-sec',
    name: 'HH:MM:SS to Seconds',
    category: 'date',
    description: 'Convert HH:MM:SS time string to total seconds.',
    inputs: [{ id: 'hms', label: 'Time (HH:MM:SS)', type: 'text', placeholder: '01:01:05', required: true }],
    run(inputs) {
      const p = inputs.hms.split(':').map(Number);
      if (p.length !== 3 || p.some(isNaN)) return { error: 'Use HH:MM:SS format.' };
      return { output: `Total Seconds: ${p[0] * 3600 + p[1] * 60 + p[2]}` };
    }
  },
  {
    id: 'ms-to-time',
    name: 'Milliseconds to Readable Time',
    category: 'date',
    description: 'Convert milliseconds into days, hours, minutes, seconds, and ms.',
    inputs: [{ id: 'ms', label: 'Milliseconds', type: 'number', placeholder: '123456789', required: true }],
    run(inputs) {
      let ms = Math.max(0, Number(inputs.ms));
      const d = Math.floor(ms / 86400000); ms %= 86400000;
      const h = Math.floor(ms / 3600000); ms %= 3600000;
      const m = Math.floor(ms / 60000); ms %= 60000;
      const s = Math.floor(ms / 1000); ms %= 1000;
      return { output: `${d}d ${h}h ${m}m ${s}s ${ms}ms` };
    }
  },
  {
    id: 'time-to-ms',
    name: 'HH:MM:SS to Milliseconds',
    category: 'date',
    description: 'Convert HH:MM:SS to total milliseconds.',
    inputs: [{ id: 'hms', label: 'Time (HH:MM:SS)', type: 'text', placeholder: '00:05:30', required: true }],
    run(inputs) {
      const p = inputs.hms.split(':').map(Number);
      if (p.length !== 3 || p.some(isNaN)) return { error: 'Use HH:MM:SS format.' };
      return { output: `Milliseconds: ${(p[0] * 3600 + p[1] * 60 + p[2]) * 1000}` };
    }
  },
  {
    id: 'date-validator',
    name: 'Date String Validator',
    category: 'date',
    description: 'Check if a date string is a valid calendar date.',
    inputs: [{ id: 'str', label: 'Date String', type: 'text', placeholder: '2026-02-29', required: true }],
    run(inputs) {
      const m = inputs.str.match(/^(\d{4})-(\d{2})-(\d{2})$/);
      if (m) {
        const y = +m[1], mo = +m[2], d = +m[3];
        const dt = new Date(y, mo - 1, d);
        const valid = dt.getFullYear() === y && dt.getMonth() === mo - 1 && dt.getDate() === d;
        return { output: valid ? `✅ "${inputs.str}" is a VALID date.` : `❌ "${inputs.str}" is NOT a valid calendar date.` };
      }
      const dt = new Date(inputs.str);
      return { output: isNaN(dt) ? `❌ Invalid date.` : `✅ Valid date: ${dt.toDateString()}` };
    }
  },
  {
    id: 'future-months',
    name: 'Future Date (+N Months)',
    category: 'date',
    description: 'Calculate the date N months in the future.',
    inputs: [
      { id: 'date', label: 'Start Date', type: 'date', required: true },
      { id: 'months', label: 'Months to Add', type: 'number', placeholder: '6', required: true }
    ],
    run(inputs) {
      const d = new Date(inputs.date + 'T00:00:00');
      if (isNaN(d)) return { error: 'Invalid date.' };
      d.setMonth(d.getMonth() + parseInt(inputs.months, 10));
      return { output: `Future Date: ${d.toISOString().split('T')[0]} (${d.toDateString()})` };
    }
  },
  {
    id: 'past-months',
    name: 'Past Date (-N Months)',
    category: 'date',
    description: 'Calculate the date N months in the past.',
    inputs: [
      { id: 'date', label: 'Start Date', type: 'date', required: true },
      { id: 'months', label: 'Months to Subtract', type: 'number', placeholder: '6', required: true }
    ],
    run(inputs) {
      const d = new Date(inputs.date + 'T00:00:00');
      if (isNaN(d)) return { error: 'Invalid date.' };
      d.setMonth(d.getMonth() - parseInt(inputs.months, 10));
      return { output: `Past Date: ${d.toISOString().split('T')[0]} (${d.toDateString()})` };
    }
  },
  {
    id: 'decade-century',
    name: 'Decade & Century Finder',
    category: 'date',
    description: 'Find which decade, century, and millennium a year belongs to.',
    inputs: [{ id: 'year', label: 'Year', type: 'number', placeholder: '2026', required: true }],
    run(inputs) {
      const y = parseInt(inputs.year, 10);
      if (isNaN(y) || y < 1) return { error: 'Enter a positive year.' };
      const decade = Math.floor(y / 10) * 10;
      const century = Math.ceil(y / 100);
      const millennium = Math.ceil(y / 1000);
      return { output: `Year: ${y}\nDecade: ${decade}s\nCentury: ${century}th/st/nd/rd Century\nMillennium: ${millennium}` };
    }
  },
  {
    id: 'sunrise-sunset',
    name: 'Sunrise & Sunset Estimator',
    category: 'date',
    description: 'Approximate solar sunrise and sunset times from latitude, longitude, and date.',
    inputs: [
      { id: 'date', label: 'Date', type: 'date', required: true },
      { id: 'lat', label: 'Latitude', type: 'number', placeholder: '28.6139', step: 'any', required: true },
      { id: 'lon', label: 'Longitude', type: 'number', placeholder: '77.2090', step: 'any', required: true }
    ],
    run(inputs) {
      const d = new Date(inputs.date + 'T00:00:00Z');
      if (isNaN(d)) return { error: 'Invalid date.' };
      const lat = Number(inputs.lat) * Math.PI / 180;
      const start = new Date(Date.UTC(d.getUTCFullYear(), 0, 0));
      const doy = Math.floor((d - start) / 86400000);
      const decl = 23.44 * Math.PI / 180 * Math.sin((2 * Math.PI / 365) * (doy - 81));
      const cosH = -Math.tan(lat) * Math.tan(decl);
      if (cosH < -1) return { output: 'Midnight Sun (24h daylight)' };
      if (cosH > 1) return { output: 'Polar Night (24h darkness)' };
      const H = Math.acos(cosH) * 180 / Math.PI / 15;
      const solarNoonUTC = 12 - Number(inputs.lon) / 15;
      const fmt = hr => {
        const norm = ((hr % 24) + 24) % 24;
        const hh = Math.floor(norm), mm = Math.round((norm - hh) * 60);
        return `${String(hh).padStart(2,'0')}:${String(mm % 60).padStart(2,'0')} UTC`;
      };
      return { output: `Approx Sunrise: ${fmt(solarNoonUTC - H)}\nApprox Sunset: ${fmt(solarNoonUTC + H)}\nDaylight Duration: ${(2 * H).toFixed(2)} hours` };
    }
  },
  {
    id: 'timezone-offset',
    name: 'Timezone UTC Offset Finder',
    category: 'date',
    description: 'Get current UTC offset for any IANA timezone.',
    inputs: [{ id: 'tz', label: 'IANA Timezone', type: 'select', options: ['UTC', 'America/New_York', 'America/Chicago', 'America/Denver', 'America/Los_Angeles', 'Europe/London', 'Europe/Berlin', 'Asia/Dubai', 'Asia/Kolkata', 'Asia/Singapore', 'Asia/Tokyo', 'Australia/Sydney'] }],
    run(inputs) {
      const now = new Date();
      const parts = new Intl.DateTimeFormat('en-US', { timeZone: inputs.tz, timeZoneName: 'longOffset' }).formatToParts(now);
      const offset = parts.find(p => p.type === 'timeZoneName')?.value || 'GMT';
      return { output: `Timezone: ${inputs.tz}\nCurrent Offset: ${offset}\nCurrent Time: ${now.toLocaleString('en-US', { timeZone: inputs.tz })}` };
    }
  }
];
