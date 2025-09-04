import { useEffect,useState } from "react"
import Modal from "./Modal"
import { Input, Select } from "./UI"

const ExperienceModal = ({open, onClose, onSave, initial}) => {

    const [company, setCompany] = useState("")
    const [startMY, setStartMY] = useState("")
    const [endMY, setEndMY] = useState("")

    useEffect(()=>{
        if(open && initial){
            setCompany(initial.company || "")
            setStartMY(initial.startMY || "")
            setEndMY(initial.endMY || "")
        }
    },[open,initial])

    const canSave = company && startMY && (!endMY || endMY >= startMY);
  return <Modal
    open={open}
    onClose={onClose}
    title="Add Experience"
    footer ={
        <>
            <button onClick={onClose} >Cancel</button>
            <button onClick={()=>{onSave({ company, startMY, endMY });
            setCompany("");
            setStartMY("");
            setEndMY("");
        }}  disabled={!canSave}>Save</button>
        </>
    }
  >
    <div className="grid gap-4">
        <Select label="Company" value={company} onChange={(e)=>setCompany(e.target.value)}>
            <option value="">Select Company</option>
            {["Google", "Microsoft", "Apple", "Amazon", "Meta"].map(comp => (
                <option key={comp} value={comp}>{comp}</option>
            ))}
        </Select>
       <Input label="Start Month & Year" type="month" value={startMY} onChange={(e)=>setStartMY(e.target.value)} />
       <Input label="End Month & Year" type="month" value={endMY} onChange={(e)=>setEndMY(e.target.value)} />
    </div>

  </Modal>
}

export default ExperienceModal;
