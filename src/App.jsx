import React, { useState } from "react";
import Login from "./component/Login";
import Register from "./component/Register";
import Home from "./component/Home";
import AdminLogin from "./component/AdminLogin";
import AdminRegister from "./component/AdminRegister";
import AdminHome from "./component/AdminHome";

export default function App() {
  const [page, setPage] = useState("login");

  return (
    <>
      {page === "login" && <Login setPage={setPage} />}
      {page === "register" && <Register setPage={setPage} />}
      {page === "home" && <Home setPage={setPage} />}

      {page === "adminLogin" && <AdminLogin setPage={setPage} />}
      {page === "adminRegister" && <AdminRegister setPage={setPage} />}
      {page === "adminHome" && <AdminHome setPage={setPage} />}
    </>
  );
}

