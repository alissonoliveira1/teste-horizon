import { useState } from "react";
import { InputsUi } from "../components/inputs";
import "../output.css";
import ButtonUi from "../components/button";
import { Toast } from "../components/toast";
export default function PageCep() {
  const [input, setInput] = useState();
  const [data, setData] = useState([]);
  const [titulo, setTitulo] = useState();
  const [assunto, setAssunto] = useState();
  const [showToast, setShowToast] = useState(false);
  const [loading, setloading] = useState(true);
const [showWelcome, setWelcome] = useState(true);

  const Bemvindo = () => {
    return (
      <div className=" flex flex-col justify-center items-center gap-3  text-center  p-6  w-full h-60  font-semibold">
        <span className="font-bold text-2xl text-gray-600">
          Bem vindo ao Busca CEP
        </span>
        <span className="text-gray-500">
          Utilize o campo acima para buscar endereços por CEP
        </span>
        <span className="text-gray-500">
          aqui voce também pode encontrar informações como DDD, IBGE, SIAFI e muito mais
        </span>
      </div>
    );
  };

  const handleBuscar = () => {
     setWelcome(false);
    setloading(false);
    const fetchData = async () => {
      const res = await fetch(`https://viacep.com.br/ws/${input}/json/`)
        .then((res) => res.json())
        .then((data) => {
          setData(data);
          setloading(true);
        })
        .catch((res) => {
          setTitulo("Erro ao buscar Cep");
          setAssunto("revise o cep ou tente novamente mais tarde");
          setShowToast(true);
        });
    };
    fetchData();
  };
  if (!data) {
    return;
  }
  return (
    <div>
      <div className="flex p-5 justify-center gap-3 items-center flex-row w-full">
        <div>
          <InputsUi
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Digite seu cep"
            label="Buscar cep"
          />
        </div>
        <div className="pt-6">
          <ButtonUi onClick={handleBuscar} titulo="Buscar" />
        </div>
      </div>
      {!showWelcome ? (!loading ? (
        <div className="w-full flex justify-center items-center">
          <div className="mr-3 size-5 animate-spin  rounded-full w-14 h-14 border-2 border-l-indigo-700"></div>
        </div>
      ) : (
      !data || data.length === 0 ? (
        <div className=" flex justify-center items-center h-40">
          <span className=" text-gray-900 text-base  font-semibold">
            Nenhum endereço encontrado
            </span>
        </div>
      ):(
          <div className="justify-center flex items-center  w-full">
          <div className=" w-4/5 border border-gray-200 p-2 rounded-2xl gap-1  grid grid-cols-3">
            <div>
              <div>
                <span className="font-semibold text-gray-400">Cep</span>
              </div>
              <div className="border border-gray-200 pt-1.5 pb-1.5 pl-1 pr-2.5">
                <span className="font-semibold text-gray-500">
                  {data.cep === "" ? "informação não localizada" : data.cep}
                </span>
              </div>
            </div>
            <div>
              <div>
                <span className="font-semibold text-gray-400">Logradouro</span>
              </div>
              <div className="border border-gray-200 pt-1.5 pb-1.5 pl-1 pr-2.5">
                <span className="font-semibold text-gray-500">
                  {data.logradouro === ""
                    ? "informação não localizada"
                    : data.logradouro}
                </span>
              </div>
            </div>
            <div>
              <div>
                <span className="font-semibold text-gray-400">Complemento</span>
              </div>
              <div className="border border-gray-200 pt-1.5 pb-1.5 pl-1 pr-2.5">
                <span className="font-semibold text-gray-500">
                  {data.complemento === ""
                    ? "informação não localizada"
                    : data.complemento}
                </span>
              </div>
            </div>
            <div>
              <div>
                <span className="font-semibold text-gray-400">Unidade</span>
              </div>
              <div className="border border-gray-200 pt-1.5 pb-1.5 pl-1 pr-2.5">
                <span className="font-semibold text-gray-500">
                  {data.unidade === "" && "informação não localizada"}
                </span>
              </div>
            </div>
            <div>
              <div>
                <span className="font-semibold text-gray-400">Bairro</span>
              </div>
              <div className="border border-gray-200 pt-1.5 pb-1.5 pl-1 pr-2.5">
                <span className="font-semibold text-gray-500">
                  {data.bairro === ""
                    ? "informação não localizada"
                    : data.bairro}
                </span>
              </div>
            </div>
            <div>
              <div>
                <span className="font-semibold text-gray-400">Localidade</span>
              </div>
              <div className="border border-gray-200 pt-1.5 pb-1.5 pl-1 pr-2.5">
                <span className="font-semibold text-gray-500">
                  {data.localidade === ""
                    ? "informação não localizada"
                    : data.localidade}
                </span>
              </div>
            </div>
            <div>
              <div>
                <span className="font-semibold text-gray-400">UF</span>
              </div>
              <div className="border border-gray-200 pt-1.5 pb-1.5 pl-1 pr-2.5">
                <span className="font-semibold text-gray-500">
                  {data.uf === "" ? "informação não localizada" : data.uf}
                </span>
              </div>
            </div>
            <div>
              <div>
                <span className="font-semibold text-gray-400">Estado</span>
              </div>
              <div className="border border-gray-200 pt-1.5 pb-1.5 pl-1 pr-2.5">
                <span className="font-semibold text-gray-500">
                  {data.estado === ""
                    ? "informação não localizada"
                    : data.estado}
                </span>
              </div>
            </div>
            <div>
              <div>
                <span className="font-semibold text-gray-400">Região</span>
              </div>
              <div className="border border-gray-200 pt-1.5 pb-1.5 pl-1 pr-2.5">
                <span className="font-semibold text-gray-500">
                  {data.regiao === ""
                    ? "informação não localizada"
                    : data.regiao}
                </span>
              </div>
            </div>
            <div>
              <div>
                <span className="font-semibold text-gray-400">Ibge</span>
              </div>
              <div className="border border-gray-200 pt-1.5 pb-1.5 pl-1 pr-2.5">
                <span className="font-semibold text-gray-500">
                  {data.ibge === "" ? "informação não localizada" : data.ibge}
                </span>
              </div>
            </div>
            <div>
              <div>
                <span className="font-semibold text-gray-400">Gia</span>
              </div>
              <div className="border border-gray-200 pt-1.5 pb-1.5 pl-1 pr-2.5">
                <span className="font-semibold text-gray-500">
                  {data.gia === "" ? "informação não localizada" : data.gia}
                </span>
              </div>
            </div>
            <div>
              <div>
                <span className="font-semibold text-gray-400">DDD</span>
              </div>
              <div className="border border-gray-200 pt-1.5 pb-1.5 pl-1 pr-2.5">
                <span className="font-semibold text-gray-500">
                  {data.ddd === "" ? "informação não localizada" : data.ddd}
                </span>
              </div>
            </div>
            <div>
              <div>
                <span className="font-semibold text-gray-400">Siafi</span>
              </div>
              <div className="border border-gray-200 pt-1.5 pb-1.5 pl-1 pr-2.5">
                <span className="font-semibold text-gray-500">
                  {data.siafi === "" ? "informação não localizada" : data.siafi}
                </span>
              </div>
            </div>
          </div>
        </div>
      ))) : Bemvindo()}
      
      <Toast
        mostrar={showToast}
        fechar={() => setShowToast(false)}
        assunto={assunto}
        titulo={titulo}
      />
    </div>
  );
}
