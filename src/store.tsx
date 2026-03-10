import React, { createContext, useContext, useState, useEffect } from 'react';

interface BabyState {
    name: string;
    age: string;
    allergies: string[];
    onboardingComplete: boolean;
    birthDate: string;
}

interface AppState {
    baby: BabyState;
}

interface AppContextType {
    state: AppState;
    updateBaby: (data: Partial<BabyState>) => void;
    resetApp: () => void;
}

const STORAGE_KEY = 'babyshark_app_data';

const initialState: AppState = {
    baby: {
        name: '',
        age: '6',
        allergies: [],
        onboardingComplete: false,
        birthDate: '',
    }
};

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
    const [state, setState] = useState<AppState>(() => {
        const saved = localStorage.getItem(STORAGE_KEY);
        return saved ? JSON.parse(saved) : initialState;
    });

    useEffect(() => {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    }, [state]);

    const updateBaby = (data: Partial<BabyState>) => {
        setState(prev => ({
            ...prev,
            baby: { ...prev.baby, ...data }
        }));
    };

    const resetApp = () => {
        setState(initialState);
        localStorage.removeItem(STORAGE_KEY);
    };

    return (
        <AppContext.Provider value={{ state, updateBaby, resetApp }}>
            {children}
        </AppContext.Provider>
    );
}

export function useApp() {
    const context = useContext(AppContext);
    if (!context) throw new Error('useApp must be used within an AppProvider');
    return context;
}
