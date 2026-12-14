import React from "react";
import logo_with_title from "../assets/logo-with-title.png";
import logoutIcon from "../assets/logout.png";
import closeIcon from "../assets/white-close-icon.png";
import dashboardIcon from "../assets/element.png";
import bookIcon from "../assets/book.png";
import catalogIcon from "../assets/catalog.png";
import settingIcon from "../assets/setting-white.png";
import usersIcon from "../assets/people.png";
import { RiAdminFill } from "react-icons/ri";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../store/slices/authSlice.js"

const SideBar = ({ isSideBarOpen, setIsSideBarOpen, setSelectedComponent }) => {

  const dispatch = useDispatch();
  // const {} = useSelector(state => state.popup);

const { loading, error, message, user, isAuthenticated} = useSelector(state=> state.auth);

const handleLogout = () =>{
  // dispatch(logout());
  logout ();
}



  return (
    <>
      
    </>
  );
};

export default SideBar;
