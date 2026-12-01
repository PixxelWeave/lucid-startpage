// 旧地址（GitHub Pages）已停用。替换掉旧版 Service Worker：否则它会一直从缓存返回旧版页面，
// 永远看不到跳转。新版本安装后立即接管，清空旧缓存，把打开的页面带到新地址，然后注销自己。
// 不监听 fetch：之后的请求都走网络，拿到的是跳转页。

const TARGET = 'https://lucidstart.pixelweave.dev/'

self.addEventListener('install', () => self.skipWaiting())

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      // 先接管已打开的页面，才能调用 navigate
      await self.clients.claim()
      await Promise.all((await caches.keys()).map((name) => caches.delete(name)))
      const windows = await self.clients.matchAll({ type: 'window' })
      await Promise.all(windows.map((client) => client.navigate(TARGET).catch(() => {})))
      await self.registration.unregister()
    })(),
  )
})
