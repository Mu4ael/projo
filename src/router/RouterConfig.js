import { createBrowserRouter } from "react-router";
import { FaivoritePage } from "../pages/FaivoritePage";
import { HomePage } from "../pages/HomePage";
import { TovarsPage } from "../pages/TovarsPage";
import { VacationPage } from "../pages/VacationPage";
import { AboutUs } from "../pages/AboutUs"
import { ContactPage } from "../pages/ContactPage";
import { TrashPage } from "../pages/TrashPage";
import { SearchPage } from "../pages/SearchPage";
import { App } from "../App";
import { DetailsProduct } from "../pages/DetailsProduct";
import { AllProducts } from "../pages/AllProducts";



export const router = createBrowserRouter ([
    {
        path: "/",
        Component: App,
        children: [
            { index: true, Component: HomePage},
            { path: "/aboutus", Component: AboutUs},
            { path: "/contact", Component: ContactPage},
            { path: "/faivorite", Component: FaivoritePage},
            { path: "/tovars", Component: TovarsPage},
            { path: "/trash", Component: TrashPage},
            { path: "/vacation", Component: VacationPage},
            { path: "/search", Component: SearchPage},
            { path: "/product/:id", Component: DetailsProduct},
            { path: "/products", Component: AllProducts},
        ]
    }
])