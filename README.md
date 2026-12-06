# OpsFlow — Open-source Operations Dashboard

OpsFlow is a lightweight, responsive starter dashboard for teams that coordinate riders, field staff, or delivery operations.

## Features

- At-a-glance team metrics
- Rider directory with add and edit actions
- Search and status filtering
- Completion-rate calculations
- CSV export
- Activity log
- Browser-local persistence using `localStorage`
- Responsive desktop and mobile layouts
- No build tools or dependencies required

## Run locally

1. Download or clone this repository.
2. Open `index.html` in a modern browser.

For a local development server, you can run:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Data and privacy

The included people and order figures are fictional demo data. They are only sample records to demonstrate the interface. Data you enter is stored in your browser's `localStorage`; it is not sent to a server. Clearing browser site data will remove locally stored records.

## Roadmap

- Optional backend and authentication
- Team and client account management
- Date-based reporting
- Role-based access
- Import from CSV

## Contributing

Issues and pull requests are welcome. Please describe the change, its motivation, and how it was tested.

## License

MIT — see [LICENSE](LICENSE).
