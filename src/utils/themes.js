export const themes = {
    neon: {
        name: "Neon Horizon",
        colors: {
            "--bg-color": "#09090b", // Zinc 950
            "--surface-color": "#18181b", // Zinc 900
            "--text-primary": "#f4f4f5", // Zinc 100
            "--text-secondary": "#a1a1aa", // Zinc 400
            "--accent-color": "#a855f7", // Purple 500
            "--error-color": "#fb7185", // Rose 400
            "--success-color": "#22c55e", // Green 500
            "--key-bg": "#27272a", // Zinc 800
            "--key-active-bg": "#a855f7", // Purple 500
            "--key-text": "#f4f4f5", // Zinc 100
            "--finger-pinky": "#a21caf", // Fuchsia 700 (Darker)
            "--finger-ring": "#7e22ce", // Purple 700 (Darker)
            "--finger-middle": "#6d28d9", // Violet 700 (Darker)
            "--finger-index-left": "#4338ca", // Indigo 700 (Darker)
            "--finger-index-right": "#1d4ed8", // Blue 700 (Darker)
        },
        backgroundImage: "url('/neon_horizon_background.png')"
    },
    matcha: {
        name: "Matcha Zen",
        colors: {
            "--bg-color": "#f0fdf4", // Green 50
            "--surface-color": "#dcfce7", // Green 100
            "--text-primary": "#14532d", // Green 900
            "--text-secondary": "#166534", // Green 800
            "--accent-color": "#65a30d", // Lime 600
            "--error-color": "#ef4444", // Red 500
            "--success-color": "#15803d", // Green 700
            "--key-bg": "#bbf7d0", // Green 200
            "--key-active-bg": "#65a30d", // Lime 600
            "--key-text": "#14532d", // Green 900
            "--finger-pinky": "#15803d", // Green 700 (Dark Outer)
            "--finger-ring": "#16a34a", // Green 600
            "--finger-middle": "#22c55e", // Green 500
            "--finger-index-left": "#4ade80", // Green 400
            "--finger-index-right": "#86efac", // Green 300 (Light Center)
        }
    },
    nordic: {
        name: "Nordic Frost",
        colors: {
            "--bg-color": "#1e293b", // Slate 800
            "--surface-color": "#334155", // Slate 700
            "--text-primary": "#f8fafc", // Slate 50
            "--text-secondary": "#cbd5e1", // Slate 300
            "--accent-color": "#38bdf8", // Sky 400
            "--error-color": "#f97316", // Orange 500
            "--success-color": "#2dd4bf", // Teal 400
            "--key-bg": "#475569", // Slate 600
            "--key-active-bg": "#38bdf8", // Sky 400
            "--key-text": "#f8fafc", // Slate 50
            "--finger-pinky": "#cbd5e1", // Slate 300 (Reversed: Light Outer)
            "--finger-ring": "#94a3b8", // Slate 400
            "--finger-middle": "#64748b", // Slate 500
            "--finger-index-left": "#4f5f76ff", // Slate 600
            "--finger-index-right": "#3f5068ff", // Slate 700 (Reversed: Dark Center)
        }
    },
    coffee: {
        name: "Coffee House",
        colors: {
            "--bg-color": "#3e2723", // Deep Coffee Brown
            "--surface-color": "#4e342e", // Rich Espresso
            "--text-primary": "#efebe9", // Cream
            "--text-secondary": "#bcaaa4", // Light Tan
            "--accent-color": "#8d6e63", // Medium Roast
            "--error-color": "#d32f2f", // Coffee Cherry Red
            "--success-color": "#7cb342", // Coffee Plant Green
            "--key-bg": "#5d4037", // Dark Roast
            "--key-active-bg": "#8d6e63", // Medium Roast
            "--key-text": "#efebe9", // Cream
            "--finger-pinky": "#bcaaa4", // Light Tan (Lightest Outer)
            "--finger-ring": "#8d6e63", // Medium Roast
            "--finger-middle": "#7a5549ff", // Chocolate
            "--finger-index-left": "#69483eff", // Dark Roast (Dark Inner, distinct from bg)
            "--finger-index-right": "#5c3d36ff", // Rich Espresso (Slightly darker, still distinct)
        }
    },
    beach: {
        name: "Sandy Beach",
        colors: {
            "--bg-color": "#fffbeb", // Amber 50
            "--surface-color": "#fef3c7", // Amber 100
            "--text-primary": "#451a03", // Amber 950
            "--text-secondary": "#b45309", // Amber 700
            "--accent-color": "#0ea5e9", // Sky 500
            "--error-color": "#ef4444", // Red 500
            "--success-color": "#10b981", // Emerald 500
            "--key-bg": "#e6dbac", // Custom Sand
            "--key-active-bg": "#3b82f6", // Water Blue (Blue 500)
            "--key-text": "#451a03", // Amber 950
            "--finger-pinky": "#f59e0b", // Amber 500
            "--finger-ring": "#fbbf24", // Amber 400
            "--finger-middle": "#fad047ff", // Amber 300
            "--finger-index-left": "#f8db65ff", // Amber 200
            "--finger-index-right": "#fde68a", // Amber 600 (Darkened for contrast)
        }
    },
    forest: {
        name: "Forest Retreat",
        colors: {
            "--bg-color": "#1a4d2e", // Deep Forest Green
            "--surface-color": "#2d5a3d", // Forest Green
            "--text-primary": "#d4e8e0", // Soft Mint
            "--text-secondary": "#a8d5a0", // Light Sage
            "--accent-color": "#86b38f", // Sage Green
            "--error-color": "#ff6b6b", // Soft Red
            "--success-color": "#5f9a6d", // Forest Success
            "--key-bg": "#4a7c59", // Medium Forest
            "--key-active-bg": "#86b38f", // Sage Green
            "--key-text": "#d4e8e0", // Soft Mint
            "--finger-pinky": "#81c784", // Light Green
            "--finger-ring": "#66bb6a", // Medium Green
            "--finger-middle": "#4caf50", // Green
            "--finger-index-left": "#43a047", // Darker Green
            "--finger-index-right": "#2e7d32", // Forest Green
        },
        backgroundImage: "url('/forest_mono_background.png')"
    }
};
