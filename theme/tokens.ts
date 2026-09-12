import { DynamicColorIOS, Platform } from 'react-native';
const adaptive = (
  light: string,
  dark: string,
  highContrastLight = light,
  highContrastDark = dark
) =>
  Platform.OS === 'ios'
    ? DynamicColorIOS({ light, dark, highContrastLight, highContrastDark })
    : light;
export const tokens = {
  color: {
    canvas: adaptive('#F4F7FC', '#080C14'),
    glass: adaptive('rgba(255,255,255,0.38)', 'rgba(25,35,53,0.38)'),
    glassEdge: adaptive('rgba(255,255,255,0.9)', 'rgba(180,205,240,0.35)', '#636366', '#AEAEB2'),
    control: adaptive('#F2F2F7', '#1C1C1E'),
    selected: adaptive('#E5E5EA', '#3A3A3C'),
    primary: adaptive('#000000', '#FFFFFF'),
    secondary: adaptive('#636366', '#AEAEB2', '#3A3A3C', '#EBEBF5'),
    border: adaptive('#D1D1D6', '#48484A', '#636366', '#AEAEB2'),
    accent: adaptive('#0066CC', '#0A84FF', '#004C99', '#64B5FF'),
    onAccent: adaptive('#FFFFFF', '#000000'),
    folder: adaptive('#007AFF', '#64B5FF'),
    folderTab: adaptive('#007AFF', '#64B5FF'),
    overlay: 'rgba(0,0,0,0.4)',
    error: adaptive('#B42318', '#FF9B95'),
  },
  space: { xs: 4, sm: 8, md: 12, lg: 16, xl: 24, xxl: 32, huge: 48 },
  radius: { sm: 8, md: 12, lg: 20, pill: 999 },
  type: { small: 13, body: 17, row: 17, title: 34, icon: 28, largeIcon: 40 },
  layout: {
    touch: 44,
    field: 48,
    navHeight: 66,
    navBottom: 22,
    navWidth: 244,
    addSize: 58,
    bottomClearance: 112,
    thumbnail: 62,
    folderWidth: 80,
    folderHeight: 60,
    sheetMax: '90%' as const,
  },
  typography: { titleLeading: 41, titleTracking: -0.4, bodyLeading: 22, captionLeading: 18 },
  material: { intensity: 80 },
  opacity: { pressed: 0.6 },
};
