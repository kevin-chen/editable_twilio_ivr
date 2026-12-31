# Editable Twilio IVR schedule

This repository contains the static, password-protected schedule editor UI for
the [Twilio timesheet project](https://github.com/kevin-chen/twiliotimesheetproject).
The API, DynamoDB table, and EventBridge schedules remain managed by that
backend repository.

The UI reads and saves the recurring schedule through the configured HTTPS API.
It supports selecting workers, editing client schedules and call payloads,
adding workers, and visualizing overlapping weekly schedules. The shared editor
password is checked by the API and is never stored in this repository.
Clients and individual shifts can be enabled or disabled without removing their
configuration. Disabled shifts remain visible in the weekly chart with a muted,
dashed appearance and are not scheduled to place calls; disabling a client
disables all its shifts. Existing configurations default to enabled.
The weekly visualization, worker sections, client sections, skip-date panels,
and call settings start collapsed after loading the schedule and can be expanded
independently.
In the weekly visualization, leaving the optional worker filter unchecked shows
all workers; selected workers narrow the chart. Client filters are independent,
so selecting a client shows it for any worker who has that client.
Each client section lets you add and remove specific skip dates. A skipped date
applies only to that worker/client pair and is sent to the backend with the
schedule configuration.

## Deployment

Enable GitHub Pages for this repository with **GitHub Actions** as the source.
Pushes to `main` deploy the root directory. The API endpoint is configured in
`config.js`; update its `apiUrl` to the `ScheduleEditorApiUrl` output from the
backend CDK deployment when that endpoint changes.

The Pages site is expected at
`https://kevin-chen.github.io/editable_twilio_ivr/`. The backend's CORS
configuration must allow the Pages origin `https://kevin-chen.github.io`.

## Local development

Set `apiUrl` in `config.js` to the deployed API URL and serve this directory over
HTTP:

```sh
python3 -m http.server 8000
```

Open `http://localhost:8000` and enter the shared editor password. The backend
must allow `http://localhost:8000` in its CORS configuration.
