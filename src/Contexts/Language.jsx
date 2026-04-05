import { createContext, useState } from "react";

export const LanguageContext = createContext()

export function LanguageProvider({children}) {
    const [language, setLanguage] = useState("English")

    const toggleLanguage = () => {
        // if (language === "English") {
        //     setLanguage("Ukrainian")
        // } else {
        //     setLanguage("English")
        // }
        setLanguage((prev) => prev === "English" ? "Ukrainian" : "English")
    }
    return <LanguageContext.Provider value={{language, toggleLanguage}}>{children}</LanguageContext.Provider>
}