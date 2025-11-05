// import { createContext, useContext, useState } from "react";
// import { toast } from "react-toastify";
// import { useBase64 } from "./useBase64Utils";
// const stateContext = createContext({
//   user: null,
//   token: null,
//   notification: null,
//   setNotification: () => {},
//   setUser: () => {},
//   setToken: () => {},
// });

// export const ContextProvider = ({ children }) => {
//   const [user, _setUser] = useState(() => {
//     const savedUser = localStorage.getItem("current_User");
//     return savedUser ? JSON.parse(savedUser) : null;
//   });
//   const { encode, decode } = useBase64();
//   const [token, _setToken] = useState(localStorage.getItem("ACCESS_TOKEN"));
//   const [notification, _setNotification] = useState("");

//   const setNotification = (type, message) => {
//     type === "success" ? toast.success(message) : toast.error(message);
//   };

//   const setToken = (token) => {
//     _setToken(token);
//     if (token) {
//       localStorage.setItem("ACCESS_TOKEN", token);
//     } else {
//       localStorage.removeItem("ACCESS_TOKEN");
//     }
//   };

//   const setUser = (user) => {
//     _setUser(user);
//     const log = encode(user);
//     console.log(log);
//     localStorage.setItem("log", log);
//     const decLog = decode(log);
//     console.log(decLog);
//     if (user) {
//       localStorage.setItem("current_User", JSON.stringify(user));
//     } else {
//       localStorage.removeItem("current_User");
//     }
//   };

//   return (
//     <stateContext.Provider
//       value={{
//         user,
//         token,

//         notification,
//         setUser,
//         setToken,
//         setNotification,
//       }}
//     >
//       {children}
//     </stateContext.Provider>
//   );
// };
// export const useStateContext = () => useContext(stateContext);
import { createContext, useContext, useState } from "react";
import { toast } from "react-toastify";
import { useBase64 } from "./useBase64Utils";

const stateContext = createContext({
  user: null,
  token: null,
  notification: null,
  getLocalStorageItem: () => null,
  setNotification: () => {},
  setUser: () => {},
  setToken: () => {},
});

export const ContextProvider = ({ children }) => {
  const { encode, decode } = useBase64();

  const [user, _setUser] = useState(() => {
    const savedUser = localStorage.getItem("entityRef");
    return savedUser ? JSON.parse(decode(savedUser)) : null;
  });

  const [token, _setToken] = useState(() => {
    const stored = localStorage.getItem("accessChunk");
    return stored ? decode(stored) : null;
  });

  const [notification, _setNotification] = useState("");

  const setNotification = (type, message) => {
    type === "success" ? toast.success(message) : toast.error(message);
  };

  const setToken = (token) => {
    _setToken(token);
    if (token) {
      localStorage.setItem("accessChunk", encode(token));
    } else {
      localStorage.removeItem("accessChunk");
    }
  };
  const getLocalStorageItem = (key) => {
    const item = localStorage.getItem(key);
    return item ? decode(item) : null;
  };
  const getAuthdata = (index) => {
    if (index === 0) {
      return decode(localStorage.getItem("entityRef"));
    } else if (index === 1) {
      return decode(localStorage.getItem("traceUnit"));
    }
    return null;
  };
  const setUser = (user) => {
    _setUser(user);

    if (user) {
      const encodedUser = encode(JSON.stringify(user));
      var log = encode(user.id + "," + user.role_id + "," + user.branch_id);
      localStorage.setItem("entityRef", encodedUser);
      localStorage.setItem("traceUnit", log);
    } else {
      localStorage.removeItem("entityRef");
      localStorage.removeItem("traceUnit");
    }
  };

  return (
    <stateContext.Provider
      value={{
        user,
        token,
        notification,
        getLocalStorageItem,
        getAuthdata,
        setUser,
        setToken,
        setNotification,
      }}
    >
      {children}
    </stateContext.Provider>
  );
};

export const useStateContext = () => useContext(stateContext);
