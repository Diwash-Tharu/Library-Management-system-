import React from "react";
import settingIcon from "../assets/setting.png";
import userIcon from "../assets/user.png";
import { useDispatch, useSelector } from "react-redux";

const Header = () => {

  const dispatch = useDispatch();
  const {user} = useSelector((state)=>state.auth);
  //  now we need two use state one for time and one for date
  const [currentTime, setCurrentTime] = useState("");
  const [currentDate, setCurrentDate] =useState("");
  useEffect(()=>{
    const updateDateTime =()=>{
      const now = new Date();

      const hours = now.getHours() % 12 || 12;
      const minutes = now.getMinutes().toString().padStart(2, "0");
      const ampm = now.getHours() >=12 ? "PM":"AM";
      setCurrentTime(`${hours}:${minutes}:${ampm}`);

      const options = {month:"short", dat:"numeric", year:"numeric"};
      setCurrentDate(now.toLocaleDateString("en-US", options))
    };

    updateDateTime();

    const intervalid = setInterval(updateDateTime, 1000);

    return ()=> clearInterval(intervalid)
  },[]);
  return <></>;
};

export default Header;
