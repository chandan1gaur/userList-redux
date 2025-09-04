
import { Provider, useDispatch, useSelector } from 'react-redux'
//import './App.css'
import { useState } from 'react';
import UserList from './components/UserList';
import UserForm from './components/UserForm';
import { addUser, updateUser } from './reducers/UserSlice';
import store from './store/store';

function Shell() {

  const users = useSelector((state) => state.users.list);
  const dispatch = useDispatch();
  const [view, setView] = useState({mode:"list"}); 

  const currentUser = view.mode === "edit" ? users.find(u => u.id === view.id) : null;



  return (
    <div className='p-6 max-w-4xl mx-auto '>
      {view.mode === "list" && (
        <UserList onAdd={() => setView({mode:"create"})} onEdit={(id) => setView({mode:"edit", id})} />
      )}
      {(view.mode === "create" && (
        <UserForm onCancel={() => setView({mode:"list"})} onSubmit={(user)=>dispatch(addUser(user))} />
      ))}
      {(view.mode === "edit" && currentUser && (
        <UserForm initialUser={currentUser} onCancel={() => setView({mode:"list"})} onSubmit={(changes)=>dispatch(updateUser({id:view.id, changes}))} />
      ))}
    </div>
  )
}

export default function App() {
  return (
    <Provider store={store}>
      <Shell />
    </Provider>
  )
}