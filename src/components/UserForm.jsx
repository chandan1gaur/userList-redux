import { useEffect, useState } from "react";
import { Button, Card, CardBody, CardHeader, Input } from "./UI";
import Educationmodal from "./Educationmodal";
import ExperienceModal from "./ExperienceModal";

const emptyUser = {firstName:"", lastName:"", email:"", phone:"", address:"", dob:"", education:[], experience:[]}
const UserForm = ({initialUser,onCancel,onSubmit}) => {

    const [user,setUser] = useState(initialUser || emptyUser);
    const [eduModal,setEduModal] = useState(false);
    const [expModal,setExpModal] = useState(false);

    useEffect(()=>{
        setUser(initialUser || emptyUser)
    },[initialUser])


  return (
    <Card>
        <CardHeader title={initialUser ? "Edit User" : "Add User"} action={
            <button onClick={onCancel}>Back</button>
        } />
        <CardBody>
            <form onSubmit={(e)=>{
                e.preventDefault();
                onSubmit(user);
                setUser(emptyUser);
            }} className="grid gap-4">
                <Input label="First Name" value={user.firstName} onChange={(e)=>setUser({...user, firstName: e.target.value})} />
                <Input label="Last Name" value={user.lastName} onChange={(e)=>setUser({...user, lastName: e.target.value})} />
                <Input label="Email" type="email" value={user.email} onChange={(e)=>setUser({...user, email: e.target.value})} />
                <Input label="Phone" type="tel" value={user.phone} onChange={(e)=>setUser({...user, phone: e.target.value})} />
                <Input label="Address" value={user.address} onChange={(e)=>setUser({...user, address: e.target.value})} />

                <Button onClick={()=>setEduModal(true)} type="button" variant="outline">Add Education</Button>
                <Button onClick={()=>setExpModal(true)} type="button" variant="outline">Add Experience</Button>

               <Button type="submit" >Save User</Button>
            </form>
            <Educationmodal open={eduModal} onClose={()=>setEduModal(false)} onSave={(edu)=>setUser({...user, education: [...user.education, edu]})} />
            <ExperienceModal open={expModal} onClose={()=>setExpModal(false)} onSave={(exp)=>setUser({...user, experience: [...user.experience, exp]})} />

        </CardBody>
    </Card>
  )
}

export default UserForm;