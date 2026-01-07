import Image from "next/image";
import { ROUTES } from "../constants/app";
import { redirect } from "next/navigation";

export default function Home() {
  redirect(ROUTES.LOGIN);
}
