import Link from '@docusaurus/Link';
import Translate, {translate} from '@docusaurus/Translate';
import Heading from '@theme/Heading';
import Layout from '@theme/Layout';
import type {ReactNode} from 'react';
import versions from '../../pinned-versions.json';

type SectionProps = {to: string; title: ReactNode; text: ReactNode};

function Section({to, title, text}: SectionProps) {
  return (
    <div className="col col--4 margin-bottom--lg">
      <Link className="card padding--lg" to={to} style={{height: '100%'}}>
        <Heading as="h2">{title}</Heading>
        <p
          className="margin-bottom--none"
          style={{color: 'var(--ifm-font-color-base)'}}
        >
          {text}
        </p>
      </Link>
    </div>
  );
}

export default function Home() {
  return (
    <Layout
      title={translate({id: 'home.title', message: 'Streamyfin documentation'})}
      description={translate({
        id: 'home.description',
        message:
          'Guides for people who use Streamyfin, run a Jellyfin server or want to help.',
      })}
    >
      <main className="container margin-vert--xl">
        <Heading as="h1">
          <Translate id="home.title">Streamyfin documentation</Translate>
        </Heading>
        <p>
          <Translate
            id="home.versions"
            values={{
              app: versions.app.replace(/^v/, ''),
              plugin: versions.plugin,
            }}
          >
            {
              'This documentation describes Streamyfin {app} and plugin {plugin}.'
            }
          </Translate>
        </p>
        <div className="row margin-top--lg">
          <Section
            to="/app/"
            title={<Translate id="home.app.title">I use the app</Translate>}
            text={
              <Translate id="home.app.text">
                Install, sign in, watch, download
              </Translate>
            }
          />
          <Section
            to="/plugin/"
            title={
              <Translate id="home.plugin.title">
                I run a Jellyfin server
              </Translate>
            }
            text={
              <Translate id="home.plugin.text">
                Install the plugin, set up the app for everyone
              </Translate>
            }
          />
          <Section
            to="/contribute/"
            title={
              <Translate id="home.contribute.title">I want to help</Translate>
            }
            text={
              <Translate id="home.contribute.text">
                Code, translations, documentation
              </Translate>
            }
          />
        </div>
        <p>
          <Translate
            id="home.start"
            values={{
              install: (
                <Link to="/app/install">
                  <Translate id="home.start.install">install the app</Translate>
                </Link>
              ),
              connect: (
                <Link to="/app/connect">
                  <Translate id="home.start.connect">
                    connect to your server
                  </Translate>
                </Link>
              ),
            }}
          >
            {'New to Streamyfin? First {install}, then {connect}.'}
          </Translate>
        </p>
        {/* Each new post changes this line */}
        <p>
          <Translate
            id="home.latest"
            values={{
              post: <Link to="/blog/plugin-0-71">Streamyfin plugin 0.71</Link>,
            }}
          >
            {'Latest: {post}'}
          </Translate>
        </p>
        <p>
          <Translate id="home.rewrite">
            This documentation is being rewritten. The pages for people who use
            the app come first.
          </Translate>
        </p>
      </main>
    </Layout>
  );
}
