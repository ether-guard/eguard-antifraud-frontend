# Eguard Front-end SDK

## Docs

Official URL: https://eguard.gitbook.io/docs/

## Installation

### Integration via CDN

```js
<script src="https://cdn.jsdelivr.net/npm/eguard@1.4.0/dist/sdk.min.js"></script>

<script>
  initSDK({
    endpoint: 'https://sentry.nevs.dev/eguard/identity/verify',
    seconds: 5, // default value
    onSnapshot: data => console.log('[hook] snapshot:', data), // optional
    debug: true // do not run in production!
  })
</script>
```

### Build from source

```shell
git clone https://github.com/ether-guard/eguard-antifraud-frontend

cd eguard-antifraud-frontend

pnpm i

pnpm build
```
