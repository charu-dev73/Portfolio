// Real RepoCompass output, saved 24 Dec 2026. Do not edit file names, reasons or counts.
// stops: the suggested reading path, in order. x and y are map positions in percent (layout only, safe to move).
// roads: [a, b] means stop a imports stop b (indexes into stops).
window.REPO_MAPS = [
 {
  "repo": "pallets/flask",
  "pythonFiles": 83,
  "importLinks": 176,
  "stops": [
   {
    "file": "src/flask/__main__.py",
    "why": "Detected application entry point",
    "x": 9,
    "y": 22
   },
   {
    "file": "src/flask/cli.py",
    "why": "Detected application entry point",
    "x": 27,
    "y": 14
   },
   {
    "file": "src/flask/app.py",
    "why": "Imported by src/flask/cli.py",
    "x": 38,
    "y": 42
   },
   {
    "file": "src/flask/sansio/app.py",
    "why": "Dependency reached through src/flask/app.py",
    "x": 17,
    "y": 66
   },
   {
    "file": "src/flask/__init__.py",
    "why": "Imported by src/flask/cli.py",
    "x": 42,
    "y": 84
   },
   {
    "file": "src/flask/globals.py",
    "why": "Imported by src/flask/cli.py",
    "x": 62,
    "y": 62
   },
   {
    "file": "src/flask/ctx.py",
    "why": "Dependency reached through src/flask/app.py",
    "x": 58,
    "y": 20
   },
   {
    "file": "src/flask/templating.py",
    "why": "Dependency reached through src/flask/app.py",
    "x": 86,
    "y": 40
   }
  ],
  "roads": [
   [4, 2],
   [4, 6],
   [4, 5],
   [4, 7],
   [0, 1],
   [2, 1],
   [2, 6],
   [2, 5],
   [2, 3],
   [2, 7],
   [1, 4],
   [1, 2],
   [1, 5],
   [6, 2],
   [6, 5],
   [5, 2],
   [5, 6],
   [3, 6],
   [3, 7],
   [7, 6],
   [7, 5],
   [7, 3]
  ]
 },
 {
  "repo": "psf/requests",
  "pythonFiles": 37,
  "importLinks": 107,
  "stops": [
   {
    "file": "src/requests/__init__.py",
    "why": "Package public API",
    "x": 12,
    "y": 78
   },
   {
    "file": "src/requests/models.py",
    "why": "Core implementation module",
    "x": 24,
    "y": 48
   },
   {
    "file": "src/requests/sessions.py",
    "why": "Core implementation module",
    "x": 12,
    "y": 18
   },
   {
    "file": "src/requests/api.py",
    "why": "Core implementation module",
    "x": 42,
    "y": 16
   },
   {
    "file": "src/requests/utils.py",
    "why": "Imported by src/requests/__init__.py",
    "x": 52,
    "y": 46
   },
   {
    "file": "src/requests/adapters.py",
    "why": "Imported by src/requests/models.py",
    "x": 44,
    "y": 80
   },
   {
    "file": "src/requests/_types.py",
    "why": "Imported by src/requests/models.py",
    "x": 74,
    "y": 74
   },
   {
    "file": "src/requests/cookies.py",
    "why": "Imported by src/requests/models.py",
    "x": 84,
    "y": 26
   }
  ],
  "roads": [
   [0, 3],
   [0, 1],
   [0, 2],
   [0, 4],
   [6, 7],
   [6, 1],
   [5, 6],
   [5, 7],
   [5, 1],
   [5, 4],
   [3, 6],
   [3, 1],
   [3, 2],
   [7, 6],
   [7, 1],
   [1, 6],
   [1, 5],
   [1, 7],
   [1, 4],
   [2, 6],
   [2, 5],
   [2, 7],
   [2, 1],
   [2, 4],
   [4, 6],
   [4, 7],
   [4, 1]
  ]
 },
 {
  "repo": "Textualize/rich",
  "pythonFiles": 212,
  "importLinks": 730,
  "stops": [
   {
    "file": "rich/__main__.py",
    "why": "Detected application entry point",
    "x": 88,
    "y": 16
   },
   {
    "file": "rich/console.py",
    "why": "Imported by rich/__main__.py",
    "x": 66,
    "y": 28
   },
   {
    "file": "rich/text.py",
    "why": "Imported by rich/__main__.py",
    "x": 82,
    "y": 56
   },
   {
    "file": "rich/table.py",
    "why": "Imported by rich/__main__.py",
    "x": 60,
    "y": 80
   },
   {
    "file": "rich/style.py",
    "why": "Imported by rich/__main__.py",
    "x": 46,
    "y": 52
   },
   {
    "file": "rich/cells.py",
    "why": "Dependency reached through rich/console.py",
    "x": 36,
    "y": 18
   },
   {
    "file": "rich/segment.py",
    "why": "Imported by rich/__main__.py",
    "x": 16,
    "y": 40
   },
   {
    "file": "rich/panel.py",
    "why": "Imported by rich/__main__.py",
    "x": 24,
    "y": 80
   }
  ],
  "roads": [
   [0, 1],
   [0, 7],
   [0, 6],
   [0, 4],
   [0, 3],
   [0, 2],
   [1, 5],
   [1, 6],
   [1, 4],
   [1, 2],
   [7, 5],
   [7, 1],
   [7, 6],
   [7, 4],
   [7, 2],
   [6, 5],
   [6, 1],
   [6, 4],
   [6, 2],
   [3, 1],
   [3, 6],
   [3, 4],
   [3, 2],
   [2, 5],
   [2, 1],
   [2, 6],
   [2, 4]
  ]
 }
];
