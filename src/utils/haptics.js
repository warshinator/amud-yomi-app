// Haptic feedback utility
// Uses Vibration API where available (Android), silent on iOS (iOS handles haptics natively for PWA)
export function haptic(style = "light") {
  if (!navigator.vibrate) return;
  const patterns = {
    light:   [10],
    medium:  [20],
    heavy:   [30],
    success: [10, 50, 10],
    error:   [50, 30, 50],
    select:  [8],
  };
  navigator.vibrate(patterns[style] || patterns.light);
}
