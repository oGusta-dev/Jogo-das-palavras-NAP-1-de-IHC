import React from 'react';

export const AppFooter: React.FC = () => {
  return (
    <footer className="mt-auto w-full border-t border-[#DDD8CD] bg-[#F2EDE1]/70">
      <div className="mx-auto flex w-full max-w-5xl flex-col items-start justify-between gap-2 px-4 py-5 text-[0.84rem] text-[#4D5B62] sm:flex-row sm:items-center sm:px-6">
        <p className="font-semibold text-[#263238]">Palavra em Jogo</p>
        <p>
          Caderno de prática de leitura e escrita em português do Brasil · Sem cadastro e sem limite
          de tentativas.
        </p>
      </div>
    </footer>
  );
};
