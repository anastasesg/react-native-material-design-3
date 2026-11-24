export type EasingCurve = [number, number, number, number];

/**
 * Reanimated `withSpring` physics config. `mass` is required: Reanimated merges a
 * partial config over a default of mass 4, which would silently make a
 * `{ damping, stiffness }` pair designed for mass 1 about twice as slow and half as damped.
 */
export type SpringConfig = {
  damping: number;
  stiffness: number;
  mass: number;
};

export type MotionScheme = 'expressive' | 'standard';

export type SpringSet = {
  fastSpatial: SpringConfig;
  fastEffects: SpringConfig;
  defaultSpatial: SpringConfig;
  defaultEffects: SpringConfig;
  slowSpatial: SpringConfig;
  slowEffects: SpringConfig;
};

export type Motion = {
  scheme: MotionScheme;
  spring: SpringSet;
  springs: {
    expressive: SpringSet;
    standard: SpringSet;
  };
  easing: {
    emphasized: EasingCurve;
    emphasizedDecelerate: EasingCurve;
    emphasizedAccelerate: EasingCurve;
    standard: EasingCurve;
    standardDecelerate: EasingCurve;
    standardAccelerate: EasingCurve;
    legacy: EasingCurve;
    legacyAccelerate: EasingCurve;
    legacyDecelerate: EasingCurve;
    linear: EasingCurve;
  };
  duration: {
    short1: 50;
    short2: 100;
    short3: 150;
    short4: 200;
    medium1: 250;
    medium2: 300;
    medium3: 350;
    medium4: 400;
    long1: 450;
    long2: 500;
    long3: 550;
    long4: 600;
    extraLong1: 700;
    extraLong2: 800;
    extraLong3: 900;
    extraLong4: 1000;
  };
};
