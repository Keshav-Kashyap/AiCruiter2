"use client"

import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { CSS_VAR_MAP, DEFAULT_THEME_ID, THEME_LIST, THEMES } from '@/lib/themes';

const STORAGE_KEY = 'qra-theme';

const ThemeContext = createContext({
    themeId: DEFAULT_THEME_ID,
    theme: THEMES[DEFAULT_THEME_ID],
    themes: THEME_LIST,
    setTheme: () => {},
});

function applyThemeToDocument(theme) {
    if (typeof document === 'undefined' || !theme) return;

    const root = document.documentElement;
    root.dataset.theme = theme.id;

    if (theme.isDark) {
        root.classList.add('dark');
    } else {
        root.classList.remove('dark');
    }

    Object.entries(CSS_VAR_MAP).forEach(([tokenKey, cssVarName]) => {
        const value = theme.colors[tokenKey];
        if (value) {
            root.style.setProperty(cssVarName, value);
        }
    });
}

export function AppThemeProvider({ children, defaultTheme = DEFAULT_THEME_ID }) {
    const [themeId, setThemeId] = useState(defaultTheme);

    useEffect(() => {
        try {
            const savedTheme = localStorage.getItem(STORAGE_KEY);
            if (savedTheme && THEMES[savedTheme]) {
                setThemeId(savedTheme);
                applyThemeToDocument(THEMES[savedTheme]);
                return;
            }
        } catch {
            // Ignore storage access errors
        }
        applyThemeToDocument(THEMES[defaultTheme] || THEMES[DEFAULT_THEME_ID]);
    }, [defaultTheme]);

    const setTheme = (nextThemeId) => {
        if (!THEMES[nextThemeId]) return;
        setThemeId(nextThemeId);
        applyThemeToDocument(THEMES[nextThemeId]);
        try {
            localStorage.setItem(STORAGE_KEY, nextThemeId);
        } catch {
            // Ignore storage access errors
        }
    };

    const value = useMemo(() => {
        const activeTheme = THEMES[themeId] || THEMES[DEFAULT_THEME_ID];
        return {
            themeId: activeTheme.id,
            theme: activeTheme,
            themes: THEME_LIST,
            setTheme,
        };
    }, [themeId]);

    return (
        <ThemeContext.Provider value={value}>
            {children}
        </ThemeContext.Provider>
    );
}

export function useAppTheme() {
    return useContext(ThemeContext);
}
