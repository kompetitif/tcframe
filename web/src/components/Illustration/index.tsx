import clsx from 'clsx';
import styles from './styles.module.css';

type Box = {x: number; y: number; width: number; height: number};

// A key with a tick, or a red one with a cross.
function Verdict({x, y, width, height, valid}: Box & {valid: boolean}) {
  const centerX = x + width / 2;
  const centerY = y + height / 2 - 1;
  return (
    <g className={clsx(!valid && styles.red)}>
      <rect
        className={styles.keySide}
        x={x + 0.7}
        y={y + 0.7}
        width={width - 1.4}
        height={height - 1.4}
        rx={1.5}
      />
      <rect
        className={styles.keyTop}
        x={x + 2.3}
        y={y + 1.5}
        width={width - 4.6}
        height={height - 5.2}
        rx={1.1}
      />
      <path
        className={valid ? styles.tick : styles.cross}
        d={
          valid
            ? `M${centerX - 5.5} ${centerY + 0.3}l4 4l7.5 -8`
            : `M${centerX - 4.5} ${centerY - 4.5}l9 9m0 -9l-9 9`
        }
      />
    </g>
  );
}

function TestCase({y, n, valid}: {y: number; n: number; valid: boolean}) {
  return (
    <g transform={`translate(254 ${y})`}>
      <rect className={styles.box} width={204} height={44} rx={6} />
      <text className={styles.code} x={16} y={27}>
        {`CASE(N = ${n});`}
      </text>
      <Verdict x={166} y={8.5} width={28} height={27} valid={valid} />
    </g>
  );
}

// A constraint, with a test case that satisfies it and one that does not.
export default function Illustration({className}: {className?: string}) {
  return (
    <svg
      className={clsx(styles.illustration, className)}
      viewBox="0 0 460 116"
      role="img"
      aria-label="With the constraint N <= 1000, the test case N = 1000 is valid, and N = 1001 is not">
      <path
        className={styles.cable}
        d="M182 58C227 58 209 24 254 24M182 58C227 58 209 92 254 92"
      />
      <rect className={styles.box} x={2} y={30} width={180} height={56} rx={6} />
      <text className={styles.code} x={20} y={63}>
        {'CONS(N <= 1000);'}
      </text>
      <TestCase y={2} n={1000} valid />
      <TestCase y={70} n={1001} valid={false} />
    </svg>
  );
}
