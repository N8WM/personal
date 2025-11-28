import { A } from "@solidjs/router"
import styles from "../styles/Navbar.module.css"
import { onMount } from "solid-js";

let scrollable: HTMLElement | null = null;
let leftMask: HTMLElement | null = null;
let rightMask: HTMLElement | null = null;

function fetchScrollMaskElements() {
  scrollable = scrollable ?? document.querySelector(`#${styles["navbar-contents"]}`);
  leftMask = leftMask ?? document.querySelector(`.${styles["fade-left"]}`);
  rightMask = rightMask ?? document.querySelector(`.${styles["fade-right"]}`);
}


export function Navbar() {
  const update = () => {
    console.log("updating navbar masks");
    fetchScrollMaskElements();
    const leftOverflow = scrollable ? scrollable.scrollLeft > 0 : false;
    const rightOverflow = scrollable ? scrollable.scrollWidth - scrollable.clientWidth - scrollable.scrollLeft > 1 : false;
    leftMask?.classList.toggle(styles.shown, leftOverflow);
    rightMask?.classList.toggle(styles.shown, rightOverflow);
  }

  onMount(update);

  return (
    <div id={styles.navbar}>
      <div id={styles["navbar-contents"]} onScroll={update}>
        <div id={styles["profile-pic"]}></div>
        <A class={`${styles["nav-item"]}`} activeClass={styles.active} end={true} href="/">Home</A>
        <A class={`${styles["nav-item"]}`} activeClass={styles.active} href="/projects">Projects</A>
        <A class={`${styles["nav-item"]}`} activeClass={styles.active} href="/resume">Resume</A>
        <A class={`${styles["nav-item"]}`} activeClass={styles.active} href="/socials">Socials</A>
      </div>
      <div class={styles["fade-left"]}></div>
      <div class={styles["fade-right"]}></div>
    </div>
  )
}
