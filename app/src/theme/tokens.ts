// 자동 생성 파일이에요. 직접 고치지 말고 scripts/gen-tokens.mjs를 실행하세요.
// 원본: design 브랜치 design/system/tokens.json (모두돌봄 v5)

export const colors = {
  "light": {
    "bgLayerDefault": "#FFFFFF",
    "bgLayerFloating": "#FFFFFF",
    "bgLayerBasement": "#F2F4F2",
    "bgNeutralWeak": "#EEF1EF",
    "bgNeutralWeakPressed": "#E4E7E5",
    "bgNeutralSolid": "#1E231F",
    "bgNeutralSolidPressed": "#323733",
    "bgBrandSolid": "#05773B",
    "bgBrandSolidPressed": "#026430",
    "bgBrandWeak": "#E8F9EB",
    "bgBrandWeakPressed": "#D3F1D9",
    "bgCriticalSolid": "#C22826",
    "bgCriticalWeak": "#FFEFED",
    "bgInformativeWeak": "#EBF5FF",
    "bgWarningWeak": "#FFF5D7",
    "bgDisabled": "#E9ECEA",
    "fgNeutral": "#131714",
    "fgNeutralMuted": "#444945",
    "fgNeutralSubtle": "#666A66",
    "fgPlaceholder": "#676A67",
    "fgDisabled": "#A3A5A3",
    "fgBrand": "#036A34",
    "fgOnBrandSolid": "#FFFFFF",
    "fgOnNeutralSolid": "#FFFFFF",
    "fgOnCriticalSolid": "#FFFFFF",
    "fgCritical": "#B7191C",
    "fgInformative": "#0064B9",
    "fgPositive": "#036A34",
    "fgWarning": "#8A5600",
    "strokeNeutralSubtle": "#E3E5E3",
    "strokeNeutralWeak": "#D6D8D6",
    "strokeNeutralSolid": "#7E817E",
    "strokeNeutralContrast": "#131714",
    "strokeBrandSolid": "#036A34",
    "strokeCriticalSolid": "#B7191C",
    "strokeFocusRing": "#006AC0",
    "bgOverlay": "#00000080",
    "bgTransparentPressed": "#0000000f",
    "bgTintSand": "#F6E9D5",
    "fgTintSand": "#65461E",
    "bgTintSky": "#DAEEFE",
    "fgTintSky": "#225176",
    "bgTintMoss": "#DFF1DB",
    "fgTintMoss": "#29532B",
    "bgTintPeach": "#FFE4DA",
    "fgTintPeach": "#7F422D",
    "fgRating": "#E5A323"
  },
  "dark": {
    "bgLayerDefault": "#0B0E0C",
    "bgLayerFloating": "#161916",
    "bgLayerBasement": "#050605",
    "bgNeutralWeak": "#1F2320",
    "bgNeutralWeakPressed": "#2B2F2C",
    "bgNeutralSolid": "#E5E9E6",
    "bgNeutralSolidPressed": "#CBCFCC",
    "bgBrandSolid": "#05773B",
    "bgBrandSolidPressed": "#026430",
    "bgBrandWeak": "#0E2B18",
    "bgBrandWeakPressed": "#153921",
    "bgCriticalSolid": "#C22826",
    "bgCriticalWeak": "#391A17",
    "bgInformativeWeak": "#0F253B",
    "bgWarningWeak": "#342707",
    "bgDisabled": "#1D201E",
    "fgNeutral": "#F0F2F0",
    "fgNeutralMuted": "#C8CCC8",
    "fgNeutralSubtle": "#A2A6A3",
    "fgPlaceholder": "#969996",
    "fgDisabled": "#535653",
    "fgBrand": "#63CA84",
    "fgOnBrandSolid": "#FFFFFF",
    "fgOnNeutralSolid": "#0B0E0C",
    "fgOnCriticalSolid": "#FFFFFF",
    "fgCritical": "#F9786C",
    "fgInformative": "#6DB0F4",
    "fgPositive": "#63CA84",
    "fgWarning": "#EBBD57",
    "strokeNeutralSubtle": "#1D201D",
    "strokeNeutralWeak": "#2B2F2C",
    "strokeNeutralSolid": "#787B78",
    "strokeNeutralContrast": "#F0F2F0",
    "strokeBrandSolid": "#58B575",
    "strokeCriticalSolid": "#F27166",
    "strokeFocusRing": "#6DB0F4",
    "bgOverlay": "#000000a6",
    "bgTransparentPressed": "#ffffff14",
    "bgTintSand": "#3A2B16",
    "fgTintSand": "#E9CCA6",
    "bgTintSky": "#1A3040",
    "fgTintSky": "#A5D0F6",
    "bgTintMoss": "#21331D",
    "fgTintMoss": "#AEDCAE",
    "bgTintPeach": "#41261C",
    "fgTintPeach": "#FCBDA7",
    "fgRating": "#F2B036"
  }
} as const;

export type ColorName = keyof typeof colors.light;

export const typography = {
  "heroTitle": {
    "family": "display",
    "fontSize": 30,
    "lineHeight": 40,
    "fontWeight": "800",
    "letterSpacing": -0.8
  },
  "screenTitle": {
    "family": "display",
    "fontSize": 26,
    "lineHeight": 36,
    "fontWeight": "700",
    "letterSpacing": -0.6
  },
  "sectionTitle": {
    "family": "display",
    "fontSize": 20,
    "lineHeight": 28,
    "fontWeight": "700",
    "letterSpacing": -0.3
  },
  "cardTitle": {
    "family": "display",
    "fontSize": 17,
    "lineHeight": 24,
    "fontWeight": "700",
    "letterSpacing": 0
  },
  "price": {
    "family": "display",
    "fontSize": 20,
    "lineHeight": 28,
    "fontWeight": "700",
    "letterSpacing": -0.2
  },
  "figure": {
    "family": "display",
    "fontSize": 34,
    "lineHeight": 42,
    "fontWeight": "700",
    "letterSpacing": -0.8
  },
  "wheel": {
    "family": "display",
    "fontSize": 22,
    "lineHeight": 44,
    "fontWeight": "700",
    "letterSpacing": 0
  },
  "buttonLarge": {
    "family": "sans",
    "fontSize": 17,
    "lineHeight": 24,
    "fontWeight": "600",
    "letterSpacing": 0
  },
  "buttonMedium": {
    "family": "sans",
    "fontSize": 16,
    "lineHeight": 22,
    "fontWeight": "600",
    "letterSpacing": 0
  },
  "buttonSmall": {
    "family": "sans",
    "fontSize": 14,
    "lineHeight": 20,
    "fontWeight": "600",
    "letterSpacing": 0
  },
  "listTitle": {
    "family": "sans",
    "fontSize": 16,
    "lineHeight": 22,
    "fontWeight": "600",
    "letterSpacing": 0
  },
  "body": {
    "family": "sans",
    "fontSize": 16,
    "lineHeight": 24,
    "fontWeight": "400",
    "letterSpacing": 0
  },
  "bodyStrong": {
    "family": "sans",
    "fontSize": 16,
    "lineHeight": 24,
    "fontWeight": "600",
    "letterSpacing": 0
  },
  "label": {
    "family": "sans",
    "fontSize": 14,
    "lineHeight": 20,
    "fontWeight": "500",
    "letterSpacing": 0
  },
  "detail": {
    "family": "sans",
    "fontSize": 13,
    "lineHeight": 19,
    "fontWeight": "400",
    "letterSpacing": 0
  },
  "tag": {
    "family": "sans",
    "fontSize": 12,
    "lineHeight": 16,
    "fontWeight": "500",
    "letterSpacing": 0
  },
  "t1": {
    "family": "sans",
    "fontSize": 12,
    "lineHeight": 16,
    "fontWeight": "400",
    "letterSpacing": 0
  },
  "t2": {
    "family": "sans",
    "fontSize": 13,
    "lineHeight": 19,
    "fontWeight": "400",
    "letterSpacing": 0
  },
  "t3": {
    "family": "sans",
    "fontSize": 14,
    "lineHeight": 20,
    "fontWeight": "400",
    "letterSpacing": 0
  },
  "t4": {
    "family": "sans",
    "fontSize": 16,
    "lineHeight": 24,
    "fontWeight": "400",
    "letterSpacing": 0
  },
  "t5": {
    "family": "sans",
    "fontSize": 17,
    "lineHeight": 24,
    "fontWeight": "400",
    "letterSpacing": 0
  },
  "t6": {
    "family": "sans",
    "fontSize": 20,
    "lineHeight": 28,
    "fontWeight": "400",
    "letterSpacing": 0
  },
  "t7": {
    "family": "sans",
    "fontSize": 22,
    "lineHeight": 30,
    "fontWeight": "400",
    "letterSpacing": 0
  },
  "t8": {
    "family": "sans",
    "fontSize": 26,
    "lineHeight": 36,
    "fontWeight": "400",
    "letterSpacing": 0
  },
  "t9": {
    "family": "sans",
    "fontSize": 30,
    "lineHeight": 40,
    "fontWeight": "400",
    "letterSpacing": 0
  },
  "t10": {
    "family": "sans",
    "fontSize": 34,
    "lineHeight": 42,
    "fontWeight": "400",
    "letterSpacing": 0
  }
} as const;

export type TypographyName = keyof typeof typography;

export const spacing = {
  "x0_5": 2,
  "x1": 4,
  "x1_5": 6,
  "x2": 8,
  "x2_5": 10,
  "x3": 12,
  "x3_5": 14,
  "x4": 16,
  "x5": 20,
  "x6": 24,
  "x8": 32,
  "x10": 40,
  "x14": 56,
  "gutter": 20,
  "stackTitle": 8,
  "stackSection": 32,
  "ctaGap": 12
} as const;

export const radius = {
  "r1": 4,
  "r1_5": 6,
  "r2": 8,
  "r3": 12,
  "r4": 16,
  "r6": 24,
  "full": 9999
} as const;

export const size = {
  "buttonXsmall": 32,
  "buttonSmall": 36,
  "buttonMedium": 40,
  "buttonLarge": 56,
  "inputLarge": 52,
  "chipMedium": 36,
  "topNavigation": 56,
  "bottomNavigation": 56,
  "avatarList": 48,
  "icon": 24,
  "wheelItem": 44,
  "avatarCard": 56,
  "touchMin": 44,
  "iconSmall": 20,
  "tick": 24
} as const;
