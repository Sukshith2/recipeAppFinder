import { useState, type FormEvent } from "react";

type  Props = {
    onsearch : ()=>void;
}

export default function SearchBar({ onsearch }: Props) {
  const [term, setTerm] = useState("");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!term.trim()) return;
    onsearch(term.trim());
  };

    return (
       <form onSubmit={handleSubmit}>
        <input value={term} onChange={(e)=> setTerm(e.target.value)}  placeholder="Search recipes... eg: chicken, pasta, biryani" style={{ flex: 1, padding: "8px", borderRadius: "8px", border: "1px solid #ccc" }}
       />
        <button type="submit"  style={{ padding: "8px 12px", borderRadius: "8px", cursor: "pointer" }}> search</button>
       </form>
    )

}