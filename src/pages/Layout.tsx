import { createResource, JSX, ResolvedChildren } from "solid-js";

import { Navbar } from "../components/Navbar";
import { OSWindow } from "../components/OSWindow";
import styles from "../styles/Layout.module.css";

import fileUrl from "../assets/asciiname.txt?url";
import { PS1 } from "../components/PS1";

export type LayoutProps = {
  children?: JSX.Element | ResolvedChildren,
}

export function Layout(props: LayoutProps) {
  const [asciiname] = createResource(async () => {
    const res = await fetch(fileUrl);
    return res.text();
  });

  const path = "~";
  return (
    <div id={styles.webpage}>
      <Navbar />
      <div id={styles["webpage-content"]}>
        <div id={styles.container}>
          <OSWindow title={`WebSH: ${path}`}>
            <div id={styles["ascii-name"]} class="pre">{asciiname()}</div>
            <div class="pre"><br /></div>
            <PS1 user="nmccutchen" host="web" path={path} />
          </OSWindow>
        </div>
        {props.children}
      </div>
    </div>
  )
}
