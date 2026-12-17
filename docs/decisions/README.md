# Decision records

One file per decision that is costly to reverse, numbered in order. Each records the context, the
decision, the alternatives considered and the consequences. Supersede a record with a new one
rather than rewriting it.

| ADR                                            | Decision                                                              |
| ---------------------------------------------- | --------------------------------------------------------------------- |
| [0001](0001-cloudflare-workers-vite-plugin.md) | Host on Cloudflare Workers, built with `@cloudflare/vite-plugin` 1.x  |
| [0002](0002-d1-and-email-service.md)           | Store demo requests in D1 and notify through Cloudflare Email Service |
| [0003](0003-images-in-repository.md)           | Keep site images in the repository as Vite assets                     |
