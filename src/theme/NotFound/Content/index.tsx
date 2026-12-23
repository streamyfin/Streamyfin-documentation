import Link from '@docusaurus/Link';
import Translate from '@docusaurus/Translate';
import Heading from '@theme/Heading';
import type {Props} from '@theme/NotFound/Content';
import clsx from 'clsx';

// Replaces the theme's text: every address of the old site leads here
export default function NotFoundContent({className}: Props) {
  return (
    <main className={clsx('container margin-vert--xl', className)}>
      <Heading as="h1">
        <Translate id="notFound.title">Page not found</Translate>
      </Heading>
      <p>
        <Translate id="notFound.text">
          The documentation was rewritten and old addresses are gone. Start from
          one of these:
        </Translate>
      </p>
      <ul>
        <li>
          <Link to="/app/">
            <Translate id="notFound.app">Use the app</Translate>
          </Link>
        </li>
        <li>
          <Link to="/plugin/">
            <Translate id="notFound.plugin">Set up your server</Translate>
          </Link>
        </li>
        <li>
          <Link to="/contribute/">
            <Translate id="notFound.contribute">Contribute</Translate>
          </Link>
        </li>
      </ul>
    </main>
  );
}
