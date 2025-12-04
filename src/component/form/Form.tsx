import { useState } from "react"
import Button from "../button/Button"
import Field from "../field/Field"
import './Form.css'

export default function Form() {
    const [firstName, setFirstname] = useState('');
    const [lastName, setLastname] = useState('');
    const [email, setEmail] = useState('');
    
    function handleSubmit() {
        console.log('Firstname: ' + firstName);
        console.log('Lastname: ' + lastName);
        console.log('Email: ' + email);
        setFirstname('');
        setLastname('');
        setEmail('');
    }


    return (
        <div className="submission-form">
            <Field type={"text"} id={"firstname"} name={"Firstname"} minlength={4} maxlength={40} onChangeValue={setFirstname} value={firstName}/>
            <Field type={"text"} id={"lastname"} name={"Lastname"} minlength={5} maxlength={40}  onChangeValue={setLastname} value={lastName}/>
            <Field type={"email"} id={"email"} name={"Email"} onChangeValue={setEmail} value={email}/>
            <Button id={"submit"} name={"Submit"} onClick={handleSubmit}/>
        </div>
    )
}
