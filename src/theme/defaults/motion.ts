import type { Motion, MotionScheme, SpringConfig, SpringSet } from '@/theme/motion';

// The M3 damping values below are `dampingRatio * 2 * sqrt(stiffness)`, i.e. they assume mass 1.
function spring(damping: number, stiffness: number): SpringConfig {
  return { damping, stiffness, mass: 1 };
}

function buildSprings(): { expressive: SpringSet; standard: SpringSet } {
  return {
    expressive: {
      fastSpatial: spring(33.9, 800),
      fastEffects: spring(123.3, 3800),
      defaultSpatial: spring(31.2, 380),
      defaultEffects: spring(80, 1600),
      slowSpatial: spring(22.6, 200),
      slowEffects: spring(56.6, 800),
    },
    standard: {
      fastSpatial: spring(67.3, 1400),
      fastEffects: spring(123.3, 3800),
      defaultSpatial: spring(47.6, 700),
      defaultEffects: spring(80, 1600),
      slowSpatial: spring(31.2, 300),
      slowEffects: spring(56.6, 800),
    },
  };
}

export function buildMotion(motionScheme: MotionScheme): Motion {
  const springs = buildSprings();
  return {
    scheme: motionScheme,
    spring: springs[motionScheme],
    springs,
    easing: {
      emphasized: [0.2, 0, 0, 1],
      emphasizedDecelerate: [0.05, 0.7, 0.1, 1],
      emphasizedAccelerate: [0.3, 0, 0.8, 0.15],
      standard: [0.2, 0, 0, 1],
      standardDecelerate: [0, 0, 0, 1],
      standardAccelerate: [0.3, 0, 1, 1],
      legacy: [0.4, 0, 0.2, 1],
      legacyAccelerate: [0.4, 0, 1, 1],
      legacyDecelerate: [0, 0, 0.2, 1],
      linear: [0, 0, 1, 1],
    },
    duration: {
      short1: 50,
      short2: 100,
      short3: 150,
      short4: 200,
      medium1: 250,
      medium2: 300,
      medium3: 350,
      medium4: 400,
      long1: 450,
      long2: 500,
      long3: 550,
      long4: 600,
      extraLong1: 700,
      extraLong2: 800,
      extraLong3: 900,
      extraLong4: 1000,
    },
  };
}
