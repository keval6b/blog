---
title: "Password Managers"
date: 2026-09-03
draft: true
description: &description "1Password raised their prices, lets re-evalute the options."
tags: &tags
  - default
summary: *description
keywords: *tags
---

## Password Managers

I found password managers a few years ago, around the time there were adverts for them everywhere. I didn't get around to using one and generally used the same password for everything, bad practice as I was and am aware. Since I joined a company that used 1Password, I ended up utilising the free personal account that I automatically got with the company's business subscription. I spend a day or so setting it up everywhere and changing all my passwords. It was a nightmare but I got there in the end and was very happy using 1Password. I even found their SSH agent implementation and moved all my ssh keys into it. 

Password managers really do allow us to maintain a good personal security posture by removing the lazy human element from authentication. I cannot recommend them enough.

## 1Password's Price Hikes

That said, recently 1Password increased their subscription costs and I've been reconsidering setting up VaultWarden (a Bitwarden compatible server written in Rust). This means using the official Bitwarden clients with a very simple docker image as the server, hosted on my pre-existing home server.

## Setting up VaultWarden

I kid you not, this took me all of 20 minutes. My existing home server has a standardised layout and config already with backups. It was as simple as writing a new docker compose file and running `docker-compose up -d`.

```yaml
services:
  vaultwarden:
    image: vaultwarden/server:testing # There's a bug in latest at the time of writing that breaks the change password flow
    container_name: vaultwarden
    restart: unless-stopped
    environment:
      DOMAIN: "https://example.com"
    volumes:
      - /srv/data/vaultwarden:/data
    networks:
      - traefik
    labels:
      traefik.enable: true
      traefik.http.routers.vaultwarden.rule: Host(`example.com`)
      traefik.http.routers.vaultwarden.entrypoints: webs
      traefik.http.services.vaultwarden.loadBalancer.server.port: 80

networks:
  traefik:
    external: true
```

Perhaps I'll detail my latest home lab iteration because I truly believe this is as simple as it gets.

## Migrating Data - The First Hurdle

As everyone knows, migrating from one product to another is likely going to be a pain. This was no different.

Initially a quick web search turned up an export option in 1Password and an import option in VaultWarden. Sounds super simple right?


