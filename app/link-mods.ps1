# Custom Kits: links the mods made with the app (the "mods" folder next to this file) into the game's mods folder,
# the one the player pasted in the app (mods\game-path.txt). Started hidden by "Custom Kits.bat"; it runs while the app is
# open (the app touches mods\.app-open every few seconds) and writes what it did to mods\game-link.txt, which the app shows.
# A link is a junction: the mod's files stay here, so a Fantasy update (it deletes the game's mods folder) never takes them.
$own = Join-Path $PSScriptRoot 'mods'
$note = Join-Path $own 'game-link.txt'
$alive = Join-Path $own '.app-open'
$pathFile = Join-Path $own 'game-path.txt'
New-Item -ItemType Directory -Force $own | Out-Null

# mods\game-numbers.txt: the catalog numbers the game's other mods have, for the app to give a new item one of its own: of each mod
# (a folder or a .vrmod, which is a zip) its id, the state of the ones made with the apps and its pinned item numbers. Read only.
$numbers = Join-Path $own 'game-numbers.txt'
Add-Type -AssemblyName System.IO.Compression.FileSystem
function Read-ModTomls($mod) {
  if ($mod.PSIsContainer) {
    $toml = Join-Path $mod.FullName 'mod.toml'; $pins = Join-Path $mod.FullName 'Framework/NumberPins'
    if (Test-Path -LiteralPath $toml) { [IO.File]::ReadAllText($toml) }
    if (Test-Path -LiteralPath $pins) { foreach ($f in Get-ChildItem -LiteralPath $pins -Filter *.toml) { [IO.File]::ReadAllText($f.FullName) } }
  }
  elseif ($mod.Extension -eq '.vrmod') {
    $zip = [IO.Compression.ZipFile]::OpenRead($mod.FullName)
    try {
      $found = $zip.Entries | Where-Object { $_.FullName -match '^(files[\\/])?(mod\.toml|Framework[\\/]NumberPins[\\/][^\\/]+\.toml)$' } | Sort-Object { $_.Name -ne 'mod.toml' }   # (some have it all below files/)
      foreach ($e in $found) { $r = New-Object IO.StreamReader($e.Open()); try { $r.ReadToEnd() } finally { $r.Dispose() } }
    }
    finally { $zip.Dispose() }
  }
}
function Get-ItemNumbers($game) {
  foreach ($mod in Get-ChildItem -LiteralPath $game) {
    try {
      foreach ($text in Read-ModTomls $mod) {
        $rows = $text -split '\r?\n'
        if ($rows -match '^space\s*=\s*"item_catalog"') { $rows -match '^".+"\s*=\s*\d+' }
        elseif ($rows -notmatch '^type\s*=\s*"VRFW\.Framework\.NumberPins"' -and $rows -match '^id\s*=') { ($rows -match '^id\s*=')[0]; $rows -match '^# (CUSTOMKITS|TECHCOLOURS) ' }
      }
    }
    catch { "# not read: $($mod.Name): $($_.Exception.Message)" }
  }
}

$started = Get-Date
$seen = ''
while ($true) {
  $lines = @()
  $game = if (Test-Path $pathFile) { (Get-Content -LiteralPath $pathFile -Raw -Encoding UTF8).Trim().Trim('"') } else { '' }
  if (-not $game) { $lines += 'nogame' }
  elseif ((Split-Path $game -Leaf) -ne 'mods' -or -not (Test-Path (Join-Path (Split-Path $game -Parent) 'nie.exe'))) { $lines += 'badgame' }
  else {
    $lines += "game $game"
    foreach ($d in Get-ChildItem $own -Directory) {
      if (-not (Test-Path (Join-Path $d.FullName 'mod.toml'))) { continue }
      $link = Join-Path $game $d.Name
      $item = Get-Item -LiteralPath $link -Force -ErrorAction SilentlyContinue
      # a link to anywhere else (the app folder was moved or replaced) would show the launcher no mod, or an old one: made again
      if ($item.LinkType -eq 'Junction' -and "$($item.Target)" -ne $d.FullName) { cmd /c rmdir "$link"; $item = $null }
      if (-not $item) {
        try { New-Item -ItemType Junction -Path $link -Target $d.FullName -ErrorAction Stop | Out-Null; $lines += "linked $($d.Name)" }
        catch { $lines += "error $($d.Name) $($_.Exception.Message)" }
      }
      elseif ($item.LinkType -eq 'Junction') { $lines += "linked $($d.Name)" }
      else { $lines += "exists $($d.Name)" }   # a real folder of that name (an older copy): never touched
    }
    # links to mods deleted in the app: only junctions that point into this folder, never a real folder
    foreach ($j in Get-ChildItem $game -Directory -Force | Where-Object { $_.LinkType -eq 'Junction' -and "$($_.Target)" -like "$own\*" -and -not (Test-Path "$($_.Target)") }) {
      cmd /c rmdir "$($j.FullName)"
    }
  }
  Set-Content -LiteralPath $note -Value $lines -Encoding UTF8
  if ($lines[0] -like 'game *') {   # read again only when a mod comes, goes or changes
    $now = $game + (Get-ChildItem -LiteralPath $game | ForEach-Object { "|$($_.Name) $($_.LastWriteTimeUtc.Ticks) $((Get-Item -LiteralPath (Join-Path $_.FullName 'mod.toml') -ErrorAction SilentlyContinue).LastWriteTimeUtc.Ticks)" })
    if ($now -ne $seen) { Set-Content -LiteralPath $numbers -Value @(Get-ItemNumbers $game) -Encoding UTF8; $seen = $now }
  }
  # stop when the app has been closed for 2 minutes (and was opened at all within 15)
  $last = if (Test-Path $alive) { (Get-Item $alive).LastWriteTime } else { $started }
  if (((Get-Date) - $last).TotalMinutes -gt 2 -and ((Get-Date) - $started).TotalMinutes -gt 15) { break }
  Start-Sleep -Seconds 3
}
