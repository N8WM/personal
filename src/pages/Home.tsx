import { createResource } from "solid-js";

import { OSWindow } from "../components/OSWindow"
import fileUrl from "../assets/asciiname.txt?url";
import styles from "../styles/Home.module.css";
import { PS1 } from "../components/PS1";

export function Home() {
  const [asciiname] = createResource(async () => {
    const res = await fetch(fileUrl);
    return res.text();
  });

  const path = "~";

  return (
    <></>
  )
}
