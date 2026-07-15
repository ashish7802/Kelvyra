$r = (Invoke-WebRequest -Uri 'http://localhost:3000' -UseBasicParsing).Content

if ($r -match '/portfolio') { Write-Host "ERROR: /portfolio link still present" } else { Write-Host "OK: /portfolio link removed" }
if ($r -match 'Explore Services') { Write-Host "OK: Explore Services button found" } else { Write-Host "ERROR: Explore Services button missing" }
if ($r -match 'Marcus Sterling') { Write-Host "ERROR: Fake name still present" } else { Write-Host "OK: Fake name removed" }
if ($r -match 'About Kelvyra') { Write-Host "OK: About section found" } else { Write-Host "ERROR: About section missing" }
if ($r -match 'Lighthouse Performance') { Write-Host "OK: Engineering stats found" } else { Write-Host "ERROR: Engineering stats missing" }
if ($r -match '120\+') { Write-Host "ERROR: Fake stat '120+' still present" } else { Write-Host "OK: Fake stat removed" }
