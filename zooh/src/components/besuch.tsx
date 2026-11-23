import { createContext, useContext, useState, type ReactNode } from "react";

type Besuch = { art: "gast" } | { art: "demo"; email: string };

type BesuchKontext = {
  besuch: Besuch | null;
  alsGastWeiter: () => void;
  demoAnmelden: (email: string) => void;
  abmelden: () => void;
};

const Kontext = createContext<BesuchKontext | null>(null);

export function BesuchProvider({ children }: { children: ReactNode }) {
  const [besuch, setBesuch] = useState<Besuch | null>(null);

  return (
    <Kontext.Provider
      value={{
        besuch,
        alsGastWeiter: () => setBesuch({ art: "gast" }),
        demoAnmelden: (email) => setBesuch({ art: "demo", email }),
        abmelden: () => setBesuch(null),
      }}
    >
      {children}
    </Kontext.Provider>
  );
}

export function useBesuch() {
  const kontext = useContext(Kontext);
  if (!kontext) throw new Error("BesuchProvider fehlt.");
  return kontext;
}
