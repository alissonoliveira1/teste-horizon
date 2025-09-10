import {  Dialog, DialogPanel, DialogTitle } from "@headlessui/react";
import { useState } from "react";

export default function MyModal({ open, item, onClose }) {
  const [isOpen, setIsOpen] = useState(true);
  if (!item) return null;
  console.log(item);
  return (
    <Dialog
      open={open}
      as="div"
      className="relative z-10 focus:outline-none "
      onClose={onClose}
    >
      <div
        onClick={() => setIsOpen(true)}
        className="fixed inset-0 z-10 w-screen  overflow-y-auto"
      >
        <div className="flex min-h-full  backdrop-blur-[2px] items-center justify-center p-4">
          <DialogPanel
            transition
            className="w-full max-w-md rounded-xl  bg-black p-6 duration-300 ease-out data-closed:transform-[scale(95%)] data-closed:opacity-0"
            onClick={(e) => e.stopPropagation()}
          >
            <DialogTitle
              as="h3"
              className="text-base/7 text-center pb-5 font-medium text-white"
            >
              Informações Detalhadas
            </DialogTitle>
            <div className=" grid  gap-4 grid-cols-2  ">
              <div className="flex-col ">
                <div>
                  <span className="font-bold text-gray-300">ESTADO</span>
                </div>
                <span className="font-semibold text-gray-100">
                  {item.estado}
                </span>
              </div>
              <div className="flex-col">
                <div>
                  <span className="font-bold text-gray-300">BAIRRO</span>
                </div>
                <span className="font-semibold text-gray-100">
                  {item.bairro}
                </span>
              </div>
              <div className="flex-col">
                <div>
                  <span className="font-bold text-gray-300">LOGRADOURO</span>
                </div>
                <span className="font-semibold text-gray-100">
                  {item.logradouro}
                </span>
              </div>
              <div className="flex-col">
                <div>
                  <span className="font-bold text-gray-300">LOCALIDADE</span>
                </div>
                <span className="font-semibold text-gray-100">
                  {item.localidade}
                </span>
              </div>
              <div className="flex-col">
                <div>
                  <span className="font-bold text-gray-300">REGIAO</span>
                </div>
                <span className="font-semibold text-gray-100">
                  {item.regiao}
                </span>
              </div>
              <div className="flex-col">
                <div>
                  <span className="font-bold text-gray-300">IBGE</span>
                </div>
                <span className="font-semibold text-gray-100">{item.ibge}</span>
              </div>
              <div className="flex-col">
                <div>
                  <span className="font-bold text-gray-300">UF</span>
                </div>
                <span className="font-semibold text-gray-100">{item.uf}</span>
              </div>
              <div className="flex-col">
                <div>
                  <span className="font-bold text-gray-300">DDD</span>
                </div>
                <span className="font-semibold text-gray-100">{item.ddd}</span>
              </div>
              <div className="flex-col">
                <div>
                  <span className="font-bold text-gray-300">SIAFI</span>
                </div>
                <span className="font-semibold text-gray-100">
                  {item.siafi}
                </span>
              </div>
            </div>
          </DialogPanel>
        </div>
      </div>
    </Dialog>
  );
}
