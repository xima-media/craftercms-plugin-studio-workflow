const path = require('path');

/**
 * Builds the rollup-plugin-copy targets that copy `dist/app.js` into the plugin's static-assets tree after a
 * build. A relative `PLUGIN_DEPLOY_PATH` is resolved against this package, so rollup deploys into the same tree
 * wherever it is called from.
 *
 * @returns the copy targets, empty when `PLUGIN_DEPLOY_PATH` is not set.
 * @author Russ Danner
 * @author XIMA MEDIA GmbH
 * @since 1.0.0
 */
function getPluginCopyTargets() {
  const deployPath = process.env.PLUGIN_DEPLOY_PATH;
  if (!deployPath) {
    return [];
  }
  return [
    {
      // Named explicitly: everything else in dist/ is a build by-product Studio never loads.
      src: path.resolve(__dirname, 'dist/app.js'),
      dest: path.resolve(__dirname, deployPath)
    }
  ];
}

module.exports = { getPluginCopyTargets };
