// @ts-check
// `@type` JSDoc annotations allow editor autocompletion and type checking
// (when paired with `@ts-check`).
// There are various equivalent ways to declare your Docusaurus config.
// See: https://docusaurus.io/docs/api/docusaurus-config

import {themes as prismThemes} from 'prism-react-renderer';

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

const DEFAULT_OWNER = 'pcartee';
const DEFAULT_REPO = 'samples';

const repository = process.env.GITHUB_REPOSITORY || `${DEFAULT_OWNER}/${DEFAULT_REPO}`;
const [owner, repoName] = repository.split('/');
const effectiveOwner = owner || DEFAULT_OWNER;
const effectiveRepo = repoName || DEFAULT_REPO;
const isUserSiteRepo = effectiveRepo === `${effectiveOwner}.github.io`;
const repoBasePath = isUserSiteRepo ? '/' : `/${effectiveRepo}/`;
const previewBaseUrl = process.env.PR_NUMBER
  ? `${repoBasePath}pr-preview/pr-${process.env.PR_NUMBER}/`
  : repoBasePath;

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: "Paul Cartee's Writing Samples",
  tagline: "Paul Cartee's Writing Samples",
  favicon: 'img/favicon.ico',

  // Set the production url of your site here
  url: `https://${effectiveOwner}.github.io`,
  // Set the /<baseUrl>/ pathname under which your site is served
  // For GitHub pages deployment, it is often '/<projectName>/'
  baseUrl: previewBaseUrl,
  trailingSlash: true,

  // GitHub pages deployment config.
  // If you aren't using GitHub pages, you don't need these.
  organizationName: effectiveOwner, // Usually your GitHub org/user name.
  projectName: effectiveRepo, // Usually your repo name.

  // Broken internal links, anchors, and Markdown file links fail the build,
  // which fails the "Internal links" pull request check.
  onBrokenLinks: 'throw',
  onBrokenAnchors: 'throw',
  markdown: {
    hooks: {
      onBrokenMarkdownLinks: 'throw',
      onBrokenMarkdownImages: 'throw',
    },
  },

  // Even if you don't use internationalization, you can use this field to set
  // useful metadata like html lang. For example, if your site is Chinese, you
  // may want to replace "en" with "zh-Hans".
  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  presets: [
  [
    'classic',
    /** @type {import('@docusaurus/preset-classic').Options} */
    ({
      docs: {
        sidebarPath: './sidebars.js',
        // Please change this to your repo.
        // Remove this to remove the "edit this page" links.
        routeBasePath: '/', // Serve the docs at the site's root
        // Setting `exclude` replaces Docusaurus's defaults, so the first four
        // entries restore them. They keep partials (files and folders whose
        // names start with "_", such as docs/_includes/) from being published
        // as standalone pages. Imports of excluded files still work.
        exclude: [
          '**/_*.{js,jsx,ts,tsx,md,mdx}',
          '**/_*/**',
          '**/*.test.{js,jsx,ts,tsx}',
          '**/__tests__/**',
          '**/Include/**',
        ],
      },
      // There's no blog/ folder, so the blog plugin is off.
      blog: false,
      theme: {
        customCss: './src/css/custom.css',
      },
    }),
  ],
],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      // Replace with your project's social card
      image: 'img/trust.png',
      colorMode: {
        respectPrefersColorScheme: true,
      },
      navbar: {
        title: "Paul Cartee's Writing Samples",
        logo: {
          alt: "Paul Cartee's Writing Samples",
          src: 'img/trust.png',
        },
        items: [
          {
            type: 'docSidebar',
            sidebarId: 'tutorialSidebar',
            position: 'left',
            label: "Paul Cartee's Writing Samples",
          },
          //{to: '/blog', label: 'Blog', position: 'left'},
        ],
      },
      footer: {
        style: 'dark',
        links: [
          {
            title: 'Writing Samples',
            items: [
              {
                label: 'Confidential Computing',
                to: '/Confidential%20Computing/Concepts/concept-attestation-overview',
              },
              {
                label: 'Cybersecurity',
                to: '/Cybersecurity/cybersec-api-overview',
              },
              {
                label: 'Identity and Access Management',
                to: '/reference/identity-router-api',
              },
            ],
          },
          {
            title: 'Connect',
            items: [
              {
                label: 'GitHub',
                href: 'https://github.com/pcartee',
              },
              {
                label: 'LinkedIn',
                href: 'https://www.linkedin.com/in/paul-cartee/',
              },
            ],
          },
        ],
        copyright: `Copyright © ${new Date().getFullYear()} Paul Cartee. Built with Docusaurus.`,
      },
      prism: {
        theme: prismThemes.github,
        darkTheme: prismThemes.dracula,
      },
    }),
};

export default config;
