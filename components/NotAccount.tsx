'use client'
import { useState } from "react";
import Register from "./Register";
import Login from "./Login";
import { NotAccountType } from "@/types/global";


export default function NotAccount() {
    const [notAccountType, setNotAccountType] = useState<NotAccountType>('login')
    return <>
        {notAccountType === 'login' ? <Login setNotAccountType={setNotAccountType}/> : <Register setNotAccountType={setNotAccountType}/>}
    </>;
}
