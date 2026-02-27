import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup"
import { useState } from "react";
import "../styles/register.css"

const schema = yup.object().shape(
    { fullName: yup.string.required("Full name is required")
        .min(3,"Minimum 3 charechter"),

        email: yup 
        .string()
        .required("email is required ")
        .email("Invalid email format"),

        password: yup
        .string()
        .required("password is required")
        .min(8,"Minimum 8 charecter")
        .matches ("Must include at least 1 number"),

        confirmPassword: yup
        .string()
        .required("Confirm password is requires")
        .oneOf([yup.ref("password")],"  password must match"),

        terms: yup
        .boolean()
        .oneOf([true],"You must accept the terms")
    })

    function RegisterForm (){
        const [ success, setSuccess]=useState(false)
      
        const{
            register,
            handleSubmit,
            formState:{errors}
        } =useForm({
            resolver:yupResolver(schema)
        })
        const onSubmit = (data)=>{
            console.log(data)
            setSuccess(true)
        }
        return (
            <div className="form-container">
                <form onSubmit={handleSubmit(onsubmit)} 
                className="form-card">
                    <h2>Create Account</h2>
                    <div className="form-group">
                        <input type="text"
                        placeholder="Full Name"
                        {...register("fullname")}
                        />
                        <p className="error">
                            {errors.fullName?.message}
                        </p>
                    </div>

                    <div></div>
                </form>
            </div>
        )
    }