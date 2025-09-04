import { useDispatch, useSelector } from "react-redux";
import { Button, Card, CardBody, CardHeader } from "./UI";
import { deleteUser } from "../reducers/UserSlice";

const UserList = ({onAdd, onEdit}) => {
    const users = useSelector((state) => state.users.list);
    const dispatch = useDispatch();
    console.log("userList", users);
  return <Card>
    <CardHeader title="User List" action={
        <button onClick={onAdd}>Add User</button>
    } />
    <CardBody>
        {users.length===0?<p>No User Found</p>:(
            <ul className="space-y-2">
              {users.map((u)=>{
                   return <li key={u.id} className="p-2 border rounded flex justify-between ">
                    <ul>
<>                        <li><strong>Name:</strong> {u.firstName} {u.lastName}</li>
                        <li><strong>Email:</strong> {u.email}</li>
                        <li><strong>Phone:</strong> {u.phone}</li>
                        <li><strong>DOB:</strong> {u.dob}</li>
                        <li><strong>Address:</strong> {u.address}</li>
                        <li><strong>Education:</strong> {u.education.map((edu, idx)=><span key={idx}>{edu.degree} at {edu.institution} ({edu.year}){idx< u.education.length-1?", ":""}</span>)}</li>
                        <li><strong>Experience:</strong> {u.experience.map((exp, idx)=><span key={idx}>{exp.company} ({exp.startMY} - {exp.endMY}){idx< u.experience.length-1?", ":""}</span>)}</li>
</>
                    </ul>
                        
                        <div className="space-x-2">
                            <Button variant="outline" onClick={()=>onEdit(u.id)}>Edit</Button>
                            <Button variant="danger" onClick={()=>dispatch(deleteUser(u.id))}>Delete</Button>
                        </div>
                    </li>
              })}
            </ul>
        )}
    </CardBody>
  </Card>;
}


export default UserList;
