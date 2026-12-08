// ==========================================
// Image & Media Tools (55 Working Tools)
// ==========================================
const TOOLS_IMAGE = [
  {
    id: 'img-aspect', name: 'Image Aspect Ratio Calculator', category: 'image',
    description: 'Calculate simplified aspect ratio from pixel width and height.',
    inputs: [
      { id: 'w', label: 'Width (px)', type: 'number', placeholder: '1920', required: true },
      { id: 'h', label: 'Height (px)', type: 'number', placeholder: '1080', required: true }
    ],
    run(inputs) {
      const w = Math.round(inputs.w), h = Math.round(inputs.h);
      const gcd = (a, b) => b === 0 ? a : gcd(b, a % b);
      const g = gcd(w, h);
      return { output: `Aspect Ratio: ${w/g}:${h/g}\nDecimal: ${(w/h).toFixed(4)}:1` };
    }
  },
  {
    id: 'img-resize', name: 'Proportional Image Resize Calculator', category: 'image',
    description: 'Calculate new height given new width while preserving aspect ratio.',
    inputs: [
      { id: 'ow', label: 'Original Width', type: 'number', placeholder: '1920', required: true },
      { id: 'oh', label: 'Original Height', type: 'number', placeholder: '1080', required: true },
      { id: 'nw', label: 'New Width', type: 'number', placeholder: '1280', required: true }
    ],
    run(inputs) {
      const nh = Math.round((inputs.oh / inputs.ow) * inputs.nw);
      return { output: `New Dimensions: ${inputs.nw} × ${nh} px\nScale: ${((inputs.nw / inputs.ow) * 100).toFixed(1)}%` };
    }
  },
  {
    id: 'img-dpi', name: 'Image DPI / PPI Calculator', category: 'image',
    description: 'Calculate print DPI from pixel dimensions and physical print inches.',
    inputs: [
      { id: 'px', label: 'Width (pixels)', type: 'number', placeholder: '3000', required: true },
      { id: 'inch', label: 'Print Width (inches)', type: 'number', step: 'any', placeholder: '10', required: true }
    ],
    run(inputs) {
      const dpi = inputs.px / inputs.inch;
      const qual = dpi >= 300 ? 'High Quality Print (300+ DPI)' : dpi >= 150 ? 'Acceptable Print' : 'Low Resolution for Print';
      return { output: `DPI / PPI: ${dpi.toFixed(1)}\nAssessment: ${qual}` };
    }
  },
  {
    id: 'img-print-size', name: 'Print Size Calculator', category: 'image',
    description: 'Calculate physical print size in inches and cm from pixels and DPI.',
    inputs: [
      { id: 'w', label: 'Width (px)', type: 'number', placeholder: '4000', required: true },
      { id: 'h', label: 'Height (px)', type: 'number', placeholder: '3000', required: true },
      { id: 'dpi', label: 'Target DPI', type: 'number', placeholder: '300' }
    ],
    run(inputs) {
      const dpi = inputs.dpi || 300;
      const iw = inputs.w / dpi, ih = inputs.h / dpi;
      return { output: `Print Size (inches): ${iw.toFixed(2)}" × ${ih.toFixed(2)}"\nPrint Size (cm): ${(iw*2.54).toFixed(2)} × ${(ih*2.54).toFixed(2)} cm` };
    }
  },
  {
    id: 'px-to-in', name: 'Pixel to Inch Converter', category: 'image',
    description: 'Convert pixels to inches at a specified DPI.',
    inputs: [{ id: 'px', label: 'Pixels', type: 'number', required: true }, { id: 'dpi', label: 'DPI', type: 'number', placeholder: '96' }],
    run(inputs) { return { output: `${inputs.px} px @ ${inputs.dpi||96} DPI = ${(inputs.px/(inputs.dpi||96)).toFixed(4)} in` }; }
  },
  {
    id: 'in-to-px', name: 'Inch to Pixel Converter', category: 'image',
    description: 'Convert inches to pixels at a specified DPI.',
    inputs: [{ id: 'inch', label: 'Inches', type: 'number', step: 'any', required: true }, { id: 'dpi', label: 'DPI', type: 'number', placeholder: '300' }],
    run(inputs) { return { output: `${inputs.inch} in @ ${inputs.dpi||300} DPI = ${Math.round(inputs.inch*(inputs.dpi||300))} px` }; }
  },
  {
    id: 'px-to-cm', name: 'Pixel to Centimeter Converter', category: 'image',
    description: 'Convert pixels to centimeters at a specified DPI.',
    inputs: [{ id: 'px', label: 'Pixels', type: 'number', required: true }, { id: 'dpi', label: 'DPI', type: 'number', placeholder: '96' }],
    run(inputs) { return { output: `${inputs.px} px = ${((inputs.px/(inputs.dpi||96))*2.54).toFixed(4)} cm` }; }
  },
  {
    id: 'cm-to-px', name: 'Centimeter to Pixel Converter', category: 'image',
    description: 'Convert centimeters to pixels at a specified DPI.',
    inputs: [{ id: 'cm', label: 'Centimeters', type: 'number', step: 'any', required: true }, { id: 'dpi', label: 'DPI', type: 'number', placeholder: '300' }],
    run(inputs) { return { output: `${inputs.cm} cm = ${Math.round((inputs.cm/2.54)*(inputs.dpi||300))} px` }; }
  },
  {
    id: 'megapixel-calc', name: 'Megapixel Calculator', category: 'image',
    description: 'Calculate total megapixels from width × height.',
    inputs: [{ id: 'w', label: 'Width (px)', type: 'number', placeholder: '6000', required: true }, { id: 'h', label: 'Height (px)', type: 'number', placeholder: '4000', required: true }],
    run(inputs) {
      const tot = inputs.w * inputs.h;
      return { output: `Megapixels: ${(tot / 1e6).toFixed(2)} MP\nTotal Pixels: ${tot.toLocaleString()}` };
    }
  },
  {
    id: 'png-size-est', name: 'Uncompressed / PNG File Size Estimator', category: 'image',
    description: 'Estimate uncompressed RGBA size and typical PNG size.',
    inputs: [{ id: 'w', label: 'Width', type: 'number', required: true }, { id: 'h', label: 'Height', type: 'number', required: true }],
    run(inputs) {
      const raw = inputs.w * inputs.h * 4;
      return { output: `Uncompressed RGBA: ${(raw/1048576).toFixed(2)} MB\nTypical Lossless PNG (~40%): ${((raw*0.4)/1048576).toFixed(2)} MB` };
    }
  },
  {
    id: 'jpeg-size-est', name: 'JPEG File Size Estimator', category: 'image',
    description: 'Estimate compressed JPEG file size from dimensions and quality.',
    inputs: [{ id: 'w', label: 'Width', type: 'number', required: true }, { id: 'h', label: 'Height', type: 'number', required: true }, { id: 'q', label: 'Quality (10-100)', type: 'number', placeholder: '85' }],
    run(inputs) {
      const raw = inputs.w * inputs.h * 3;
      const ratio = 0.03 + ((inputs.q || 85) / 100) * 0.15;
      return { output: `Estimated JPEG Size: ${((raw * ratio) / 1024).toFixed(1)} KB` };
    }
  },
  {
    id: 'raw-size-est', name: 'Camera RAW File Size Estimator', category: 'image',
    description: 'Estimate 14-bit camera RAW file size from megapixels.',
    inputs: [{ id: 'mp', label: 'Megapixels', type: 'number', placeholder: '24', required: true }],
    run(inputs) {
      const mb = (inputs.mp * 1e6 * 14 / 8) / 1048576;
      return { output: `Uncompressed 14-bit RAW: ~${mb.toFixed(1)} MB\nLossless Compressed RAW: ~${(mb*0.65).toFixed(1)} MB` };
    }
  },
  {
    id: 'social-img-sizes', name: 'Social Media Image Size Guide', category: 'image',
    description: 'Get recommended image dimensions for major social platforms.',
    inputs: [{ id: 'plat', label: 'Platform', type: 'select', options: ['Instagram', 'YouTube', 'Twitter/X', 'LinkedIn', 'Facebook'] }],
    run(inputs) {
      const g = {
        Instagram: 'Profile: 320×320\nSquare Post: 1080×1080\nPortrait Post: 1080×1350\nStory/Reel: 1080×1920',
        YouTube: 'Thumbnail: 1280×720\nChannel Banner: 2560×1440\nProfile: 800×800',
        'Twitter/X': 'Header: 1500×500\nPost Image: 1200×675\nProfile: 400×400',
        LinkedIn: 'Banner: 1584×396\nPost: 1200×627\nProfile: 400×400',
        Facebook: 'Cover: 820×312\nShared Image: 1200×630\nProfile: 170×170'
      };
      return { output: g[inputs.plat] };
    }
  },
  {
    id: 'video-res-comp', name: 'Video Resolution Comparator', category: 'image',
    description: 'Compare pixel count and aspect ratio of two video resolutions.',
    inputs: [
      { id: 'r1', label: 'Res 1', type: 'select', options: ['1280x720 (720p)', '1920x1080 (1080p)', '2560x1440 (1440p)', '3840x2160 (4K)', '7680x4320 (8K)'] },
      { id: 'r2', label: 'Res 2', type: 'select', options: ['1920x1080 (1080p)', '1280x720 (720p)', '2560x1440 (1440p)', '3840x2160 (4K)', '7680x4320 (8K)'] }
    ],
    run(inputs) {
      const p = s => s.split(' ')[0].split('x').map(Number);
      const [w1,h1] = p(inputs.r1), [w2,h2] = p(inputs.r2);
      return { output: `${inputs.r1}: ${(w1*h1).toLocaleString()} px\n${inputs.r2}: ${(w2*h2).toLocaleString()} px\nRatio: ${((w1*h1)/(w2*h2)).toFixed(2)}x` };
    }
  },
  {
    id: 'bit-depth-calc', name: 'Color Bit Depth Calculator', category: 'image',
    description: 'Calculate possible colors from bits per channel (RGB).',
    inputs: [{ id: 'bpc', label: 'Bits per Channel', type: 'select', options: ['8', '10', '12', '16'] }],
    run(inputs) {
      const b = Number(inputs.bpc);
      const shades = Math.pow(2, b);
      const total = Math.pow(shades, 3);
      return { output: `${b}-bit per channel (${b*3}-bit RGB):\nShades per channel: ${shades.toLocaleString()}\nTotal Colors: ${total.toExponential(3)}` };
    }
  },
  {
    id: 'bit-scale', name: '8-bit to 16-bit Pixel Value Scaler', category: 'image',
    description: 'Scale an 8-bit channel value (0-255) to 16-bit (0-65535).',
    inputs: [{ id: 'v', label: '8-bit Value (0-255)', type: 'number', min: 0, max: 255, required: true }],
    run(inputs) { return { output: `8-bit: ${inputs.v}\n16-bit: ${Math.round((inputs.v / 255) * 65535)}\nNormalized: ${(inputs.v / 255).toFixed(4)}` }; }
  },
  {
    id: 'gamma-calc', name: 'Gamma Correction Calculator', category: 'image',
    description: 'Apply gamma encoding/decoding to a normalized or 8-bit pixel value.',
    inputs: [{ id: 'v', label: 'Pixel Value (0-255)', type: 'number', min: 0, max: 255, required: true }, { id: 'g', label: 'Gamma', type: 'number', step: 'any', placeholder: '2.2' }],
    run(inputs) {
      const g = inputs.g || 2.2, n = inputs.v / 255;
      return { output: `Linearized (v^g): ${Math.round(Math.pow(n, g)*255)}\nGamma Encoded (v^(1/g)): ${Math.round(Math.pow(n, 1/g)*255)}` };
    }
  },
  {
    id: 'brightness-formula', name: 'Pixel Brightness Adjuster', category: 'image',
    description: 'Calculate adjusted RGB values after adding a brightness offset.',
    inputs: [{ id: 'r', label: 'R', type: 'number', required: true }, { id: 'g', label: 'G', type: 'number', required: true }, { id: 'b', label: 'B', type: 'number', required: true }, { id: 'off', label: 'Offset (-255 to 255)', type: 'number', required: true }],
    run(inputs) {
      const c = v => Math.max(0, Math.min(255, Math.round(v + inputs.off)));
      return { output: `Adjusted RGB: (${c(inputs.r)}, ${c(inputs.g)}, ${c(inputs.b)})` };
    }
  },
  {
    id: 'contrast-formula', name: 'Pixel Contrast Adjuster', category: 'image',
    description: 'Apply standard contrast formula to an RGB pixel.',
    inputs: [{ id: 'r', label: 'R', type: 'number', required: true }, { id: 'g', label: 'G', type: 'number', required: true }, { id: 'b', label: 'B', type: 'number', required: true }, { id: 'c', label: 'Contrast (-100 to 100)', type: 'number', required: true }],
    run(inputs) {
      const f = (259 * (inputs.c + 255)) / (255 * (259 - inputs.c));
      const adj = v => Math.max(0, Math.min(255, Math.round(f * (v - 128) + 128)));
      return { output: `Factor: ${f.toFixed(4)}\nAdjusted RGB: (${adj(inputs.r)}, ${adj(inputs.g)}, ${adj(inputs.b)})` };
    }
  },
  {
    id: 'hist-eq-range', name: 'Histogram Min-Max Stretch Calculator', category: 'image',
    description: 'Stretch a pixel value from [min, max] to full [0, 255] range.',
    inputs: [{ id: 'val', label: 'Pixel Value', type: 'number', required: true }, { id: 'min', label: 'Image Min', type: 'number', required: true }, { id: 'max', label: 'Image Max', type: 'number', required: true }],
    run(inputs) {
      if (inputs.max === inputs.min) return { error: 'Max cannot equal Min.' };
      const res = Math.round(((inputs.val - inputs.min) / (inputs.max - inputs.min)) * 255);
      return { output: `Stretched Value: ${Math.max(0, Math.min(255, res))}` };
    }
  },
  {
    id: 'exif-ref', name: 'EXIF Metadata Fields Reference', category: 'image',
    description: 'Reference guide for standard camera EXIF tags.',
    inputs: [{ id: 'cat', label: 'Category', type: 'select', options: ['Camera & Lens', 'Exposure', 'GPS & Time'] }],
    run(inputs) {
      const ref = {
        'Camera & Lens': 'Make, Model, LensModel, FocalLength, FocalLengthIn35mmFilm, Orientation',
        'Exposure': 'ExposureTime (Shutter), FNumber (Aperture), ISOSpeedRatings, ExposureBiasValue, WhiteBalance, Flash',
        'GPS & Time': 'DateTimeOriginal, GPSLatitude, GPSLongitude, GPSAltitude, ColorSpace'
      };
      return { output: ref[inputs.cat] };
    }
  },
  {
    id: 'sensor-sizes', name: 'Camera Sensor Size Reference', category: 'image',
    description: 'Compare dimensions and crop factors of camera sensors.',
    inputs: [{ id: 'sensor', label: 'Sensor Format', type: 'select', options: ['Full Frame (35mm)', 'APS-C (Canon)', 'APS-C (Nikon/Sony)', 'Micro Four Thirds', '1-inch', '1/1.7-inch (Smartphone)'] }],
    run(inputs) {
      const m = {
        'Full Frame (35mm)': '36 × 24 mm | Crop Factor: 1.0x | Area: 864 mm²',
        'APS-C (Canon)': '22.3 × 14.9 mm | Crop Factor: 1.6x | Area: 332 mm²',
        'APS-C (Nikon/Sony)': '23.5 × 15.6 mm | Crop Factor: 1.5x | Area: 367 mm²',
        'Micro Four Thirds': '17.3 × 13 mm | Crop Factor: 2.0x | Area: 225 mm²',
        '1-inch': '13.2 × 8.8 mm | Crop Factor: 2.7x | Area: 116 mm²',
        '1/1.7-inch (Smartphone)': '7.6 × 5.7 mm | Crop Factor: 4.55x | Area: 43 mm²'
      };
      return { output: m[inputs.sensor] };
    }
  },
  {
    id: 'focal-equiv', name: '35mm Equivalent Focal Length', category: 'image',
    description: 'Calculate 35mm full-frame equivalent focal length and aperture.',
    inputs: [{ id: 'fl', label: 'Lens Focal Length (mm)', type: 'number', required: true }, { id: 'crop', label: 'Crop Factor', type: 'number', step: 'any', placeholder: '1.5', required: true }],
    run(inputs) { return { output: `35mm Equivalent Focal Length: ${(inputs.fl * inputs.crop).toFixed(1)} mm` }; }
  },
  {
    id: 'dof-calc', name: 'Depth of Field (DoF) Calculator', category: 'image',
    description: 'Estimate near/far focus limits and total depth of field.',
    inputs: [
      { id: 'fl', label: 'Focal Length (mm)', type: 'number', placeholder: '50', required: true },
      { id: 'f', label: 'Aperture (f-number)', type: 'number', step: 'any', placeholder: '2.8', required: true },
      { id: 'dist', label: 'Subject Distance (m)', type: 'number', step: 'any', placeholder: '3', required: true }
    ],
    run(inputs) {
      const fl = inputs.fl, f = inputs.f, d = inputs.dist * 1000, coc = 0.03;
      const H = (fl * fl) / (f * coc) + fl;
      const near = (d * (H - fl)) / (H + d - 2 * fl);
      const far = d < H ? (d * (H - fl)) / (H - d) : Infinity;
      return { output: `Hyperfocal: ${(H/1000).toFixed(2)} m\nNear Limit: ${(near/1000).toFixed(2)} m\nFar Limit: ${far === Infinity ? 'Infinity' : (far/1000).toFixed(2)+' m'}\nTotal DoF: ${far === Infinity ? 'Infinite' : ((far-near)/1000).toFixed(2)+' m'}` };
    }
  },
  {
    id: 'hyperfocal-calc', name: 'Hyperfocal Distance Calculator', category: 'image',
    description: 'Calculate hyperfocal distance for landscape photography.',
    inputs: [
      { id: 'fl', label: 'Focal Length (mm)', type: 'number', placeholder: '24', required: true },
      { id: 'f', label: 'Aperture (f-stop)', type: 'number', step: 'any', placeholder: '8', required: true },
      { id: 'coc', label: 'Circle of Confusion (mm)', type: 'number', step: 'any', placeholder: '0.03' }
    ],
    run(inputs) {
      const coc = inputs.coc || 0.03;
      const H = (inputs.fl ** 2) / (inputs.f * coc) + inputs.fl;
      return { output: `Hyperfocal Distance: ${(H / 1000).toFixed(2)} meters (${(H / 304.8).toFixed(2)} ft)` };
    }
  },
  {
    id: 'ev-calc', name: 'Exposure Value (EV) Calculator', category: 'image',
    description: 'Calculate Exposure Value (EV at ISO 100) from aperture and shutter speed.',
    inputs: [
      { id: 'f', label: 'Aperture (f-stop)', type: 'number', step: 'any', placeholder: '2.8', required: true },
      { id: 't', label: 'Shutter Speed (seconds, e.g. 0.01)', type: 'number', step: 'any', placeholder: '0.008', required: true }
    ],
    run(inputs) {
      const ev = Math.log2((inputs.f * inputs.f) / inputs.t);
      return { output: `Exposure Value (EV100): ${ev.toFixed(2)}` };
    }
  },
  {
    id: 'exposure-triangle', name: 'Equivalent Exposure Calculator', category: 'image',
    description: 'Calculate new shutter speed when changing aperture or ISO.',
    inputs: [
      { id: 'f1', label: 'Old Aperture', type: 'number', step: 'any', placeholder: '2.8', required: true },
      { id: 't1', label: 'Old Shutter (s)', type: 'number', step: 'any', placeholder: '0.01', required: true },
      { id: 'f2', label: 'New Aperture', type: 'number', step: 'any', placeholder: '5.6', required: true }
    ],
    run(inputs) {
      const t2 = inputs.t1 * Math.pow(inputs.f2 / inputs.f1, 2);
      return { output: `New Equivalent Shutter Speed: ${t2.toFixed(5)} s (approx 1/${Math.round(1/t2)} s)` };
    }
  },
  {
    id: 'bokeh-calc', name: 'Relative Bokeh Blur Estimator', category: 'image',
    description: 'Estimate entrance pupil diameter (focal length / f-stop) for background blur.',
    inputs: [{ id: 'fl', label: 'Focal Length (mm)', type: 'number', required: true }, { id: 'f', label: 'Aperture (f-stop)', type: 'number', step: 'any', required: true }],
    run(inputs) { return { output: `Entrance Pupil Diameter: ${(inputs.fl / inputs.f).toFixed(2)} mm` }; }
  },
  {
    id: 'fstop-list', name: 'F-Stop Scale Reference', category: 'image',
    description: 'List standard full-stop, half-stop, and third-stop aperture numbers.',
    inputs: [{ id: 'scale', label: 'Scale', type: 'select', options: ['Full Stops', 'Half Stops', 'Third Stops'] }],
    run(inputs) {
      const m = {
        'Full Stops': 'f/1, f/1.4, f/2, f/2.8, f/4, f/5.6, f/8, f/11, f/16, f/22, f/32',
        'Half Stops': 'f/1, f/1.2, f/1.4, f/1.7, f/2, f/2.4, f/2.8, f/3.3, f/4, f/4.8, f/5.6, f/6.7, f/8, f/9.5, f/11, f/13, f/16',
        'Third Stops': 'f/1, f/1.1, f/1.2, f/1.4, f/1.6, f/1.8, f/2, f/2.2, f/2.5, f/2.8, f/3.2, f/3.5, f/4, f/4.5, f/5, f/5.6, f/6.3, f/7.1, f/8'
      };
      return { output: m[inputs.scale] };
    }
  },
  {
    id: 'shutter-list', name: 'Standard Shutter Speeds Reference', category: 'image',
    description: 'List standard full-stop camera shutter speeds.',
    inputs: [{ id: 'type', label: 'Range', type: 'select', options: ['Fast Action', 'Standard Handheld', 'Long Exposure'] }],
    run(inputs) {
      const m = {
        'Fast Action': '1/8000s, 1/4000s, 1/2000s, 1/1000s, 1/500s',
        'Standard Handheld': '1/250s, 1/125s, 1/60s, 1/30s',
        'Long Exposure': '1/15s, 1/8s, 1/4s, 1/2s, 1s, 2s, 4s, 8s, 15s, 30s'
      };
      return { output: m[inputs.type] };
    }
  },
  {
    id: 'iso-list', name: 'Standard ISO Sensitivity Reference', category: 'image',
    description: 'List standard camera ISO values and typical use cases.',
    inputs: [{ id: 'dummy', label: 'Lighting', type: 'select', options: ['Bright Sun', 'Overcast / Shade', 'Indoor / Low Light', 'Night / Astro'] }],
    run(inputs) {
      const m = {
        'Bright Sun': 'ISO 50, ISO 100, ISO 200',
        'Overcast / Shade': 'ISO 400, ISO 800',
        'Indoor / Low Light': 'ISO 1600, ISO 3200',
        'Night / Astro': 'ISO 6400, ISO 12800, ISO 25600+'
      };
      return { output: m[inputs.dummy] };
    }
  },
  {
    id: 'wb-guide', name: 'White Balance Kelvin Guide', category: 'image',
    description: 'Find color temperature (Kelvin) for different light sources.',
    inputs: [{ id: 'src', label: 'Light Source', type: 'select', options: ['Candlelight', 'Tungsten Bulb', 'Fluorescent', 'Direct Sunlight', 'Flash', 'Cloudy Sky', 'Deep Shade'] }],
    run(inputs) {
      const m = { Candlelight:'1800K - 2000K', 'Tungsten Bulb':'2700K - 3200K', Fluorescent:'4000K - 4500K', 'Direct Sunlight':'5200K - 5500K', Flash:'5500K - 6000K', 'Cloudy Sky':'6000K - 6500K', 'Deep Shade':'7000K - 8000K' };
      return { output: `${inputs.src}: ${m[inputs.src]}` };
    }
  },
  {
    id: 'golden-ratio-img', name: 'Golden Ratio Image Crop Calculator', category: 'image',
    description: 'Calculate golden ratio (1.618) focal lines for an image.',
    inputs: [{ id: 'w', label: 'Width', type: 'number', required: true }, { id: 'h', label: 'Height', type: 'number', required: true }],
    run(inputs) {
      const phi = 1.61803398875;
      return { output: `Horizontal Lines: ${(inputs.h/phi).toFixed(1)} px & ${(inputs.h - inputs.h/phi).toFixed(1)} px\nVertical Lines: ${(inputs.w/phi).toFixed(1)} px & ${(inputs.w - inputs.w/phi).toFixed(1)} px` };
    }
  },
  {
    id: 'rule-of-thirds', name: 'Rule of Thirds Grid Coordinates', category: 'image',
    description: 'Calculate the 4 intersection power points for Rule of Thirds.',
    inputs: [{ id: 'w', label: 'Width', type: 'number', required: true }, { id: 'h', label: 'Height', type: 'number', required: true }],
    run(inputs) {
      const x1 = Math.round(inputs.w/3), x2 = Math.round(inputs.w*2/3), y1 = Math.round(inputs.h/3), y2 = Math.round(inputs.h*2/3);
      return { output: `Power Points:\nTop-Left: (${x1}, ${y1})\nTop-Right: (${x2}, ${y1})\nBottom-Left: (${x1}, ${y2})\nBottom-Right: (${x2}, ${y2})` };
    }
  },
  {
    id: 'img-comp-ratio', name: 'Image Compression Ratio Calculator', category: 'image',
    description: 'Calculate compression ratio and space savings %.',
    inputs: [{ id: 'orig', label: 'Original Size (KB)', type: 'number', required: true }, { id: 'comp', label: 'Compressed Size (KB)', type: 'number', required: true }],
    run(inputs) {
      const ratio = inputs.orig / inputs.comp;
      const saved = ((inputs.orig - inputs.comp) / inputs.orig) * 100;
      return { output: `Compression Ratio: ${ratio.toFixed(2)}:1\nSpace Saved: ${saved.toFixed(2)}%` };
    }
  },
  {
    id: 'ssim-info', name: 'SSIM Quality Metric Reference', category: 'image',
    description: 'Interpret Structural Similarity Index (SSIM) scores.',
    inputs: [{ id: 'score', label: 'SSIM Score (0 to 1)', type: 'number', step: '0.01', min: 0, max: 1, placeholder: '0.95', required: true }],
    run(inputs) {
      const s = Number(inputs.score);
      const q = s >= 0.98 ? 'Virtually Lossless' : s >= 0.95 ? 'High Visual Quality' : s >= 0.90 ? 'Good (Minor Artifacts)' : 'Visible Degradation';
      return { output: `SSIM: ${s}\nInterpretation: ${q}` };
    }
  },
  {
    id: 'psnr-calc', name: 'PSNR Calculator (from MSE)', category: 'image',
    description: 'Calculate Peak Signal-to-Noise Ratio (dB) from Mean Squared Error.',
    inputs: [{ id: 'mse', label: 'MSE (> 0)', type: 'number', step: 'any', placeholder: '12.5', required: true }, { id: 'max', label: 'Max Pixel Value', type: 'number', placeholder: '255' }],
    run(inputs) {
      if (inputs.mse <= 0) return { output: 'PSNR: Infinity dB (Identical Images)' };
      const max = inputs.max || 255;
      const psnr = 10 * Math.log10((max * max) / inputs.mse);
      return { output: `PSNR = ${psnr.toFixed(2)} dB` };
    }
  },
  {
    id: 'svg-viewbox', name: 'SVG ViewBox Aspect Calculator', category: 'image',
    description: 'Generate SVG viewBox and preserveAspectRatio attributes.',
    inputs: [{ id: 'w', label: 'Width', type: 'number', placeholder: '800', required: true }, { id: 'h', label: 'Height', type: 'number', placeholder: '600', required: true }],
    run(inputs) { return { output: `<svg viewBox="0 0 ${inputs.w} ${inputs.h}" width="${inputs.w}" height="${inputs.h}" xmlns="http://www.w3.org/2000/svg">\n  <!-- SVG content -->\n</svg>` }; }
  },
  {
    id: 'svg-to-datauri', name: 'SVG to Data URI Converter', category: 'image',
    description: 'Convert inline SVG markup into a CSS/HTML Data URI.',
    inputs: [{ id: 'svg', label: 'SVG Markup', type: 'textarea', placeholder: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/></svg>', required: true }],
    run(inputs) {
      const enc = encodeURIComponent(inputs.svg.trim().replace(/\s+/g, ' '));
      return { output: `data:image/svg+xml,${enc}` };
    }
  },
  {
    id: 'b64-img-prefix', name: 'Base64 Image Data URI Builder', category: 'image',
    description: 'Prepend the proper Data URI MIME prefix to a base64 image string.',
    inputs: [
      { id: 'type', label: 'Image Type', type: 'select', options: ['image/png', 'image/jpeg', 'image/webp', 'image/gif', 'image/svg+xml'] },
      { id: 'b64', label: 'Base64 String', type: 'textarea', required: true }
    ],
    run(inputs) { return { output: `data:${inputs.type};base64,${inputs.b64.trim()}` }; }
  },
  {
    id: 'css-img-filter', name: 'CSS Image Filter Generator', category: 'image',
    description: 'Generate CSS filter() string for brightness, contrast, blur, grayscale.',
    inputs: [
      { id: 'bright', label: 'Brightness (%)', type: 'number', placeholder: '100' },
      { id: 'cont', label: 'Contrast (%)', type: 'number', placeholder: '100' },
      { id: 'blur', label: 'Blur (px)', type: 'number', placeholder: '0' },
      { id: 'gray', label: 'Grayscale (%)', type: 'number', placeholder: '0' }
    ],
    run(inputs) {
      return { output: `filter: brightness(${inputs.bright||100}%) contrast(${inputs.cont||100}%) blur(${inputs.blur||0}px) grayscale(${inputs.gray||0}%);` };
    }
  },
  {
    id: 'canvas-mem', name: 'HTML5 Canvas Memory Calculator', category: 'image',
    description: 'Calculate RAM required for an HTML5 Canvas pixel buffer.',
    inputs: [{ id: 'w', label: 'Width', type: 'number', required: true }, { id: 'h', label: 'Height', type: 'number', required: true }],
    run(inputs) {
      const bytes = inputs.w * inputs.h * 4;
      return { output: `Buffer Size: ${bytes.toLocaleString()} bytes (${(bytes/1048576).toFixed(2)} MB)` };
    }
  },
  {
    id: 'spritesheet-calc', name: 'Spritesheet Grid Calculator', category: 'image',
    description: 'Calculate total spritesheet dimensions for N sprites.',
    inputs: [
      { id: 'sw', label: 'Sprite Width (px)', type: 'number', required: true },
      { id: 'sh', label: 'Sprite Height (px)', type: 'number', required: true },
      { id: 'count', label: 'Total Sprites', type: 'number', required: true },
      { id: 'cols', label: 'Columns', type: 'number', required: true }
    ],
    run(inputs) {
      const rows = Math.ceil(inputs.count / inputs.cols);
      return { output: `Grid: ${inputs.cols} cols × ${rows} rows\nTotal Image Size: ${inputs.cols * inputs.sw} × ${rows * inputs.sh} px` };
    }
  },
  {
    id: 'icon-sizes', name: 'App Icon Size Set Reference', category: 'image',
    description: 'List required app icon sizes for iOS, Android, or Web PWA.',
    inputs: [{ id: 'os', label: 'Platform', type: 'select', options: ['iOS', 'Android', 'Web PWA'] }],
    run(inputs) {
      const m = {
        iOS: '1024×1024 (App Store), 180×180 (iPhone @3x), 120×120 (@2x), 167×167 (iPad Pro), 152×152 (iPad)',
        Android: '512×512 (Play Store), 192×192 (xxxhdpi), 144×144 (xxhdpi), 96×96 (xhdpi), 72×72 (hdpi), 48×48 (mdpi)',
        'Web PWA': '512×512, 384×384, 192×192, 152×152, 144×144, 128×128, 96×96, 72×72'
      };
      return { output: m[inputs.os] };
    }
  },
  {
    id: 'favicon-ref', name: 'Favicon Sizes & HTML Reference', category: 'image',
    description: 'Generate standard favicon HTML link tags and sizes.',
    inputs: [{ id: 'dummy', label: 'Include Apple Touch Icon', type: 'checkbox' }],
    run(inputs) {
      let out = `<link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png">\n<link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png">`;
      if (inputs.dummy) out += `\n<link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png">`;
      return { output: out };
    }
  },
  {
    id: 'og-img-check', name: 'Open Graph Image Dimension Checker', category: 'image',
    description: 'Validate dimensions against Facebook/Open Graph recommendations (1200×630).',
    inputs: [{ id: 'w', label: 'Width', type: 'number', required: true }, { id: 'h', label: 'Height', type: 'number', required: true }],
    run(inputs) {
      const ratio = inputs.w / inputs.h;
      const ok = inputs.w >= 1200 && inputs.h >= 630 && Math.abs(ratio - 1.91) < 0.15;
      return { output: `Dimensions: ${inputs.w}×${inputs.h} (Ratio ${ratio.toFixed(2)}:1)\nIdeal: 1200×630 (1.91:1)\nStatus: ${ok ? '✅ Optimal' : '⚠️ Suboptimal (recommended 1200×630)'}` };
    }
  },
  {
    id: 'twitter-img-check', name: 'Twitter Card Image Checker', category: 'image',
    description: 'Check image dimensions for Twitter summary_large_image card.',
    inputs: [{ id: 'w', label: 'Width', type: 'number', required: true }, { id: 'h', label: 'Height', type: 'number', required: true }],
    run(inputs) {
      const ratio = inputs.w / inputs.h;
      return { output: `Ratio: ${ratio.toFixed(2)}:1 (Target 2:1, min 300×157)\nStatus: ${inputs.w >= 600 && Math.abs(ratio - 2) < 0.25 ? '✅ Good' : '⚠️ Adjust toward 2:1 (e.g. 1200×600)'}` };
    }
  },
  {
    id: 'pdf-page-px', name: 'PDF / Print Page Size in Pixels', category: 'image',
    description: 'Convert standard paper sizes (A4, Letter) to pixels at a given DPI.',
    inputs: [{ id: 'size', label: 'Page Size', type: 'select', options: ['A4 (210×297mm)', 'A3 (297×420mm)', 'Letter (8.5×11in)', 'Legal (8.5×14in)'] }, { id: 'dpi', label: 'DPI', type: 'number', placeholder: '300' }],
    run(inputs) {
      const dpi = inputs.dpi || 300;
      const map = { 'A4 (210×297mm)':[8.27,11.69], 'A3 (297×420mm)':[11.69,16.54], 'Letter (8.5×11in)':[8.5,11], 'Legal (8.5×14in)':[8.5,14] };
      const [iw, ih] = map[inputs.size];
      return { output: `${inputs.size} @ ${dpi} DPI = ${Math.round(iw*dpi)} × ${Math.round(ih*dpi)} px` };
    }
  },
  {
    id: 'retina-calc', name: 'Retina / HiDPI (1x, 2x, 3x) Calculator', category: 'image',
    description: 'Calculate 1x, 2x, and 3x asset dimensions from base size.',
    inputs: [{ id: 'w', label: '1x Width', type: 'number', required: true }, { id: 'h', label: '1x Height', type: 'number', required: true }],
    run(inputs) { return { output: `@1x: ${inputs.w} × ${inputs.h}\n@2x: ${inputs.w*2} × ${inputs.h*2}\n@3x: ${inputs.w*3} × ${inputs.h*3}` }; }
  },
  {
    id: 'video-bitrate', name: 'Video File Size & Bitrate Estimator', category: 'image',
    description: 'Estimate video file size from bitrate (Mbps) and duration (minutes).',
    inputs: [{ id: 'mbps', label: 'Bitrate (Mbps)', type: 'number', step: 'any', placeholder: '10', required: true }, { id: 'mins', label: 'Duration (minutes)', type: 'number', step: 'any', placeholder: '5', required: true }],
    run(inputs) {
      const mb = (inputs.mbps * inputs.mins * 60) / 8;
      return { output: `Estimated File Size: ${mb.toFixed(2)} MB (${(mb/1024).toFixed(3)} GB)` };
    }
  },
  {
    id: 'audio-bitrate-ref', name: 'Audio Bitrate & Size Estimator', category: 'image',
    description: 'Estimate audio file size from kbps and duration.',
    inputs: [{ id: 'kbps', label: 'Bitrate (kbps)', type: 'select', options: ['128', '192', '256', '320', '1411 (CD WAV)'] }, { id: 'mins', label: 'Duration (minutes)', type: 'number', step: 'any', placeholder: '4', required: true }],
    run(inputs) {
      const k = parseInt(inputs.kbps, 10);
      const mb = (k * inputs.mins * 60) / 8 / 1024;
      return { output: `Estimated Size @ ${k} kbps: ${mb.toFixed(2)} MB` };
    }
  },
  {
    id: 'codec-compare', name: 'Image Codec Comparison', category: 'image',
    description: 'Compare JPEG, PNG, WebP, and AVIF features.',
    inputs: [{ id: 'codec', label: 'Codec', type: 'select', options: ['JPEG', 'PNG', 'WebP', 'AVIF'] }],
    run(inputs) {
      const m = {
        JPEG: 'Lossy | No Alpha | Best for Photos | Universal Support',
        PNG: 'Lossless | Full Alpha | Best for UI/Text/Screenshots | Large File Size',
        WebP: 'Lossy & Lossless | Alpha + Animation | ~25-35% smaller than JPEG/PNG',
        AVIF: 'Lossy & Lossless | Alpha + HDR | ~50% smaller than JPEG | Modern Browsers'
      };
      return { output: m[inputs.codec] };
    }
  },
  {
    id: 'color-space-ref', name: 'Color Space Gamut Reference', category: 'image',
    description: 'Compare sRGB, Adobe RGB, Display P3, and Rec. 2020.',
    inputs: [{ id: 'cs', label: 'Color Space', type: 'select', options: ['sRGB', 'Display P3', 'Adobe RGB', 'Rec. 2020'] }],
    run(inputs) {
      const m = {
        sRGB: 'Standard Web & Monitors | ~35.9% CIE 1931 | Gamma ~2.2',
        'Display P3': 'Modern Apple/OLED Displays | ~45.5% CIE 1931 (25% larger than sRGB)',
        'Adobe RGB': 'Print & Pro Photography | ~52.1% CIE 1931 (wider cyans/greens)',
        'Rec. 2020': '4K/8K HDR Video | ~75.8% CIE 1931'
      };
      return { output: m[inputs.cs] };
    }
  },
  {
    id: 'icc-profile-ref', name: 'ICC Profile Reference', category: 'image',
    description: 'Explain common ICC color profiles.',
    inputs: [{ id: 'prof', label: 'Profile', type: 'select', options: ['sRGB IEC61966-2.1', 'Adobe RGB (1998)', 'ProPhoto RGB', 'US Web Coated (SWOP) v2'] }],
    run(inputs) {
      const m = {
        'sRGB IEC61966-2.1': 'Default web/screen profile; always embed for consistent browser rendering.',
        'Adobe RGB (1998)': 'Wide-gamut RGB profile for print workflows.',
        'ProPhoto RGB': 'Ultra-wide 16-bit editing space (covers ~90% of visible colors).',
        'US Web Coated (SWOP) v2': 'Standard CMYK press profile for coated magazine/commercial printing.'
      };
      return { output: m[inputs.prof] };
    }
  },
  {
    id: 'heif-vs-jpeg', name: 'HEIF vs JPEG Storage Savings', category: 'image',
    description: 'Estimate storage saved by converting JPEG library to HEIF/HEIC.',
    inputs: [{ id: 'gb', label: 'Current JPEG Library (GB)', type: 'number', step: 'any', placeholder: '50', required: true }],
    run(inputs) {
      const heif = inputs.gb * 0.52;
      return { output: `JPEG Size: ${inputs.gb} GB\nEstimated HEIF Size: ~${heif.toFixed(2)} GB\nEstimated Space Saved: ~${(inputs.gb - heif).toFixed(2)} GB (48%)` };
    }
  }
];
