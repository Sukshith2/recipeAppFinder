import { useEffect, useState } from "react";

export function UseFetch<T>(url : string){
    const [data, setData] = useState<T | null>(null);
    const [load, setLoad] = useState(false);
    const [error, setError] = useState<string | null>(null);
    
    useEffect(()=>{
      async function FetchData(){
         setLoad(true);
      setError(null);
            try{
                const response = await fetch(url);
                if(!response.ok) throw new Error("network error");
                const data = await response.json();
                setData(data);
            }catch(error:any){
                setError(error);
            }finally{
                setLoad(false)
            }
        }FetchData();
    },[url]);
    return {data, error, load}

}