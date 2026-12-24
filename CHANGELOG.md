# Changelog

## [1.3.1](https://github.com/Karasu-Lab/api.karasu256.com/compare/v1.3.0...v1.3.1) (2026-12-24)


### Bug Fixes

* add the session client to the auth session type ([4ac0ec1](https://github.com/Karasu-Lab/api.karasu256.com/commit/4ac0ec1dd1703823d50755860e3d0c7dc2471df2))

## [1.3.0](https://github.com/Karasu-Lab/api.karasu256.com/compare/v1.2.0...v1.3.0) (2026-12-11)


### Features

* apply the local D1 migrations when starting dev ([005075b](https://github.com/Karasu-Lab/api.karasu256.com/commit/005075b922792a800a957ff0f98ee63aed6ec9d4))

## [1.2.0](https://github.com/Karasu-Lab/api.karasu256.com/compare/v1.1.0...v1.2.0) (2026-11-30)


### Features

* move permissions to D1 and reach auth data through api-auth.karasu256.com ([7b9ef0b](https://github.com/Karasu-Lab/api.karasu256.com/commit/7b9ef0b737889944b960dfc3e068cc53a1da9b17))

## [1.1.0](https://github.com/Karasu-Lab/api.karasu256.com/compare/v1.0.0...v1.1.0) (2026-11-29)


### Features

* add /api/version backed by the SERVER_VERSION variable ([df2ac35](https://github.com/Karasu-Lab/api.karasu256.com/commit/df2ac35842a69c95d1731d11e78eed9c91472742))
* add a proxy route for Mojang resource objects ([1af03c4](https://github.com/Karasu-Lab/api.karasu256.com/commit/1af03c4e9e53b2b37cd46c069396ec2a7d563008))
* add an internal endpoint that updates the user's image ([e439b14](https://github.com/Karasu-Lab/api.karasu256.com/commit/e439b142ce36024b0b9b8eb30324b2289c82715d))
* add api.karasu256.com and centralize permission handling in it ([6a7d4f1](https://github.com/Karasu-Lab/api.karasu256.com/commit/6a7d4f1de6820f2d0b69419b7f7154acafb5829b))
* add the api-auth previews endpoint and lay out endpoints by path ([5b3ee32](https://github.com/Karasu-Lab/api.karasu256.com/commit/5b3ee321f00431668209b1ff5fd9a9d6768df56d))
* add the internal user data endpoints for the accounts site ([25508c3](https://github.com/Karasu-Lab/api.karasu256.com/commit/25508c3a571027dbb37cddfaee5d0ecb581097b5))
* add the provider avatar deletion endpoint and rewrite missing avatar files ([dff0b8e](https://github.com/Karasu-Lab/api.karasu256.com/commit/dff0b8eeabca91b89fae32baef280b86ce384535))
* build the asset links from the ANDROID_DEEPLINK_INFO variable ([c8698dc](https://github.com/Karasu-Lab/api.karasu256.com/commit/c8698dc6b9767833606f31ec3c0ebd699989fd00))
* combine auth sessions with their device sources ([04cb5aa](https://github.com/Karasu-Lab/api.karasu256.com/commit/04cb5aaee85baa3a5ce3a657dab1f8516dbf2198))
* decide where a provider is used with signIn and link ([e463f2c](https://github.com/Karasu-Lab/api.karasu256.com/commit/e463f2cb8d9171f17b3414b78c1900fb9b4c88f5))
* default the previews endpoint to the api-auth worker from API_AUTH_WORKER_ID ([7194ab8](https://github.com/Karasu-Lab/api.karasu256.com/commit/7194ab8a317d1d72c4fb54d8da5cb7d38992e8a0))
* deploy a per-branch api.karasu256.com worker synced with GitHub branches ([c1ca21c](https://github.com/Karasu-Lab/api.karasu256.com/commit/c1ca21cef9148d432e501116804164b2b40ed3b4))
* filter the combined sessions by session id ([1fd53e4](https://github.com/Karasu-Lab/api.karasu256.com/commit/1fd53e4ec50c68e0a6f565048aa852c5caaedadb))
* gate the avatar endpoints on the avatar permissions ([19f41df](https://github.com/Karasu-Lab/api.karasu256.com/commit/19f41df05ef96fd3f9c6db48b2b87c84568ca897))
* include a reason in error responses ([2a2b262](https://github.com/Karasu-Lab/api.karasu256.com/commit/2a2b2628ddffa7df21148099a7a021f050c05d30))
* list only the providers api-auth returns ([41be1f7](https://github.com/Karasu-Lab/api.karasu256.com/commit/41be1f714b2ca1be41fef5b737a33017205b25fd))
* move the API under /api/v1 with legacy rewrites ([03b3018](https://github.com/Karasu-Lab/api.karasu256.com/commit/03b301860aafea790ad5d05153a934dcfd3502af))
* move the better-auth server to the api-auth worker ([85f771f](https://github.com/Karasu-Lab/api.karasu256.com/commit/85f771fd3102725a90fcacbb6edef8bacabf53af))
* proxy Firebase access through the internal endpoints ([475f707](https://github.com/Karasu-Lab/api.karasu256.com/commit/475f70742e84c4de24c9253edc6f65aa33689998))
* register mcp.karasu256.com as an internal API caller ([461bec5](https://github.com/Karasu-Lab/api.karasu256.com/commit/461bec58e15762beae5050ff623d2f2064b0108d))
* relay GitHub Release downloads through a proxy route ([25642d6](https://github.com/Karasu-Lab/api.karasu256.com/commit/25642d6334336d6eea1c9c7bf6ca9ea5311cfcba))
* rename the workspace package scope to karasu-lab and pin the published versions ([9f9f464](https://github.com/Karasu-Lab/api.karasu256.com/commit/9f9f464fed4b9d5b46d78acb0721190b7620a2ab))
* replace an api key's granted permissions through the internal endpoint ([983e92b](https://github.com/Karasu-Lab/api.karasu256.com/commit/983e92bd346452a6355950598cc5f9ef4771456f))
* resolve the previews worker and deployment URLs from Cloudflare ([132c764](https://github.com/Karasu-Lab/api.karasu256.com/commit/132c764adc5db3f6be8e0917fc688b0636213898))
* restore the internal provider avatar endpoint for the provider sync ([76ab8ff](https://github.com/Karasu-Lab/api.karasu256.com/commit/76ab8ffc43da7003ac3fc7f36d089bab15bf5013))
* return provider colors and the passkey provider ([c7716fb](https://github.com/Karasu-Lab/api.karasu256.com/commit/c7716fb01756fc97f05a73986fb82a250a821d13))
* serve asset links in the standard format ([b2af0bb](https://github.com/Karasu-Lab/api.karasu256.com/commit/b2af0bb30933231c9d3ce067f3cf0a4c27f160ab))
* serve karasu256.com's assetlinks.json from api.karasu256.com ([f12ee1f](https://github.com/Karasu-Lab/api.karasu256.com/commit/f12ee1fe26c2943ec391efa15353b145cb78ec06))
* serve permissions by operation and add the github endpoints ([07029c2](https://github.com/Karasu-Lab/api.karasu256.com/commit/07029c26961291c7ac8093056a059c8edf39373c))
* serve previews from /api/previews/:domain ([c402777](https://github.com/Karasu-Lab/api.karasu256.com/commit/c40277710321305b4a44bc95c7bbb637e3dbc5ef))
* serve the OAuth provider list and icons ([fe2c429](https://github.com/Karasu-Lab/api.karasu256.com/commit/fe2c429ca25727d424386eff7183a49b6a57baea))
* show the connected API host and branch in accounts debug settings ([a2c7973](https://github.com/Karasu-Lab/api.karasu256.com/commit/a2c797313c302ce00af060ee29384b0ba5035dcb))
* split authentication into auth.karasu256.com ([ac26b7d](https://github.com/Karasu-Lab/api.karasu256.com/commit/ac26b7d2ccc8104e304bcd6a948c67b89e5a391b))
* store provider avatars and issue avatar upload URLs ([e130c68](https://github.com/Karasu-Lab/api.karasu256.com/commit/e130c68328e5e6fcfa331192fbae1dc0c5c52400))
* trust only the recorded session sources ([570a09e](https://github.com/Karasu-Lab/api.karasu256.com/commit/570a09e02932243e83672c813f5aa7cffa92969f))
* verify app tokens over HTTP in local development ([1bc2a34](https://github.com/Karasu-Lab/api.karasu256.com/commit/1bc2a34cdb8d8c977b452b906eba97fb6585d04a))
* verify direct uploads and record them in the CDN database ([f53cc44](https://github.com/Karasu-Lab/api.karasu256.com/commit/f53cc4419abb588edabf215c94101fb3656ca348))
* verify the app token and the user session on the internal user endpoints ([6bd4476](https://github.com/Karasu-Lab/api.karasu256.com/commit/6bd4476b9a1dc72f012120d1d40a8402a4004928))


### Bug Fixes

* add the missing jobs key to the deploy workflow ([b4d5bf9](https://github.com/Karasu-Lab/api.karasu256.com/commit/b4d5bf9ee30961d5811949ca1071b4f8cb789bd1))
* add the pnpm workspace settings the standalone install needs ([4d82bf2](https://github.com/Karasu-Lab/api.karasu256.com/commit/4d82bf2a7e2b43b3367760746a4f74d453ea8785))
* apply D1 migrations with a dedicated API token ([3ca9a49](https://github.com/Karasu-Lab/api.karasu256.com/commit/3ca9a4968d43dd20421481dcbb00d303f6d15bf2))
* assemble the workspace from the hub dev branch ([4747564](https://github.com/Karasu-Lab/api.karasu256.com/commit/47475640ec359a78013561d2ca5934a3a607fa66))
* authenticate to GitHub Packages with the standard GITHUB_TOKEN ([7a7cc18](https://github.com/Karasu-Lab/api.karasu256.com/commit/7a7cc18caf6157bb9c14371578be134e1e184fad))
* bind CDN_DB to the created D1 databases ([cc23b7e](https://github.com/Karasu-Lab/api.karasu256.com/commit/cc23b7e1ed8494b30e2b0d555d5324914b68ef06))
* bind the cdn R2 bucket and cdn-db D1 database ([c0be4eb](https://github.com/Karasu-Lab/api.karasu256.com/commit/c0be4eba96731addbacd0c57539795fd495f316b))
* build error reasons from the upstream error messages ([7db8846](https://github.com/Karasu-Lab/api.karasu256.com/commit/7db88460367067b6390eafe4e6202a306736526e))
* call Firebase Auth through its REST API instead of firebase-admin ([a855fbf](https://github.com/Karasu-Lab/api.karasu256.com/commit/a855fbf62b5246e78b575bffd9b601791776adc0))
* collapse whitespace in error reasons in the error handler ([39c5e5e](https://github.com/Karasu-Lab/api.karasu256.com/commit/39c5e5e3a530f6efd0c32f0a9f4f23116db38965))
* connect api.karasu256.com to Postgres directly instead of via Hyperdrive ([778536d](https://github.com/Karasu-Lab/api.karasu256.com/commit/778536d826182807feee564b6eddf935beb7bf9e))
* give the preview worker its own D1 database and bucket ([e5055fe](https://github.com/Karasu-Lab/api.karasu256.com/commit/e5055fee7b4939d81ff04b703ae98c82a9f72e1a))
* host the preview on a separate dev-api worker ([b25069b](https://github.com/Karasu-Lab/api.karasu256.com/commit/b25069bc6c62dd96b8d50b903b6d1009ab764efd))
* inject the worker variables from GitHub Environments ([c728e90](https://github.com/Karasu-Lab/api.karasu256.com/commit/c728e90cf2d4bfcb134855e1cb275debc44b2ef5))
* inject the worker variables from GitHub Environments ([e726e04](https://github.com/Karasu-Lab/api.karasu256.com/commit/e726e041a51a021db1851f1d9b19677875c2f55f))
* issue signed CDN URLs for avatar uploads instead of S3 presigned URLs ([a530804](https://github.com/Karasu-Lab/api.karasu256.com/commit/a53080448a33a8b48e7617fe28341aaa504d1bbe))
* keep the local CDN_DB D1 database local ([185c845](https://github.com/Karasu-Lab/api.karasu256.com/commit/185c8459800bcf382e0bba595f27ae977391f94e))
* list previews through the Workers previews API with fewer token permissions ([f44c834](https://github.com/Karasu-Lab/api.karasu256.com/commit/f44c8349d65f89baef460e1534f49d5307fc9f5c))
* log every error from the global Elysia error handler ([6d69fce](https://github.com/Karasu-Lab/api.karasu256.com/commit/6d69fce0d0e9614b61cb0b2df2dfe515e7a60e27))
* log the issues when the environment validation fails ([6e0084d](https://github.com/Karasu-Lab/api.karasu256.com/commit/6e0084df44ac75244a5b84bab46135934a4d7dc8))
* make the local API reachable through the tunnel and stop failed API key checks ([b338eef](https://github.com/Karasu-Lab/api.karasu256.com/commit/b338eef0041404c1a5f492918ec1ba35f29de336))
* name the local R2 bucket and D1 database without the karasu-lab prefix ([d4895cb](https://github.com/Karasu-Lab/api.karasu256.com/commit/d4895cbffe092ff6efcb7268b06f49027dda2c70))
* read CF_TOKEN from its own secret instead of the deploy token ([53c6b2d](https://github.com/Karasu-Lab/api.karasu256.com/commit/53c6b2d2beed09a16b3c573187bf5cd66d20c434))
* read each worker's allowed dev hosts from its own yml ([d682c6a](https://github.com/Karasu-Lab/api.karasu256.com/commit/d682c6a807b714b5da8bb2fec272b3cf8966ec2b))
* read the internal request body once for the app token check ([fefb9d5](https://github.com/Karasu-Lab/api.karasu256.com/commit/fefb9d54d4c3340eb1f7742602ee3e21aa15c30d))
* register dev-api.karasu256.com as the preview domain ([8ab311d](https://github.com/Karasu-Lab/api.karasu256.com/commit/8ab311d76e6e2f82cb3d6f9d0017fe4f382b3c9b))
* report the invalid environment variables in the error message ([546224c](https://github.com/Karasu-Lab/api.karasu256.com/commit/546224c14f27b2af63e41efeb360a68136c56f65))
* resolve internal app public keys from the app registration instead of environment variables ([6364fd3](https://github.com/Karasu-Lab/api.karasu256.com/commit/6364fd31ab9f0373bf8016b1ea63312ed9b16bbe))
* restore Firebase private key newlines in the zod env schema ([1e14ffd](https://github.com/Karasu-Lab/api.karasu256.com/commit/1e14ffde7763069e6cdabee99aca6fb50a04d6b6))
* serve the provider icons with currentColor ([e2f8380](https://github.com/Karasu-Lab/api.karasu256.com/commit/e2f83805aa2a24e7c4a2a011f232eed0827e2380))
* stop validating session responses from api-auth ([b2dd43e](https://github.com/Karasu-Lab/api.karasu256.com/commit/b2dd43ebe788c7bf31b5c5425b08297aed32cc2b))
* verify the local session JWT against the issuer api-auth signs with ([1555f0a](https://github.com/Karasu-Lab/api.karasu256.com/commit/1555f0a723736f46e169226732748160a2a2ba48))
