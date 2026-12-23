/**
 * Copyright 2018 Google Inc. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *     http://www.apache.org/licenses/LICENSE-2.0
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */

// If the loader is already loaded, just stop.
if (!self.define) {
  let registry = {};

  // Used for `eval` and `importScripts` where we can't get script URL by other means.
  // In both cases, it's safe to use a global var because those functions are synchronous.
  let nextDefineUri;

  const singleRequire = (uri, parentUri) => {
    uri = new URL(uri + ".js", parentUri).href;
    return registry[uri] || (
      
        new Promise(resolve => {
          if ("document" in self) {
            const script = document.createElement("script");
            script.src = uri;
            script.onload = resolve;
            document.head.appendChild(script);
          } else {
            nextDefineUri = uri;
            importScripts(uri);
            resolve();
          }
        })
      
      .then(() => {
        let promise = registry[uri];
        if (!promise) {
          throw new Error(`Module ${uri} didn’t register its module`);
        }
        return promise;
      })
    );
  };

  self.define = (depsNames, factory) => {
    const uri = nextDefineUri || ("document" in self ? document.currentScript.src : "") || location.href;
    if (registry[uri]) {
      // Module is already loading or loaded.
      return;
    }
    let exports = {};
    const require = depUri => singleRequire(depUri, uri);
    const specialDeps = {
      module: { uri },
      exports,
      require
    };
    registry[uri] = Promise.all(depsNames.map(
      depName => specialDeps[depName] || require(depName)
    )).then(deps => {
      factory(...deps);
      return exports;
    });
  };
}
define(['./workbox-afac4cd2'], (function (workbox) { 'use strict';

  self.skipWaiting();
  workbox.clientsClaim();
  /**
   * The precacheAndRoute() method efficiently caches and responds to
   * requests for URLs in the manifest.
   * See https://goo.gl/S9QRab
   */
  workbox.precacheAndRoute([{
    "url": "screenshot-wide.png",
    "revision": "5caaa0aace978f6cd4d6841410c5fd2c"
  }, {
    "url": "screenshot-mobile.png",
    "revision": "16c68510702493861aba5a587ff81adb"
  }, {
    "url": "pwa-maskable-512x512.png",
    "revision": "a0f023bf0825976dd57133bc894c55f9"
  }, {
    "url": "pwa-512x512.png",
    "revision": "166a37f725c01e23e1fa4df78dd6e02f"
  }, {
    "url": "pwa-192x192.png",
    "revision": "32d7d18015ce0332ab218cae352cfc26"
  }, {
    "url": "moderator.jpg",
    "revision": "f6c216ad24b441a84e618a0d1428f85e"
  }, {
    "url": "index.html",
    "revision": "f99a0cdb34d6d73dc28c884155d9103e"
  }, {
    "url": "favicon.ico",
    "revision": "3ce620c7eeac2b1c30c8c26ff1382c30"
  }, {
    "url": "cmrc-drawer-icon.png",
    "revision": "deed2e3b8b564f0763c0265af7ae3ad7"
  }, {
    "url": "apple-touch-icon.png",
    "revision": "efd69dbb3f50630fd611c6e4367cc604"
  }, {
    "url": "admin.jpg",
    "revision": "f6c216ad24b441a84e618a0d1428f85e"
  }, {
    "url": "assets/yellow-bangla-CakqXZDm.css",
    "revision": null
  }, {
    "url": "assets/yellow-bangla-B3NLqy_h.js",
    "revision": null
  }, {
    "url": "manifest.json",
    "revision": "c5a51f7b6e691f10d09b872ed081a1e8"
  }], {});
  workbox.cleanupOutdatedCaches();
  workbox.registerRoute(new workbox.NavigationRoute(workbox.createHandlerBoundToURL("index.html")));
  workbox.registerRoute(({
    request
  }) => request.destination === "script" || request.destination === "style" || request.destination === "image" || request.destination === "font", new workbox.CacheFirst({
    "cacheName": "cmrc-app-cache-v4",
    plugins: [new workbox.ExpirationPlugin({
      maxEntries: 500,
      maxAgeSeconds: 31536000
    }), new workbox.CacheableResponsePlugin({
      statuses: [0, 200]
    })]
  }), 'GET');
  workbox.registerRoute(/^https:\/\/fonts\.googleapis\.com\/.*/i, new workbox.CacheFirst({
    "cacheName": "google-fonts-cache",
    plugins: [new workbox.ExpirationPlugin({
      maxEntries: 30,
      maxAgeSeconds: 31536000
    }), new workbox.CacheableResponsePlugin({
      statuses: [0, 200]
    })]
  }), 'GET');
  workbox.registerRoute(/^https:\/\/fonts\.gstatic\.com\/.*/i, new workbox.CacheFirst({
    "cacheName": "gstatic-fonts-cache",
    plugins: [new workbox.ExpirationPlugin({
      maxEntries: 30,
      maxAgeSeconds: 31536000
    }), new workbox.CacheableResponsePlugin({
      statuses: [0, 200]
    })]
  }), 'GET');

}));
