
# DOCUMENTS PROJECT

This project is an exercise to develop a simple web application following best practices.
It should retrieve data from an endpoint (not implemented in here) and also get connected to a WebSocket to receive notifications.

It's intended to use the minimum libraries possibles neither framework, due lack of time some of them as to be used.



## NOTE:

Please review each README in each package, as long as it has been orchestrated to be a mono repo but with different services/libraries. 

[Component Library README](/packages/components-lib/README.md)

[Vite Web App README](/packages/documents-webapp/README.md)

[Share lib README](/packages/shared-lib/README.md)


* Lerna
  * Used to allow web-component-library and webapp to use the shared library
` 

The projects are inside the folders `packages`

```
/packages/components-lib - Web Component Library to share with another web projects (any framework)
/packages/documents-webapp - Vite project
/packages/shared-lib - Types, utilities functions to share with the other projects
```