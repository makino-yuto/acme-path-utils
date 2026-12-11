'use strict';

const path = require('path');

/** Join path parts and always use forward slashes. */
function toPosix(...parts) {
  return path.join(...parts).split(path.sep).join('/');
}

/** Return the extension of a file name without the dot, lower-cased. */
function ext(file) {
  return path.extname(file).slice(1).toLowerCase();
}

module.exports = { toPosix, ext };
