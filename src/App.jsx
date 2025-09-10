import { use, useEffect, useState } from "react";
import "./output.css";
import { MapPinIcon } from "@heroicons/react/20/solid";
import PageLocal from "./page/PageLocal";
import PageCep from "./page/PageCep";

function App() {
 const [opcao, setOpcao] = useState(false);
  return (
    <div style={{ backgroundColor: "#ffff" }}>
       <div className="flex items-center gap-3 justify-between p-3  shadow-sm shadow-gray-300 ">
              <div className="flex justify-center items-center gap-2">
                <div>
                  <MapPinIcon fontSize={30} className="h-9 w-9 text-cyan-900" />
                </div>
                <div>
                  <span className="text-3xl font-extrabold text-cyan-900">
                    Busca de Endereços
                  </span>
                </div>
              </div>
              <div className={"flex justify-center items-center  gap-6 flex-row text-gray-400"}>
                <div onClick={() => setOpcao(true)} className="cursor-pointer">
                  <span className={`${opcao ? "text-cyan-900" : "text-gray-500"}`}>Buscar pelo CEP</span>
                 { opcao && <div className="w-full  border-cyan-900 border animate-pulse  "></div>}
                </div>
                <div onClick={() => setOpcao(false)} className="cursor-pointer"> 
                  <span className={`${!opcao ? "text-cyan-900" : "text-gray-500"}`}>Buscar pela localidade</span>
                   {!opcao && <div className="w-full  border-cyan-900 border animate-pulse "></div>}
                </div>
              </div>
            </div>
     {!opcao ?  <PageLocal/> : <PageCep/>}
    </div>
  );
}

export default App;
