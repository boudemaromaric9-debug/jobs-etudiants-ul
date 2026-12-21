import * as React from "react";

type Direction = "ltr" | "rtl";
const DirectionContext = React.createContext<Direction>("ltr");
function DirectionProvider({ dir, children }: { dir: Direction; children: React.ReactNode }) {
  return <DirectionContext.Provider value={dir}><div dir={dir} style={{ display: "contents" }}>{children}</div></DirectionContext.Provider>;
}
function useDirection(dir?: Direction): Direction {
  const context = React.useContext(DirectionContext);
  return dir ?? context;
}
export { DirectionProvider, useDirection };