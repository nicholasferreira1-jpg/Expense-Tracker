import React from 'react'
import {FaRegEye, FaRegEyeSlash } from "react-icons/fa6";

const Input = ({value, onChange, placeholder, label, type}) => {
        const[showPassword, setShowPassord] = useState(false);

      const toggleShowPassowrd = () =>  {
        setShowPassord(!showPassord);
      };

    return (
        <div>
            <label className="text-[13px} text-slate-800">{label}</label>

        <div className="input-box">
            <input
                type={type == 'password' ? showPassword ? 'text' : 'password' : type}
                placeholder={placeholder}
                className="w=full bg-transparent outline-none"
                value={value}
                onChange={(e) => onChange(e)}
        />     

        {type === "password"&& (
            <>
            {showPassord ? (
                <FaRegEye
                size={22}
                className="text-primarey cursor-pointer"
                onClick={() => toggleShowPassword()}
                />
            ) : (
                <FaRegEyeSlash
                size={22}
                className="tet-slate-400 cursor-pointer"
                onClick={() => toggleShowPassowrd()}
                />
            )}
            </>
        )}         
  </div>
</div>
    )
}

export default Input