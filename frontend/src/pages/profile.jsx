import axios from "axios";
import { useContext, useEffect, useState } from "react";
import { ShopContext } from "../context/ShopContext";

const Profile = () => {
  const { backendUrl, token } = useContext(ShopContext);
  const [user, setUser] = useState(null);

  const loadProfile = async () => {
    try {
      const res = await axios.get(backendUrl + "/api/user/profile", {
        headers: { token },
      });

      if (res.data.success) {
        setUser(res.data.user);
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    if (token) loadProfile();
  }, [token]);

  return (
    <div>
      {user && (
        <>
          <h2>Name: {user.name}</h2>
          <h3>Email: {user.email}</h3>
        </>
      )}
    </div>
  );
};

export default Profile;
