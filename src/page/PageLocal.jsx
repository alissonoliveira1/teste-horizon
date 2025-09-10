import { useEffect, useState } from "react";
import { ComboboxUi } from "../components/combobox";
import "../output.css";
import { InputsUi } from "../components/inputs";
import ButtonUi from "../components/button";
import MyModal from "../components/dialogUi";
import { Toast } from "../components/toast";

const estadosBrasil = [{ sigla: "none", nome: "selecione um estado" }];

function PageLocal() {
  const [data, setData] = useState(null);
  const [tituloToast, setTituloToast] = useState(null);
  const [selectedItem, setSelectedItem] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [cidade, setcidade] = useState(null);
  const [logradouro, setLogradouro] = useState(null);
  const [estado, setEstado] = useState(estadosBrasil[0]);
  const [error, setError] = useState(null);
  const [showToast, setShowToast] = useState(false);
  const [showWelcome, setWelcome] = useState(true);
  const [loading, setLoading] = useState(true);
  const [pesquisa, setpesquisa] = useState();
  const bemvindo = () => {
    return (
      <div className=" flex flex-col justify-center items-center gap-3  text-center  p-6  w-full h-60  font-semibold">
        <span className="font-bold text-2xl text-gray-600">
          Bem vindo ao Busca CEP
        </span>
        <span className="text-gray-500">
          Utilize os campos acima para buscar endereços por logradouro, cidade e
          estado.
        </span>
        <span className="text-gray-500">
          Clique em um endereço para ver mais detalhes.
        </span>
      </div>
    );
  };
  useEffect(() => {
    setWelcome(true);
  }, []);

  const toggleModal = (item) => {
    setSelectedItem(item);
    setModalOpen((prev) => !prev);
  };
  const handleSubmit = () => {
    setWelcome(false);
    if (!estado || !cidade || !logradouro || !estado) {
      setTituloToast("Campos incompletos");
      setError("Por favor, preencha todos os campos antes de buscar.");
      setShowToast(true);
      return;
    }

    const fetchData = async () => {
      setLoading(false);
      const uf = estado.sigla;
      const res = await fetch(
        `https://viacep.com.br/ws/${uf}/${cidade}/${logradouro}/json/`
      )
        .then((res) => res.json())
        .then((data) => {
          setData(data);
          setLoading(true);
        })
        .catch((err) => {
          setTituloToast("Erro ao buscar endereço");
          setError(
            "Erro ao buscar endereço, revise os campos ou tente novamente mais tarde."
          );
          setShowToast(true);
        });
    };
    fetchData();
  };

  return (
    <div style={{ backgroundColor: "#ffff" }}>
      <form
        className="
    w-full
    flex
    flex-row
    justify-center
    items-center
    gap-6
    p-6
    shadow-sm
    shadow-gray-300
    mx-auto

    "
      >
        <div>
          <InputsUi
            label="logradouro"
            placeholder="Digite o logradouro"
            onChange={(e) => setLogradouro(e.target.value)}
            value={logradouro}
          />
        </div>
        <div>
          <InputsUi
            label="Cidade"
            placeholder="Digite a cidade"
            onChange={(e) => setcidade(e.target.value)}
            value={cidade}
          />
        </div>
        <div>
          <ComboboxUi estado={estado} setEstado={setEstado} />
        </div>
        <div className="pt-6">
          <ButtonUi onClick={handleSubmit} titulo="Buscar endereços" />
        </div>
      </form>
      <div className=" flex justify-end items-center  p-6  w-full ">
        <InputsUi
          label="Pesquisar"
          placeholder="Pesquisar logradouro"
          onChange={(e) => setpesquisa(e.target.value)}
          value={pesquisa}
        />
      </div>
      {!showWelcome ? (
        <div className=" w-full justify-center items-center flex  ">
          <div className=" overflow-hidden flex w-11/12 flex-col  ">
            <div className=" font-semibold  grid-cols-[1fr_25rem_10rem_7rem] grid ">
              <div className=" p-1 ">
                <span>Logradouro</span>
              </div>
              <div className=" p-1 ">
                <span>Cidade</span>
              </div>
              <div className=" p-1 ">
                <span>CEP</span>
              </div>
              <div className=" w-28  p-1 ">
                <span>Estado</span>
              </div>
            </div>
            <div className=" overflow-auto h-90 ">
              {!loading ? (
                <div className="w-full h-full flex justify-center items-center">
                  <div className="mr-3 size-5 animate-spin  rounded-full w-14 h-14 border-2 border-l-indigo-700"></div>
                </div>
              ) : !data ? (
                <div className=" flex justify-center items-center h-40">
                  <span className=" text-gray-900 text-base  font-semibold">
                    Nenhum endereço encontrado
                  </span>
                </div>
              ) : (
                data
                  .filter((item) =>
                    (item.logradouro || "")
                      .toLowerCase()
                      .includes((pesquisa || "").toLowerCase())
                  )
                  .map((item, index) => (
                    <div
                      onClick={() => toggleModal(item)}
                      key={index}
                      className=" cursor-pointer grid-cols-[1fr_25rem_10rem_7rem] grid hover:bg-gray-200  "
                    >
                      <div className="flex-1  border-l border-t border-b border-gray-200  p-3 ">
                        <span>{item.logradouro}</span>
                      </div>
                      <div className="flex-1  border-t  border-b border-gray-200 p-3">
                        <span>{item.localidade}</span>
                      </div>
                      <div className="flex-1  border-t border-b border-gray-200 p-3">
                        <span>{item.cep}</span>
                      </div>
                      <div className=" w-28 border-r border-t border-b border-gray-200 p-3">
                        <span>{item.uf}</span>
                      </div>
                    </div>
                  ))
              )}
            </div>
          </div>
        </div>
      ) : (
        bemvindo()
      )}

      <MyModal
        open={modalOpen}
        item={selectedItem}
        onClose={() => setModalOpen(false)}
      />
      <Toast
        mostrar={showToast}
        fechar={() => setShowToast(false)}
        titulo={tituloToast}
        assunto={error}
      />
    </div>
  );
}

export default PageLocal;
