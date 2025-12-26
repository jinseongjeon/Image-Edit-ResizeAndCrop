import { AspectRatio, ResolutionMode } from './types';

/**
 * Gemini-3.0-Pro-Image resolution table
 * These values are hardcoded and must not be changed
 */
export const PRO_IMAGE_RATIOS: AspectRatio[] = [
  { ratio: '1:1', width: 1024, height: 1024 },
  { ratio: '2:3', width: 848, height: 1264 },
  { ratio: '3:2', width: 1264, height: 848 },
  { ratio: '3:4', width: 896, height: 1200 },
  { ratio: '4:3', width: 1200, height: 896 },
  { ratio: '4:5', width: 928, height: 1152 },
  { ratio: '5:4', width: 1152, height: 928 },
  { ratio: '9:16', width: 768, height: 1376 },
  { ratio: '16:9', width: 1376, height: 768 },
  { ratio: '21:9', width: 1584, height: 672 },
];

/**
 * Gemini-2.5-Flash-Image resolution table
 * These values are hardcoded and must not be changed
 */
export const FLASH_IMAGE_RATIOS: AspectRatio[] = [
  { ratio: '1:1', width: 1024, height: 1024 },
  { ratio: '2:3', width: 832, height: 1248 },
  { ratio: '3:2', width: 1248, height: 832 },
  { ratio: '3:4', width: 864, height: 1184 },
  { ratio: '4:3', width: 1184, height: 864 },
  { ratio: '4:5', width: 896, height: 1152 },
  { ratio: '5:4', width: 1152, height: 896 },
  { ratio: '9:16', width: 768, height: 1344 },
  { ratio: '16:9', width: 1344, height: 768 },
  { ratio: '21:9', width: 1536, height: 672 },
];

/**
 * Seedream-4.5 resolution table
 * These values are hardcoded and must not be changed
 */
export const SEEDREAM_RATIOS: AspectRatio[] = [
  { ratio: '1:1', width: 2048, height: 2048 },
  { ratio: '4:3', width: 2304, height: 1728 },
  { ratio: '3:4', width: 1728, height: 2304 },
  { ratio: '16:9', width: 2560, height: 1440 },
  { ratio: '9:16', width: 1440, height: 2560 },
  { ratio: '3:2', width: 2496, height: 1664 },
  { ratio: '2:3', width: 1664, height: 2496 },
  { ratio: '21:9', width: 3024, height: 1296 },
];

/**
 * Flux Kontext fixed resolution list
 * These values are hardcoded exactly as specified and must not be changed
 * Order: all resolutions must be evaluated
 */
export const FLUX_KONTEXT_RESOLUTIONS: AspectRatio[] = [
  { ratio: '672:1568', width: 672, height: 1568 },   // AR: 0.42857
  { ratio: '688:1504', width: 688, height: 1504 },     // AR: 0.45745
  { ratio: '720:1456', width: 720, height: 1456 },     // AR: 0.49451
  { ratio: '752:1392', width: 752, height: 1392 },     // AR: 0.54023
  { ratio: '800:1328', width: 800, height: 1328 },     // AR: 0.60241
  { ratio: '832:1248', width: 832, height: 1248 },     // AR: 0.66667
  { ratio: '880:1184', width: 880, height: 1184 },     // AR: 0.74324
  { ratio: '944:1104', width: 944, height: 1104 },     // AR: 0.85507
  { ratio: '1024:1024', width: 1024, height: 1024 },   // AR: 1.00000
  { ratio: '1104:944', width: 1104, height: 944 },     // AR: 1.16949
  { ratio: '1184:880', width: 1184, height: 880 },     // AR: 1.34545
  { ratio: '1248:832', width: 1248, height: 832 },     // AR: 1.50000
  { ratio: '1328:800', width: 1328, height: 800 },     // AR: 1.66000
  { ratio: '1392:752', width: 1392, height: 752 },     // AR: 1.85106
  { ratio: '1456:720', width: 1456, height: 720 },     // AR: 2.02222
  { ratio: '1504:688', width: 1504, height: 688 },     // AR: 2.18605
  { ratio: '1568:672', width: 1568, height: 672 },     // AR: 2.33333
];

/**
 * Get the resolution table for the specified mode
 */
export function getRatiosForMode(mode: ResolutionMode): AspectRatio[] {
  if (mode === 'pro') {
    return PRO_IMAGE_RATIOS;
  } else if (mode === 'flash') {
    return FLASH_IMAGE_RATIOS;
  } else if (mode === 'seedream') {
    return SEEDREAM_RATIOS;
  } else {
    return FLUX_KONTEXT_RESOLUTIONS;
  }
}

/**
 * Calculate the aspect ratio value (width / height)
 */
function getAspectRatioValue(ratio: AspectRatio): number {
  return ratio.width / ratio.height;
}

/**
 * Find the closest matching aspect ratio from the specified mode's table
 * Uses absolute difference to determine the closest match
 * Only matches within the current mode's table (no cross-table matching)
 */
export function findClosestRatio(
  imageWidth: number,
  imageHeight: number,
  mode: ResolutionMode
): AspectRatio {
  const imageRatio = imageWidth / imageHeight;
  const ratios = getRatiosForMode(mode);
  
  let closestRatio = ratios[0];
  let minDifference = Math.abs(getAspectRatioValue(closestRatio) - imageRatio);
  
  for (const ratio of ratios) {
    const ratioValue = getAspectRatioValue(ratio);
    const difference = Math.abs(ratioValue - imageRatio);
    
    if (difference < minDifference) {
      minDifference = difference;
      closestRatio = ratio;
    }
  }
  
  return closestRatio;
}

