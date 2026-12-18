import styles from "./canoja-discovery.module.css";

const places = [
  { name: "Cedar Market", distance: "0.8 mi" },
  { name: "Northline Supply", distance: "1.4 mi" },
  { name: "Juniper Corner", distance: "2.1 mi" },
];

export function CanojaDiscovery() {
  return (
    <section className={styles.section} aria-labelledby="canoja-discovery">
      <p className={styles.kicker}>Featured engineering work</p>
      <h2 id="canoja-discovery">A map that keeps your place</h2>
      <p className={styles.lead}>
        I built the map and list to share the same location and selection. Open a result and its pin is highlighted.
        Move the map to look around, then choose Search This Area when you’re ready to refresh the results.
      </p>
      <figure className={styles.figure}>
        <div className={styles.preview} aria-hidden="true">
          <div className={styles.list}>
            <p className={styles.market}>Explore · Sample market</p>
            <ol>{places.map(({ name, distance }, index) => (
              <li key={name} className={index === 0 ? styles.active : undefined}>
                <span className={styles.index}>{index + 1}</span>
                <span><strong>{name}</strong><small>{distance} away</small></span>
              </li>
            ))}</ol>
          </div>
          <div className={styles.map}>
            <svg viewBox="0 0 480 260" preserveAspectRatio="xMidYMid slice" focusable="false">
              <path className={styles.water} d="M420 -20C380 20 390 100 445 125S460 230 390 290" />
              <path className={styles.streets} d="M-15 36h520M-15 82h520M-15 129h520M-15 177h520M-15 222h520M45 -10v290M104 -10v290M166 -10v290M229 -10v290M300 -10v290M363 -10v290M-15 267L480 -16" />
              <g className={styles.pins}><circle cx="342" cy="101" r="13" /><text x="342" y="106">2</text><circle cx="144" cy="192" r="13" /><text x="144" y="197">3</text></g>
              <circle className={styles.halo} cx="231" cy="133" r="27" />
              <g className={styles.selected}><circle cx="231" cy="133" r="16" /><text x="231" y="138">1</text></g>
            </svg>
            <span className={styles.area}>Search This Area</span>
          </div>
        </div>
        <figcaption>Workflow illustration with fictional locations. The selected result and its map pin share the same highlight.</figcaption>
      </figure>
    </section>
  );
}
