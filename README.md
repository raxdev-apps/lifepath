# Life Path

Topla poučna igra o življenju: od konca osnovne šole (15 let) do izhoda iz podganje dirke. Razporejaš prosti čas, skrbiš za zdravje, energijo, znanje in zabavo, izbiraš šolo, službo, stanovanje in naložbe. 1 korak = 1 mesec.

**Izdaja:** 2.0.1 (Faza A: dizajna · Faza B: zasloni · Faza C: vsebina in uravnoteženje · Faza D: angleščina) · **Jezik:** slovenščina in angleščina · **Ustvarjeno pri [RAXDEV](https://raxdev-apps.github.io/)**

## Igraj
- Odpri `index.html` v brskalniku – igra deluje tudi brez interneta in brez strežnika.
- Na GitHub Pages jo lahko namestiš kot aplikacijo (»Dodaj na začetni zaslon«).

## Jezik
- Igra se odpre v jeziku brskalnika: slovenski brskalnik → slovenščina, vsi drugi → angleščina (maskota je takrat **Ollie** namesto Mihe).
- Zamenjaš ga v *Nastavitve → Jezik*. Igra se znova naloži in nadaljuje, kjer si ostal/a.
- Prevodi so v kodi ob izvirniku: `(EN ? "angleško" : 'slovensko')`. Iskanje po besedilu v `index.html` najde oba jezika na istem mestu.
- Vnosi v dnevniku in imena posojil ostanejo v jeziku, v katerem so nastali.

## Objava na GitHub Pages
1. Ustvari nov repozitorij (npr. `life-path`) in vanj naloži **vse datoteke iz te mape** (tudi `.nojekyll` in mapo `icons`).
2. *Settings → Pages → Build and deployment → Source: Deploy from a branch*, izberi `main` in `/ (root)`.
3. Po minuti je igra na `https://<uporabnik>.github.io/life-path/`.

## Prijava z Google (shranjevanje v Google račun)
Igra shranjuje napredek v skrito mapo aplikacije na igralčevem Google Drive (`appDataFolder`) – brez lastnega strežnika in brez stroškov. Do nastavitve je gumb označen »KMALU«.

1. Odpri [Google Cloud Console](https://console.cloud.google.com/) → nov projekt »Life Path«.
2. *APIs & Services → Library* → omogoči **Google Drive API**.
3. *OAuth consent screen*: tip »External«, ime aplikacije, e-pošta, dodaj obsege `openid`, `email`, `profile` in `.../auth/drive.appdata`. Dokler je aplikacija v načinu »Testing«, dodaj testne uporabnike; za javno objavo jo pošlji v preverjanje.
4. *Credentials → Create credentials → OAuth client ID* → tip **Web application**. Pod *Authorized JavaScript origins* dodaj `https://<uporabnik>.github.io` (brez poti).
5. Kopiraj *Client ID* in ga v `index.html` vpiši v vrstico `const GOOGLE_CLIENT_ID = '';`.
6. Povečaj `CACHE` v `sw.js` in naloži na GitHub.

Prijava deluje samo na objavljeni strani (https), ne ob odprtju datoteke z diska ali v predogledu artifacta.

## Datoteke
| Datoteka | Namen |
| --- | --- |
| `index.html` | celotna igra (ena datoteka, vgrajena pisava in grafika) |
| `sw.js` | service worker – delovanje brez interneta |
| `manifest.webmanifest` | namestitev kot aplikacija (ime, barve, ikone) |
| `icons/` | ikone aplikacije (192, 512, maskable, Apple) |
| `CHANGELOG.md` | dnevnik sprememb |
| `PLAN_v2.0.md` | načrt moderne nadgradnje na v2.0 |

## Nova izdaja
Spremeni `VERSION` v `index.html` in `CACHE` v `sw.js` (npr. `lifepath-v1.0.1`), da igralci dobijo novo različico.

## Zasebnost
Brez sledenja, oglasov in piškotkov. Napredek se shrani v brskalnik na tvoji napravi (`localStorage`), po prijavi z Google pa tudi v skrito mapo igre na tvojem Google Drive, do katere ima dostop samo ta igra. Izvoz `.json` ali koda omogočata prenos na drugo napravo.

## Licence
Pisave Nunito, DM Sans in Poppins: SIL Open Font License 1.1. Igra: © 2026 RAXDEV, vse pravice pridržane.
