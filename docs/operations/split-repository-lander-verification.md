# Split-repository lander verification

The MdWrk.com static-content gate runs in the site repository. The rendering-intent smoke test runs in the content-pack repository. Run each check against the revision being evaluated and record that revision with its result.

## Static-content gate

Dispatch the validation workflow on the site repository's default branch or the branch under evaluation. Inspect the run's head SHA and require a successful conclusion.

~~~sh
gh workflow run static-content.yml --repo groupsum/mdwrk-com --ref master
gh run list --repo groupsum/mdwrk-com --workflow static-content.yml --branch master --event workflow_dispatch
gh run watch <run-id> --repo groupsum/mdwrk-com --exit-status
~~~

[Owning workflow](https://github.com/groupsum/mdwrk-com/blob/master/.github/workflows/static-content.yml)

## Content-pack rendering intent

In a checkout of the content-pack revision under evaluation, use Node 22 and install from its lockfile. Run the package smoke test to verify rendering-intent exports, content-path and URL resolution, and the packaged data, public files, and generated artifacts.

~~~sh
npm ci --ignore-scripts
npm test
~~~

[Owning smoke test](https://github.com/groupsum/mdwrkcom-content-pack/blob/master/packages/content/mdwrkcom-content-pack/tests/run-smoke.mjs)


To verify the content pack from the deployment repository, run `node tools/conformance/run-relocated-content-pack-smoke.mjs`. It checks the owning repository's default branch and prints the tested commit.
