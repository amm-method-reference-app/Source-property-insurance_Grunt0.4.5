# Bring-up guide (Grunt 0.4.5 edition)

The real Grunt was never run. **Send the first real error back** so fixes use real output.

## 1. Start the backend (verified)
```powershell
$env:PINS_DEMO_PASSWORD = '<choose a 10+ character password with letters and digits>'
./scripts/setup.ps1
./scripts/run.ps1
```
Loopback only (127.0.0.1:8085). The backend serves `web/`.

## 2. Build with the real tool (not done here)
```
npm install -g grunt-cli     # with a Node.js of the 2014 era (UNVERIFIED which)
npm install
grunt build                  # writes web/
```

## 3. Likely failure points
plugin option names; Node/npm version incompatibilities with 2014-era packages; `grunt-contrib-cssmin` versus current CSS; `jshint` complaining about the `Pins` globals.
