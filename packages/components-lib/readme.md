
# Components library

* Stencil:
  * This library allows us to develop and build WebComponents in a way more scalable and easier to use. However, it's not adding something you can't reach using the WebCompnonent API
* Shared-lib: It requires it to use the shared types with WebApp and some utils/services

```
// Pre-requisites
$ yarn install

// In order to use it on the WebApp, you must build it first,
$ yarn build

// To run test
$ yarn test
```

This would generate a dist which the WebApp will consume directly (because we are not using any framework like React/Vue we can't instatiate them as a package).

* Google Material Icons: are being loaded directly from the URL, due the lack of time i'm using them, the ideal it would be to create a WebComponent like "IconComponent" which would load a font/svg depending the prop you pass by.

* Jest & Puppeteer: Stencil already runs jest under the hood and puppeter for the e2e 

##IMPORTANT

Some components might has too much "business logic", the proper solution would be to handle it on the "webapp" project. I had try to keep as much agnostic as possible.

Due the fact it's a Vite project without framework, for simplicity and for lack of time some business logic has been injected directly here.