import * as Yup from "yup"

export const registerValidationSchema = Yup.object({
    name:Yup.string().min(2).max(20).required("name is required"),
    email:Yup.string().email("invalid email").required("email required"),
    password:Yup.string().min(4).required("password is required"),
    repeat_password:Yup.string().oneOf([Yup.ref("password")],"password must match")
})

export const loginValidationSchema = Yup.object({
    email:Yup.string().email("invalid email").required("email required"),
    password:Yup.string().min(4).required("password is required")
})