# Настолка — сайт для Netlify

Статичний сайт поруч із грою `nastolka`: головна, політика конфіденційності, зведенка безпеки даних, умови використання, видалення акаунта, підтримка і правила чату.

## Адреси для магазинів

Після деплою вставте ці URL у Play Console і App Store Connect:

| Поле | Шлях |
|---|---|
| Privacy Policy | `/privacy/` |
| Data safety (дзеркало форми) | `/data-safety/` |
| Terms of Service | `/terms/` |
| Community rules (UGC) | `/community/` |
| Account deletion | `/delete-account/` |
| Support | `/support/` |

Публічний хост:

- `https://nastolka-app.netlify.app/privacy/`
- `https://nastolka-app.netlify.app/data-safety/`
- `https://nastolka-app.netlify.app/terms/`
- `https://nastolka-app.netlify.app/community/`
- `https://nastolka-app.netlify.app/delete-account/`
- `https://nastolka-app.netlify.app/support/`

Якщо Netlify видасть інший піддомен, оновіть `canonical`, `sitemap.xml`, `robots.txt` і константу `kLegalSiteUrl` у грі.

## Що яку декларацію Play закриває

| Секція Play Console | Сторінка | Ключові фрази |
|---|---|---|
| Політика конфіденційності | `/privacy/` | «5. Ads and purchases», AdMob, Advertising ID |
| Реклама | `/privacy/` §5 | банер + міжсторінкове, покупка прибирає |
| Вікові обмеження (UGC) | `/community/` | правила чату, кнопка скарги, реакція на скаргу |
| Безпека даних | `/data-safety/` | таблиця «collected / shared / why» |
| Дані для входу | `/privacy/` §4 | анонімний акаунт без email і пароля |
| Фінансові функції / покупки | `/terms/` §6 | Play Billing, non-consumable, повернення через Google Play |

Головна сторінка не повинна казати «no ads» — це суперечить декларації реклами.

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
5. Після деплою на формах з’явиться reCAPTCHA від Netlify. Локально її не видно.

`netlify.toml` уже містить заголовки безпеки й редіректи зі старих `.html` адрес.

### Перевірка після деплою

```bash
for p in privacy data-safety terms community delete-account support; do
  printf "%-14s " "/$p/"
  curl -s -o /dev/null -w "HTTP %{http_code}\n" "https://nastolka-app.netlify.app/$p/"
done
curl -s https://nastolka-app.netlify.app/privacy/ | grep -c "AdMob"
curl -s https://nastolka-app.netlify.app/ | grep -c "no ads"
```

Очікується: скрізь `HTTP 200`, `AdMob` ≥ 1, `no ads` = 0.

## Форми

`support` має теми: `Game`, `Chat report`, `Purchase or refund`, `Privacy`, `Account deletion`.
Застосунок відкриває `/support/?reason=chat`; у скрипті на сторінці є мапа алиасів
(`chat` → `Chat report`, `privacy`, `purchase`/`refund`, `deletion`), тож нові `reason`
з гри підхоплюються без правки HTML.

## Мова

Сайт лише англійською.
