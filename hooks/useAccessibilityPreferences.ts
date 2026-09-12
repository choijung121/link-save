import { useEffect, useState } from 'react';
import { AccessibilityInfo, Platform } from 'react-native';

export function useAccessibilityPreferences() {
  const [reduceMotion, setReduceMotion] = useState(true);
  const [solidMaterials, setSolidMaterials] = useState(true);
  useEffect(() => {
    let active = true;
    let transparency = true;
    let contrast = false;
    const updateMaterial = () => {
      if (active) setSolidMaterials(transparency || contrast);
    };
    void AccessibilityInfo.isReduceMotionEnabled()
      .then((value) => {
        if (active) setReduceMotion(value);
      })
      .catch(() => {});
    const motion = AccessibilityInfo.addEventListener('reduceMotionChanged', setReduceMotion);
    if (Platform.OS !== 'ios')
      return () => {
        active = false;
        motion.remove();
      };
    void Promise.all([
      AccessibilityInfo.isReduceTransparencyEnabled(),
      AccessibilityInfo.isDarkerSystemColorsEnabled(),
    ])
      .then(([reduce, more]) => {
        transparency = reduce;
        contrast = more;
        updateMaterial();
      })
      .catch(() => {});
    const reduced = AccessibilityInfo.addEventListener('reduceTransparencyChanged', (value) => {
      transparency = value;
      updateMaterial();
    });
    const increased = AccessibilityInfo.addEventListener('darkerSystemColorsChanged', (value) => {
      contrast = value;
      updateMaterial();
    });
    return () => {
      active = false;
      motion.remove();
      reduced.remove();
      increased.remove();
    };
  }, []);
  return { reduceMotion, solidMaterials };
}
