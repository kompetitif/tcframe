import type {ReactNode} from 'react';
import Link from '@docusaurus/Link';
import CodeBlock from '@theme/CodeBlock';
import Heading from '@theme/Heading';
import Layout from '@theme/Layout';
import Illustration from '@site/src/components/Illustration';
import styles from './index.module.css';

const FEATURES: {title: string; code: string}[] = [
  {
    title: 'Define input/output formats',
    code: `void InputFormat() {
    LINE(N);
    LINES(A) % SIZE(N);
}

void OutputFormat() {
    LINE(answer);
}`,
  },
  {
    title: 'Define constraints',
    code: `void Constraints() {
    CONS(valueOf(N).isBetween(1, 1000));
    CONS(eachElementOf(A).isBetween(1, 10));
}`,
  },
  {
    title: 'Define test cases',
    code: `void TestCases() {
    CASE(N = 1, A = {10});
    CASE(N = 100, randomArray());
}`,
  },
];

function Hero() {
  return (
    <header className={styles.hero}>
      <div>
        <Heading as="h1" className={styles.title}>
          Test cases, as code
        </Heading>
        <p className={styles.text}>
          A C++ framework for preparing competitive programming problems, with
          declarative input/output formats, constraints, and test cases.
        </p>
        <div className={styles.actions}>
          <Link className="button button--primary button--lg" to="/docs">
            Read the docs
          </Link>
          <Link
            className="button button--outline button--primary button--lg"
            to="/docs/installation">
            Install
          </Link>
        </div>
      </div>
      <Illustration className={styles.illustration} />
    </header>
  );
}

function Features() {
  return (
    <ul className={styles.features}>
      {FEATURES.map(({title, code}) => (
        <li key={title}>
          <Heading as="h2" className={styles.featureTitle}>
            {title}
          </Heading>
          <CodeBlock language="cpp">{code}</CodeBlock>
        </li>
      ))}
    </ul>
  );
}

export default function Home(): ReactNode {
  return (
    <Layout
      title="Test case generation framework"
      description="A C++ framework for generating test cases of competitive programming problems.">
      <Hero />
      <main>
        <Features />
      </main>
    </Layout>
  );
}
