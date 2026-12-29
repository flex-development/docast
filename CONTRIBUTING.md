# Contributing Guide

This document aims to describe the workflows and rules used for developing this project.

This includes, but is not limited to:

- how to contribute code (coding standards, testing, documenting source code)
- how pull requests are handled
- how to file bug reports

## Getting Started

Follow the steps below to set up your local development environment:

1. Clone the repository

   ```sh
   git clone https://github.com/flex-development/docast
   cd docast
   ```

   If contributing from a fork, clone your fork instead.

2. Install the development tools

   The repository's Node.js version is specified in [`.nvmrc`](.nvmrc).\
   Use [nvm][] or an equivalent version manager.

   ```sh
   nvm install
   nvm use
   ```

   If you use [Homebrew][], the repository's [`Brewfile`](Brewfile) can also be used to install development tools.

   ```sh
   brew bundle --file ./Brewfile
   ```

3. Configure Git

   [Configure commit signing][gpg-commit-signature-verification] if you have not already done so.\
   Configure the identity used for commits in this repository.

   ```sh
   git config commit.gpgsign true
   git config tag.gpgsign true
   git config user.email <email>
   git config user.name <name>
   git config user.username <username>
   ```

   See [`.gitconfig`](.github/.gitconfig) for a Git config example.\
   These settings can be configured globally if you prefer,
   but global configuration changes are not necessary for contributing.

4. Install dependencies

   ```sh
   yarn
   ```

   Use the Yarn version specified by the project in [`package.json`](package.json).\
   Consult [`.yarnrc.yml`](.yarnrc.yml) for configuration options and any required environment variables.\
   Existing global Yarn settings and `YARN_*` environment variables can conflict with the project's configuration.
   If installation fails, check those settings before changing the repository configuration.

   Release, package publication, and coverage-upload credentials are not part of the ordinary contribution workflow.\
   If a required configuration value is missing, ask a maintainer for guidance without sharing or requesting secrets.

### Optional Shell Setup

The following configuration is used in the maintainer's ZSH environment.\
It is not a requirement to use ZSH, [Oh My Zsh][ohmyzsh], or this particular shell setup.

If using ZSH, add the applicable settings to `$ZDOTDIR/.zprofile` (or `~/.zprofile` when `ZDOTDIR` is unset):

```sh
# PATH
# 1. local node_modules
[ -d $PWD/node_modules/.bin ] && export PATH=$PWD/node_modules/.bin:$PATH

# DOTENV ZSH PLUGIN
# https://github.com/ohmyzsh/ohmyzsh/tree/master/plugins/dotenv
export ZSH_DOTENV_FILE=.env.zsh

# GIT
# https://gist.github.com/troyfontaine/18c9146295168ee9ca2b30c00bd1b41e
export GIT_EMAIL=$(git config user.email)
export GIT_NAME=$(git config user.name)
export GIT_USERNAME=$(git config user.username)
export GPG_TTY=$(tty)

# HOMEBREW
# https://brew.sh
export HOMEBREW_PREFIX=$(brew --prefix)

# NVM
# https://github.com/nvm-sh/nvm
export NVM_DIR=$HOME/.nvm

# YARN
export YARN_RC_FILENAME=.yarnrc.yml
```

If using [Oh My Zsh][ohmyzsh] and its dotenv plugin, add `dotenv` to your existing `plugins` list in `$ZDOTDIR/.zshrc`:

```sh
plugins=(dotenv)
```

Reload the shell after updating your configuration:

```sh
exec $SHELL
```

### Environment Variables

| name                | purpose                                       |
| :------------------ | :-------------------------------------------- |
| `CODECOV_TOKEN`     | Coverage or bundle analysis upload credential |
| `HOMEBREW_BREWFILE` | Homebrew bundle configuration                 |
| `NODE_NO_WARNINGS`  | Optional Node.js warning configuration        |
| `ZSH_DOTENV_FILE`   | Optional dotenv plugin configuration          |

Codecov bundle analysis is enabled during builds in CI environments.\
Local development does not require publishing or uploading reports to the project's services.

**Do not commit environment files containing credentials**.

#### GitHub Actions

Variables are prefixed by `secrets.` and `vars.` in [workflow](.github/workflows/) files.

### Git Config

The examples in this guide contain references to custom Git aliases.

See [`.github/.gitconfig`](.github/.gitconfig) for an exhaustive list.

## Contributing Code

[Husky][] is used to locally enforce coding and commit message standards.

Any code merged into the [trunk](#branching-model) must meet the following criteria:

- changes should be discussed prior to implementation
- changes have been tested properly
- changes should include documentation updates if applicable
- changes have an associated ticket and pull request

### Branching Model

This project follows a [Trunk Based Development][tbd] workflow,
specifically the [short-lived branch style][tbd-short-lived-feature-branches].

- Trunk Branch: `main`
- Short-Lived Branches: `feat/*` (including `feat/fix/*`), `hotfix/*`, `release/*`

#### Branch Naming Conventions

When creating a new branch, the name should match the following format:

```zsh
[prefix]/<issue-number>-<branch_name>
 │        │              │
 │        │              │
 │        │              │
 │        │              └─⫸ a short, memorable name
 │        │
 │        └─⫸ check github issue
 │
 └─⫸ feat|feat/fix|hotfix|release
```

### Commit Messages

This project follows [Conventional Commit][conventionalcommits] standards
and uses [commitlint][] to enforce those standards.

This means every commit must conform to the following format:

```zsh
<type>[(scope)][!]: <description>
 │     │        │    │
 │     │        │    │
 │     │        │    └─⫸ summary in present tense (lowercase without punctuation)
 │     │        │
 │     │        └─⫸ optional breaking change flag
 │     │
 │     └─⫸ see .commitlintrc.mts
 │
 └─⫸ build|ci|chore|docs|feat|fix|perf|refactor|revert|style|test|wip

[body]

[BREAKING-CHANGE: <change>]

[footer(s)]
```

`<type>` must be one of the following values:

- `build`: Changes that affect the build system or external dependencies
- `ci`: Changes to our CI/CD configuration files and scripts
- `chore`: Housekeeping tasks / changes that don't impact external users
- `docs`: Documentation improvements
- `feat`: New features
- `fix`: Bug fixes
- `perf`: Performance improvements
- `refactor`: Code improvements
- `revert`: Revert past changes
- `style`: Changes that do not affect the meaning of the code
- `test`: Changes that impact the test suite
- `wip`: Working on changes, but you need to go to bed \:wink:

For example:

- `build(deps-dev): bump cspell from 6.7.0 to 6.8.0`
- `perf: lighten initial load`

See [`.commitlintrc.mts`](.commitlintrc.mts) to view all commit guidelines.

### Code Style

[dprint][] is used to format code and [ESLint][] to lint files.

- [`.dprint.jsonc`](.dprint.jsonc)
- [`eslint.config.mjs`](eslint.config.mjs)

### Making Changes

This repository is organized as a monorepo.

| directory                | purpose                                                                   |
| :----------------------- | :------------------------------------------------------------------------ |
| [`packages/`](packages/) | Published ecosystem packages                                              |
| [`examples/`](examples/) | Example parsers and extensions used to demonstrate and test the ecosystem |

Each workspace has its own package manifest and source code in its `src` directory.

The examples are also an integration and regression testing environment.
When a change affects shared parsing or compilation behavior,
add or update tests in both the relevant package and an example where appropriate.

Keep language-specific behavior in the appropriate parser or extension.
Promote functionality into a shared package when it is a reusable primitive needed by multiple implementations.

#### Building Packages

Run the build from the repository root:

```sh
yarn build
```

The build emits JavaScript and type declarations with TypeScript, then bundles package entry points with Rollup.

Package bundling derives its entry points from workspace `exports` fields,
and orders the packages so internal production dependencies are built first.

The Rollup package build operates on `packages/`.
Example workspaces are used for development, demonstrations,
and testing rather than included as package publication targets by that build.

When adding or changing an entry point, update its package manifest and documentation,
and verify that the generated runtime and declaration files match the public export map.

Do not edit generated files in `dist/` by hand.

### Documentation

- JavaScript & TypeScript: [JSDoc][]; linted with [`eslint-plugin-jsdoc`][eslint-plugin-jsdoc]

Before making a pull request, be sure your code is well documented, as it will be part of your code review.

### Testing

This project uses [Vitest][] to run tests.

Add regression tests for fixes and tests demonstrating the behavior of new features.
Test the relevant package in isolation where practical, and run the monorepo suite to verify integrations.

The test suite exercises package and example workspaces.\
The configured runtime environments are:

- Node.js (`node`)
- Happy DOM (`happy-dom`)
- Edge Runtime (`edge-runtime`)

Use [`it.skip`][vitest-test-skip] or [`it.todo`][vitest-test-todo] for deliberately deferred tests where appropriate.\
**Do not use them to hide failing regressions**.

#### Running Tests

- `yarn test`
- `yarn test:reports`
- `yarn test:ui`
- `yarn test:cov`
- `yarn test:cov:reports`
- `yarn test:cov:ui`
- `yarn typecheck`
- `yarn typecheck:ui`

Before submitting changes, run the relevant tests, coverage checks, and typechecks.

#### Code Coverage

Code coverage is reported using [Codecov][].

Files included in coverage are subject to per-file thresholds of `100%` for statements, branches, functions, and lines.
This includes certain example parser and compiler implementations so their behavior is demonstrated by tests.

The Vitest configuration is the source of truth for included and excluded files.\
**Do not weaken coverage thresholds or introduce unnecessary coverage exclusions to make a change pass**.

A local coverage run does not require uploading reports.

#### Manually Uploading Coverage Reports (Maintainers)

Manual coverage uploads are an optional maintainer workflow.

1. Configure the authorized `CODECOV_TOKEN` in your local environment
   - for example, in an untracked `.env.repo` if your shell setup loads that file
2. Install [Codecov Uploader][codecov-uploader]
3. Run `yarn test:cov:upload`

**Never commit the upload token or include it in issue reports or pull requests**.

### Getting Help

If you need help, document the issue and include a minimal reproduction or an isolated test where possible.\
Then [start a discussion in the Q\&A category][qa].

## Labels

This project uses a well-defined list of labels to organize issues and pull requests.\
Most labels are scoped (i.e: `status:`).

A list of labels can be found in [`.github/infrastructure.yml`](.github/infrastructure.yml).

## Opening Issues

Before opening an issue, make sure you have:

- read the documentation
- checked that the issue hasn't already been filed by searching open issues
- searched closed issues for solution(s) or feedback

If you haven't found a related open issue, or feel that a closed issue should be re-visited, open a new issue.

A well-written issue:

- contains a clear summary of the bug, feature, or improvement
- contains a [minimal, reproducible example][mre] (if applicable)
- includes links to related articles and documentation (if any)
- includes an emoji in the title \:wink:

## Pull Requests

When you're ready to submit your changes, open a pull request (PR) against `main`:

```sh
https://github.com/flex-development/docast/compare/main...$branch
```

where `$branch` is the name of the branch you'd like to merge into `main`.

All PRs are subject to review before being merged into `main`.

Before submitting a PR, be sure you have:

- performed a self-review of your changes
- added and/or updated relevant tests
- added and/or updated relevant documentation

Every PR you open should:

- [follow this template](.github/PULL_REQUEST_TEMPLATE.md)
- [be titled appropriately](#pull-request-titles)

### Pull Request Titles

To keep in line with [commit message standards](#commit-messages) after PRs are merged,
PR titles are expected to adhere to the same rules.

## Merge Strategies

The `rebase and merge` and `squash and merge` options are enabled in this repository.

- **rebase and merge**: preserve individually meaningful commits
- **squash and merge**: combine commits that should be treated as a single change

When squashing, use a commit message that follows [commit message standards](#commit-messages):

```zsh
<type>[(scope)][!]:<pull-request-title> (#pull-request-n)
 │     │        │   │                    │
 │     │        │   │                    │
 │     │        │   │                    └─⫸ check pull request
 │     │        │   │
 │     │        │   └─⫸ lowercase title
 │     │        │
 │     │        └─⫸ optional breaking change flag
 │     │
 │     └─⫸ see .commitlintrc.mts
 │
 └─⫸ build|ci|chore|docs|feat|fix|perf|refactor|release|revert|style|test
```

For example:

- `ci(workflows): simplify release workflow (#24)`
- `refactor: project architecture (#21)`

Preserve any required breaking-change notes in the resulting commit.

## Release Lifecycle

This section describes the maintainer release workflow.\
Ordinary contributors do not need to create releases.

> 👉 **Note**: Release publication is executed via GitHub workflow.\
> This is so invalid or malicious versions cannot be published without merging those changes into `main` first.

1. Check which packages need a bump
   - [`yarn version check`][yarn-version-check]
2. [Create or update version manifest][yarn-version]
   - `yarn version`
   - `yarn workspace <workspace> version <version>`
3. Create release chore commit
   - `yarn release`
4. Push release chore commit
5. Monitor workflows
   1. [`release-chore`](.github/workflows/release-chore.yml)
      - create release branch
      - [apply deferred version records][yarn-version-apply]
      - update changelogs
      - create release pr
   2. [`release`](.github/workflows/release.yml)
      - create and push new tags
      - create and publish github releases

## Package Publication

> 👉 **Note**: Package publication is executed via GitHub workflow.\
> This is so invalid or malicious versions cannot be published without merging those changes into `main` first.

After a release is published, the [`publish`](.github/workflows/publish.yml) workflow will:

- publish packages to [github packages][gpr]
- publish packages to [npm][]

[codecov-uploader]: https://docs.codecov.com/docs/codecov-uploader

[codecov]: https://codecov.io

[commitlint]: https://github.com/conventional-changelog/commitlint

[conventionalcommits]: https://conventionalcommits.org

[dprint]: https://dprint.dev

[eslint-plugin-jsdoc]: https://github.com/gajus/eslint-plugin-jsdoc

[eslint]: https://eslint.org

[gpg-commit-signature-verification]: https://docs.github.com/authentication/managing-commit-signature-verification/about-commit-signature-verification#gpg-commit-signature-verification

[gpr]: https://github.com/features/packages

[homebrew]: https://brew.sh

[husky]: https://github.com/typicode/husky

[jsdoc]: https://jsdoc.app

[mre]: https://stackoverflow.com/help/minimal-reproducible-example

[npm]: https://npmjs.com

[nvm]: https://github.com/nvm-sh/nvm

[ohmyzsh]: https://github.com/ohmyzsh/ohmyzsh

[qa]: https://github.com/flex-development/docast/discussions/new?category=q-a

[tbd-short-lived-feature-branches]: https://trunkbaseddevelopment.com/styles/#short-lived-feature-branches

[tbd]: https://trunkbaseddevelopment.com

[vitest-test-skip]: https://vitest.dev/api/#test-skip

[vitest-test-todo]: https://vitest.dev/api/#test-todo

[vitest]: https://vitest.dev

[yarn-version]: https://yarnpkg.com/cli/version

[yarn-version-apply]: https://yarnpkg.com/cli/version/apply

[yarn-version-check]: https://yarnpkg.com/cli/version/check
