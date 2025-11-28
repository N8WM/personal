import { JSX, ResolvedChildren } from "solid-js"

import styles from "../styles/OSWindow.module.css"

export type OSWindowProps = {
  children?: JSX.Element | ResolvedChildren,
  title?: string,
}

export function OSWindow(props: OSWindowProps) {
  return (
    <div class={styles["osw-window"]}>
      <div class={styles["osw-title-bar"]}>
        <div class={styles["osw-button-area"]}>
          <div class={`${styles["osw-button"]} ${styles["osw-close"]}`}></div>
          <div class={`${styles["osw-button"]} ${styles["osw-minimize"]}`}></div>
          <div class={`${styles["osw-button"]} ${styles["osw-maximize"]}`}></div>
        </div>
        <div class={styles["osw-title"]}>{props.title ?? ""}</div>
      </div>
      <div class={`${styles["osw-content-area"]}`}>
        {props.children}
      </div>
    </div>
  )
}
