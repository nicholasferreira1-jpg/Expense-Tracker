import React from 'react'
import AuthLayout from '../../components/layouts/AuthLayout';
import {useNavigate} from "react-router-dom";
import Input from "../../components/Input/Input";

const Login = () =>{
  const [email, setEmail] = useSate("");
    const [password, setPassword] = useSate("");
    const [error, setError] = useSate(null);
    
    const navigate = useNavigate();
    
    //Handle Login Form Submit
    const handleLogin = async (e) => {}

  return(
    <AuthLayout>
     <div classsName="lg:w-[70%] h=3/4 md:h-full flex flex-col justify-center">
            <h3 className="text-xl font-semibold text-black">Welcome Back</h3>
            <p className="text-xs text-slate-7-- mt-[5px} mb-6">
                Please enter you detaols to log in
            </p>

            <form onSubmit={handletLogin}>
              <Input
                value={email}
                onChnage={({target}) => setEmail(target.value)}
                label="Email Address"
                placeholder="john@example.com"
                type="text"
                />
            </form>
        </div>
    </AuthLayout>
  )
}

export default Login