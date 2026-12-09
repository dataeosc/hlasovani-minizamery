# Výsledky hlasování – výzva č. 2 (EOSC CZ)

Interaktivní přehled výsledků hlasování o výstupech minizáměrů výzvy č. 2.

- **Web:** https://dataeosc.github.io/hlasovani/
- **Data:** [`data.json`](data.json) – jeden řádek na výstup (pracovní skupina, typ, minizáměr, instituce žadatele, hlasy Ano / Zdržuji se / Ne, účast).

## Pravidla hodnocení

- **Kvórum:** hlasovalo alespoň 30 % oprávněných voličů. Počet oprávněných už nezahrnuje členy z instituce žadatele (střet zájmů).
- **Schválení:** Ano tvoří alespoň 50 % platných hlasů, tj. z Ano + Ne. Hlasy „Zdržuji se“ se do platných nepočítají.

Hranice jsou nastavené v `index.html` (konstanty `EV_KVORUM` a `EV_SCHVAL`).

## Soubory

| Soubor | Obsah |
|---|---|
| `index.html` | stránka s grafy, filtry a tabulkami |
| `shim.js` | načtení dat, výpočty souhrnů a překreslení při změně filtrů |
| `data.json` | data výstupů |

Stránka používá knihovnu [D3](https://d3js.org/) z CDN jsDelivr a nepotřebuje žádný build.

Zdroj: Seznam žádostí o stanovisko, výzva č. 2 (list „vystupy“). Stav dat k 8. 12. 2026.
