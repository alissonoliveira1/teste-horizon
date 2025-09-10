import { ExclamationTriangleIcon } from "@heroicons/react/20/solid";
import { useEffect, useState } from "react";

export const Toast = ({ titulo, assunto, mostrar, fechar }) => {
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (mostrar) {
      setShow(true);
      const timer = setTimeout(() => {
        setShow(false);
        fechar && fechar();
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [mostrar, fechar]);
  return (
    <div
      className={`fixed bottom-5 right-5 z-50 w-80 rounded-lg border border-gray-700 bg-black p-4 text-white shadow-lg transition-transform duration-800 ${
        show ? "translate-y-0" : "translate-y-200"
      } `}
    >
      <div className=" flex items-center gap-2 font-bold ">
        <div>
          <ExclamationTriangleIcon className="w-5 h-5" />{" "}
        </div>
        <span>{titulo}</span>
      </div>
      <div>
        <span>{assunto}</span>
      </div>
    </div>
  );
};
