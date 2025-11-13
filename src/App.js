import React from "react";
import getData from "./lib/service";

getData(1)
  .then((res) => console.log("Kullanıcı verisi : ",res))
  .catch((err) => console.log("Hata Mesajı",err.message));


const App = () => {
  return (
    <div>
      <h1></h1>
    </div>
  );
};

export default App;