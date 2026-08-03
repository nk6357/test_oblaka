import type { Metadata } from "next";
import { Menu } from "./menu";

export const metadata: Metadata = {
  title: "Меню — Облака | ресторан & бар, Пермь",
  description:
    "Актуальное барное меню ресторана «Облака» в Перми: коктейли, вино, крепкий алкоголь, пиво и безалкогольные напитки.",
};

export default function Home() {
  return <Menu />;
}
