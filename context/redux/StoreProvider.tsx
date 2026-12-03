"use client"; // store 컴포넌트가 client-side에 있어야 한다는 것을 표시
import { Provider } from "react-redux";

import store from "./store";

export function Providers({ children }: { children: React.ReactNode }) {
  return <Provider store={store}>{children}</Provider>;
}
