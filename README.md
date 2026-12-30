# Настолка — сайт для Netlify

Статичний сайт поруч із грою `nastolka`: головна, політика конфіденційності, видалення акаунта, підтримка і правила чату.

## Адреси для магазинів

Після деплою вставте ці URL у Play Console і App Store Connect:

| Поле | Шлях |
|---|---|
| Privacy Policy | `/privacy/` |
| Account deletion | `/delete-account/` |
| Support | `/support/` |

Очікуваний хост після створення сайту `nastolka-site`:

- `https://nastolka-site.netlify.app/privacy/`
- `https://nastolka-site.netlify.app/delete-account/`
- `https://nastolka-site.netlify.app/support/`

Якщо Netlify видасть інший піддомен, оновіть `canonical`, `sitemap.xml`, `robots.txt` і константу `kLegalSiteUrl` у грі.

## Локальний перегляд

```bash
python3 -m http.server 4173
```

Відкрийте `http://localhost:4173`.

## Деплой на Netlify

1. Перетягніть цю теку в Netlify Drop або підключіть репозиторій.
2. Build command залиште порожнім.
3. Publish directory: `.`
4. Увімкніть сповіщення форм `support` і `delete-account`.

`netlify.toml` уже містить заголовки безпеки й редіректи зі старих `.html` адрес.

## Мови

Сайт українською та англійською. Перемикач зберігає вибір у `localStorage`. Мова браузера `uk` відкриває українську з першого візиту.
