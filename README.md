# Editable Twilio IVR schedule

This repository contains the static, password-protected schedule editor UI for
the [Twilio timesheet project](https://github.com/kevin-chen/twiliotimesheetproject).
The API, DynamoDB table, and EventBridge schedules remain managed by that
backend repository.

The UI reads and saves the recurring schedule through the configured HTTPS API.
It supports selecting workers, editing client schedules and call payloads,
adding workers, and visualizing overlapping weekly schedules. The shared editor
password is checked by the API and is never stored in this repository.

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
