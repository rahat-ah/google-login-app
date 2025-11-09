import {useState,useEffect} from "react";
import { useFormik } from "formik";
import axios from "axios";
import { apiUrl } from "../../config/config";
import { registerValidationSchema } from "../../config/schemas";
import { useNavigate } from "react-router";

const initialValues = {
  name: "",
  email: "",
  password: "",
  repeat_password: "",
};

function Register() {
  const [authUrl, setAurhUrl] = useState("");
  const navigate = useNavigate();
  const { handleBlur, handleChange, handleSubmit, values, errors } = useFormik({
    initialValues,
    validationSchema: registerValidationSchema,
    onSubmit: (value) => {
      axios
        .post(`${apiUrl}/user/register`, {
          name: value.name,
          email: value.email,
          password: value.password,
        })
        .then((res) => console.log(res))
        .catch((err) => console.log(err));

      navigate("/user/login")
    }
  });
  useEffect(() => {
      axios
        .get(`${apiUrl}/user/login-with-google`)
        .then((res) => {
          setAurhUrl(res.data);
        })
        .catch((err) => console.log(err));
    }, []);
  const handleLoginBtn = () => {
    navigate("/user/login");
  };
  const handleGoogleLoginBtn = ()=>{
    window.location.href = authUrl
  }
  return (
    <div className="flex justify-center items-center h-screen w-full">
      <form
        className="max-w-sm mx-auto bg-gray-500 p-10 rounded"
        onSubmit={handleSubmit}
      >
        <h1 className="text-3xl uppercase text-white text-center mb-6">
          register
        </h1>
        <div className="mb-5">
          <label
            htmlFor="name"
            className="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
          >
            Your name
          </label>
          <input
            type="text"
            id="name"
            name="name"
            className="shadow-xs bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500 dark:shadow-xs-light"
            placeholder="username"
            value={values.name}
            onChange={handleChange}
            onBlur={handleBlur}
          />
          {errors.name && (
            <p className="text-red-400 capitalize">{errors.name}</p>
          )}
        </div>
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
        <div className="mb-5">
          <label
            htmlFor="repeat-password"
            className="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
          >
            Repeat password
          </label>
          <input
            type="password"
            id="repeat-password"
            name="repeat_password"
            className="shadow-xs bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500 dark:shadow-xs-light"
            value={values.repeat_password}
            onChange={handleChange}
            onBlur={handleBlur}
          />
          {errors.repeat_password && (
            <p className="text-red-400 capitalize">{errors.repeat_password}</p>
          )}
        </div>
        <div className="flex items-start mb-5">
          <div className="flex items-center h-5">
            <input
              id="terms"
              type="checkbox"
              name="checkbox"
              value=""
              className="w-4 h-4 border border-gray-300 rounded-sm bg-gray-50 focus:ring-3 focus:ring-blue-300 dark:bg-gray-700 dark:border-gray-600 dark:focus:ring-blue-600 dark:ring-offset-gray-800 dark:focus:ring-offset-gray-800"
              required
            />
          </div>
          <label
            htmlFor="terms"
            className="ms-2 text-sm font-medium text-gray-900 dark:text-gray-300"
          >
            I agree with the{" "}
            <a
              href="#"
              className="text-blue-600 hover:underline dark:text-blue-500"
            >
              terms and conditions
            </a>
          </label>
        </div>
        <button
          type="submit"
          className="text-white bg-green-700 hover:bg-green-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center dark:bg-green-600 dark:hover:bg-green-700 dark:focus:ring-blue-800"
        >
          Register new account
        </button>
        <button
          onClick={handleLoginBtn}
          className="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800 ml-4"
        >
          login
        </button>
        <button
          type="button"
          onClick={handleGoogleLoginBtn}
          
          className="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800 ml-4"
        >
          Login with google
        </button>
      </form>
    </div>
  );
}

export default Register;
