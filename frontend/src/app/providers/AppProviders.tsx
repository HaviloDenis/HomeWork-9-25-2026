import { ApiProvider } from "@reduxjs/toolkit/query/react";
import type { ReactNode } from "react";
import { BrowserRouter } from "react-router";
import { baseApi } from "../../shared/api/baseApi";

type AppProvidersProps = {
    children: ReactNode;
};

export function AppProviders({ children }: AppProvidersProps) {
    return (
        <ApiProvider api={baseApi}>
            <BrowserRouter>
                {children}
            </BrowserRouter>
        </ApiProvider>
    );
}
