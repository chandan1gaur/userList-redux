import { useEffect, useState } from "react";
import Modal from "./Modal";
import { Input, Select, Button } from "./UI";


function yearOptions(from=1980, to = new Date().getFullYear()) {

    const arr = [];
   for(let y = to; y >= from; y--) {
       arr.push(y);
   }
    return arr;
}

const Educationmodal = ({open, onClose, onSave, initial}) => {

    const [degree, setDegree] = useState("")
    const [college, setCollege] = useState("")
    const [startYear, setStartYear] = useState("")
    const [endYear, setEndYear] = useState("")

    useEffect(()=>{
        if(open && initial){
            setDegree(initial.degree || "")
            setCollege(initial.college || "")
            setStartYear(initial.startYear || "")
            setEndYear(initial.endYear || "")
        }
    },[open,initial])

    const canSave = degree && college && startYear && endYear && (Number(startYear) <= Number(endYear));

  return <Modal
    open={open}
    onClose={onClose}
    title="Add Education"
    footer={
        <>
            <button onClick={onClose} >Cancel</button>
            <button onClick={()=>{onSave({ degree, college, startYear, endYear });
            setDegree("");
            setCollege("");
            setStartYear("");
            setEndYear("");
        }}  disabled={!canSave}>Save</button>
        </>
    }
    >
        <div className="grid gap-4>">
           <Select label="Degree" value={degree} onChange={(e)=>setDegree(e.target.value)}>
               <option value="">Select Degree</option>
               {["B.Tech", "M.Tech", "B.Sc", "M.Sc", "PhD"].map(deg => (
                   <option key={deg} value={deg}>{deg}</option>
               ))}
           </Select>
           <Input label="College" value={college} onChange={(e)=>setCollege(e.target.value)} />
           <Select label="Start Year" value={startYear} onChange={(e)=>setStartYear(e.target.value)}>
               <option value="">Select Start Year</option>
               {yearOptions().map(year => (
                   <option key={year} value={year}>{year}</option>
               ))}
           </Select>
           <Select label="End Year" value={endYear} onChange={(e)=>setEndYear(e.target.value)}>
               <option value="">Select End Year</option>
               {yearOptions().map(year => (
                   <option key={year} value={year}>{year}</option>
               ))}
           </Select>
        </div>
  </Modal>
}

export default Educationmodal;
