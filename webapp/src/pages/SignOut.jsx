import React, { useEffect } from 'react'
import auth from '../client/auth'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import Toast from '../components/Toast'

function SignOut() {
    let navigateTo = useNavigate()
    let authDispatch = useDispatch()
    const { user, isLoading, error } = useSelector(state => state.auth); // Access state

    const signOut = async () => {
        authDispatch(auth.signOut())
    }


    useEffect(() => {
        signOut();

    }, []);


    useEffect(() => {
        if (!error)
            navigateTo("/")

    }, [user]);
    return (<>
    {isLoading&&<span>Signing out...</span>}
    {error&&<Toast title="Error" desc={error}/>}
    </>)

}

export default SignOut