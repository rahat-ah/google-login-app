import {useState,useEffect} from "react";
import { useFormik } from "formik";
import { useNavigate } from "react-router";
import { loginValidationSchema } from "../../config/schemas";
import { apiUrl } from "../../config/config";
import axios from "axios";

const initialLoginValues = {
  email: "",
  password: "",
};
function Login() {
  const navigate = useNavigate();
  const { values, handleChange, handleBlur, handleSubmit, errors } = useFormik({
    initialValues: initialLoginValues,
    validationSchema: loginValidationSchema,
    onSubmit: (value) => {
      axios
        .post(`${apiUrl}/user/login`, {
          email: value.email,
          password: value.password,
        },{
          withCredentials:true
        })
        .then((res) => {
          navigate("/")
        })
        .catch((err) => console.log(err));
    },
  });
  const handleRegisterBtn = () => {
    navigate("/user/register");
  };
  return (
    <div className="flex justify-center items-center h-screen w-full">
      <form
        className="max-w-sm mx-auto bg-gray-500 p-10 rounded"
        onSubmit={handleSubmit}
      >
        <h1 className="text-3xl uppercase text-white text-center mb-6">
          Login
        </h1>
        <div className="mb-5">
          <label
            htmlFor="email"
            className="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
          >
            Your email
          </label>
          <input
            type="email"
            id="email"
            name="email"
            className="shadow-xs bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500 dark:shadow-xs-light"
            placeholder="name@flowbite.com"
            value={values.email}
            onChange={handleChange}
            onBlur={handleBlur}
          />
          {errors.email && (
            <p className="text-red-400 capitalize">{errors.email}</p>
          )}
        </div>
        <div className="mb-5">
          <label
            htmlFor="password"
            className="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
          >
            Your password
          </label>
          <input
            type="password"
            id="password"
            name="password"
            className="shadow-xs bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500 dark:shadow-xs-light"
            value={values.password}
            onChange={handleChange}
            onBlur={handleBlur}
          />
          {errors.password && (
            <p className="text-red-400 capitalize">{errors.password}</p>
          )}
        </div>

        <button
          type="submit"
          className="text-white bg-green-700 hover:bg-green-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center dark:bg-green-600 dark:hover:bg-green-700 dark:focus:ring-blue-800"
        >
          Login
        </button>
        <button
          type="button"
          onClick={handleRegisterBtn}
          className="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800 ml-4"
        >
          register new account
        </button>
      </form>
    </div>
  );
}

export default Login;
