import { createContext, useState, type ReactNode } from "react";


type ThemesContextType = {
    themes : "ligth" | "dark";
    toggleThemes : () => void;
};


export const ThemesContext = createContext<ThemesContextType>({
    themes : "ligth",
    toggleThemes : ()=>{},
});


export function ThemesProvider({ children} : { children : ReactNode}){

    const[themes, setThems] = useState<"ligth" | "dark">("ligth");


        const toggleThemes = () =>{
           setThems(prev => (prev === "ligth" ? "dark" : "ligth"));

        };

        return (

             <ThemesContext.Provider value={{themes, toggleThemes}}> {children}</ThemesContext.Provider>
        )
       
    }

