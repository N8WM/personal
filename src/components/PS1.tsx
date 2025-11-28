import styles from '../styles/PS1.module.css';

export type PS1Props = {
  user: string;
  host: string;
  path: string;
}

export function PS1(props: PS1Props) {
  return (
    <div class={`${styles.ps1} pre`}><span class={styles.username}>{props.user}</span>@<span class={styles.hostname}>{props.host}</span>:<span class={styles.directory}>{props.path}</span>$</div>
  )
}
