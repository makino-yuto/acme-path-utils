# acme-path-utils

Small path helpers.

```js
const { toPosix, ext } = require('acme-path-utils');
toPosix('a', 'b', 'c.txt'); // 'a/b/c.txt'
ext('Photo.JPG');           // 'jpg'
```
