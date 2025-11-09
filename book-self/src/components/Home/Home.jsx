import React from "react";
import axios from "axios";
import { useEffect } from "react";
import { apiUrl } from "../../config/config";
import { useState } from "react";
import { Link } from "react-router";

function Home() {
  const [authenticated, setAuthenticated] = useState(true);
  const [userInfo, setUserInfo] = useState({
    name: "",
    email: "",
    profilePicture: "",
    driveData:[]
  });

  useEffect(() => {
    axios
      .get(`${apiUrl}/`, { withCredentials: true })
      .then((res) => {
        const userdata = res.data.userInfo;
        const driveData = res.data.userInfo.driveData.data.files
        if (userdata && driveData) {
          setAuthenticated(true);
          setUserInfo((prev) => {
            return {
              ...prev,
              name: userdata.name,
              email: userdata.email,
              profilePicture: userdata.profilePictureUrl,
              driveData
            };
          });
        } else {
          setAuthenticated(false);
          setUserInfo({ name: "", email: "", profilePicture: "" });
        }
      })
      .catch((err) => console.log(err));
  }, [authenticated]);

  console.log(userInfo.driveData)
  return (
    <div>
      <div className="flex justify-center gap-3">
        <Link
          to="/user/register"
          className="bg-green-500 p-3 text-white text-lg capitalize hover:bg-green-700 mt-2"
        >
          sign up
        </Link>
        <Link
          to="/user/login"
          className="bg-blue-500 p-3 text-white text-lg capitalize hover:bg-blue-700 mt-2"
        >
          sign in
        </Link>
      </div>
      {authenticated && (
        <div className="flex flex-col items-center justify-center mt-10 gap-4">
          <h1 className="text-4xl text-center">
            hi {userInfo.name ? userInfo.name : "developer"}
          </h1>
          {userInfo.email && <p>email:{userInfo.email}</p>}
          {userInfo.profilePicture && (
            <img src={userInfo.profilePicture} className="rounded-full" />
          )}

          {
            userInfo.driveData && userInfo.driveData.map(data=>{
              return(
                <li key={data.id}>
                    <img src={data.iconLink}/>
                    <h2>Name:{data.name}</h2>
                    <a href={data.webViewLink} target="_blank">view</a>
                </li>
              )
            })
          }
        </div>
      )}
    </div>
  );
}

export default Home;
