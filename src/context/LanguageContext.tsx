// LanguageContext.tsx
import React, { createContext, useState, ReactNode, Context } from 'react';

// Define the shape of the context value
interface LanguageContextType {
    language: string;
    changeLanguage: (lang: string) => void;
}

// Create the context with an initial value of undefined
const LanguageContext: Context<LanguageContextType | undefined> = createContext<LanguageContextType | undefined>(undefined);

interface LanguageProviderProps {
    children: ReactNode; // Type for children prop
}

const LanguageProvider: React.FC<LanguageProviderProps> = ({ children }) => {
    const [language, setLanguage] = useState<string>('en'); // Specify language type

    const changeLanguage = (lang: string) => setLanguage(lang);

    return (
        <LanguageContext.Provider value={{ language, changeLanguage }}>
            {children}
        </LanguageContext.Provider>
    );
};

export { LanguageProvider, LanguageContext };
