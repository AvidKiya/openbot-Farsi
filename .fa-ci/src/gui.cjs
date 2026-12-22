"use strict";
// Persian WinForms GUI script (executed via powershell.exe -STA -EncodedCommand as UTF-16LE base64,
// so Persian strings are immune to ANSI codepage issues). Communicates with the Bun/Node host via
// stdin-free protocol: writes actions to stdout lines, and the host writes log/status files.

const PS_SCRIPT = String.raw`
$ErrorActionPreference = 'Stop'
try {
  Add-Type -AssemblyName System.Windows.Forms
  Add-Type -AssemblyName System.Drawing
} catch {
  [Console]::Error.WriteLine('WinForms load failed: ' + $_.Exception.Message)
  exit 2
}

[System.Windows.Forms.Application]::EnableVisualStyles()

$form = New-Object System.Windows.Forms.Form
$form.Text = 'فارسی‌ساز OpenBot'
$form.ClientSize = New-Object System.Drawing.Size(740, 560)
$form.StartPosition = 'CenterScreen'
$form.MinimumSize = New-Object System.Drawing.Size(680, 540)
$form.Font = New-Object System.Drawing.Font('Tahoma', 9.5)
$form.BackColor = [System.Drawing.Color]::FromArgb(247, 248, 250)

$lblTitle = New-Object System.Windows.Forms.Label
$lblTitle.Text = 'فارسی‌ساز اپلیکیشن OpenBot'
$lblTitle.Location = New-Object System.Drawing.Point(20, 14)
$lblTitle.Size = New-Object System.Drawing.Size(700, 34)
$lblTitle.Font = New-Object System.Drawing.Font('Tahoma', 14, [System.Drawing.FontStyle]::Bold)
$lblTitle.TextAlign = [System.Drawing.ContentAlignment]::MiddleRight
$lblTitle.RightToLeft = 'Yes'
$form.Controls.Add($lblTitle)

$lblSub = New-Object System.Windows.Forms.Label
$lblSub.Text = 'مناسب OpenBot رسمی نسخه‌های 0.92.0 و 0.94.0 (و نسخه‌های مشابه) — بدون نیاز به نصب نسخهٔ فورک'
$lblSub.Location = New-Object System.Drawing.Point(20, 50)
$lblSub.Size = New-Object System.Drawing.Size(700, 24)
$lblSub.ForeColor = [System.Drawing.Color]::FromArgb(80, 86, 95)
$lblSub.TextAlign = [System.Drawing.ContentAlignment]::MiddleRight
$lblSub.RightToLeft = 'Yes'
$form.Controls.Add($lblSub)

$lblPath = New-Object System.Windows.Forms.Label
$lblPath.Text = 'پوشهٔ نصب OpenBot:'
$lblPath.Location = New-Object System.Drawing.Point(20, 82)
$lblPath.Size = New-Object System.Drawing.Size(700, 24)
$lblPath.TextAlign = [System.Drawing.ContentAlignment]::MiddleRight
$lblPath.RightToLeft = 'Yes'
$form.Controls.Add($lblPath)

$txtPath = New-Object System.Windows.Forms.TextBox
$txtPath.Location = New-Object System.Drawing.Point(20, 110)
$txtPath.Size = New-Object System.Drawing.Size(574, 28)
$txtPath.Text = $env:FA_GUI_INSTALL
$txtPath.RightToLeft = 'Yes'
$form.Controls.Add($txtPath)

$btnBrowse = New-Object System.Windows.Forms.Button
$btnBrowse.Location = New-Object System.Drawing.Point(604, 108)
$btnBrowse.Size = New-Object System.Drawing.Size(116, 32)
$btnBrowse.Text = 'انتخاب پوشه…'
$btnBrowse.FlatStyle = 'Flat'
$btnBrowse.RightToLeft = 'Yes'
$btnBrowse.Add_Click({
  $dlg = New-Object System.Windows.Forms.FolderBrowserDialog
  $dlg.Description = 'پوشه‌ای را انتخاب کنید که OpenBot.exe و resources\app.asar در آن قرار دارند'
  if ($txtPath.Text -and (Test-Path -LiteralPath $txtPath.Text)) { $dlg.SelectedPath = $txtPath.Text }
  if ($dlg.ShowDialog() -eq [System.Windows.Forms.DialogResult]::OK) {
    $txtPath.Text = $dlg.SelectedPath
  }
})
$form.Controls.Add($btnBrowse)

$btnApply = New-Object System.Windows.Forms.Button
$btnApply.Location = New-Object System.Drawing.Point(380, 156)
$btnApply.Size = New-Object System.Drawing.Size(340, 50)
$btnApply.Text = 'فارسی‌سازی OpenBot'
$btnApply.Font = New-Object System.Drawing.Font('Tahoma', 11, [System.Drawing.FontStyle]::Bold)
$btnApply.BackColor = [System.Drawing.Color]::FromArgb(36, 132, 96)
$btnApply.ForeColor = [System.Drawing.Color]::White
$btnApply.FlatStyle = 'Flat'
$btnApply.FlatAppearance.BorderSize = 0
$btnApply.RightToLeft = 'Yes'
$form.Controls.Add($btnApply)

$btnRestore = New-Object System.Windows.Forms.Button
$btnRestore.Location = New-Object System.Drawing.Point(20, 156)
$btnRestore.Size = New-Object System.Drawing.Size(340, 50)
$btnRestore.Text = 'بازگردانی به نسخهٔ اصلی (Restore)'
$btnRestore.Font = New-Object System.Drawing.Font('Tahoma', 10.5, [System.Drawing.FontStyle]::Bold)
$btnRestore.BackColor = [System.Drawing.Color]::FromArgb(120, 128, 142)
$btnRestore.ForeColor = [System.Drawing.Color]::White
$btnRestore.FlatStyle = 'Flat'
$btnRestore.FlatAppearance.BorderSize = 0
$btnRestore.RightToLeft = 'Yes'
$form.Controls.Add($btnRestore)

$lblState = New-Object System.Windows.Forms.Label
$lblState.Text = 'آماده'
$lblState.Location = New-Object System.Drawing.Point(20, 214)
$lblState.Size = New-Object System.Drawing.Size(700, 28)
$lblState.Font = New-Object System.Drawing.Font('Tahoma', 10, [System.Drawing.FontStyle]::Bold)
$lblState.TextAlign = [System.Drawing.ContentAlignment]::MiddleRight
$lblState.RightToLeft = 'Yes'
$form.Controls.Add($lblState)

$txtLog = New-Object System.Windows.Forms.TextBox
$txtLog.Location = New-Object System.Drawing.Point(20, 248)
$txtLog.Size = New-Object System.Drawing.Size(700, 262)
$txtLog.Multiline = $true
$txtLog.ScrollBars = 'Vertical'
$txtLog.ReadOnly = $true
$txtLog.BackColor = [System.Drawing.Color]::White
$txtLog.Font = New-Object System.Drawing.Font('Tahoma', 9)
$txtLog.RightToLeft = 'Yes'
$form.Controls.Add($txtLog)

$lblHint = New-Object System.Windows.Forms.Label
$lblHint.Text = 'نکته: پس از هر به‌روزرسانی رسمی OpenBot، این فایل را دوباره اجرا کنید تا فارسی‌سازی بازیابی شود.'
$lblHint.Location = New-Object System.Drawing.Point(20, 520)
$lblHint.Size = New-Object System.Drawing.Size(700, 28)
$lblHint.ForeColor = [System.Drawing.Color]::FromArgb(60, 90, 140)
$lblHint.TextAlign = [System.Drawing.ContentAlignment]::MiddleRight
$lblHint.RightToLeft = 'Yes'
$form.Controls.Add($lblHint)

$script:lastLog = ''
$script:prevState = 'idle'
$script:busyNow = $false
$script:noPopup = ($env:FA_GUI_SELFTEST -eq '1')

$timer = New-Object System.Windows.Forms.Timer
$timer.Interval = 400
$timer.Add_Tick({
  try {
    if ($env:FA_GUI_LOGFILE -and (Test-Path -LiteralPath $env:FA_GUI_LOGFILE)) {
      $txt = [System.IO.File]::ReadAllText($env:FA_GUI_LOGFILE, [System.Text.Encoding]::UTF8)
      if ($null -ne $txt -and $txt -ne $script:lastLog) {
        $script:lastLog = $txt
        $txtLog.Text = $txt
        $txtLog.SelectionStart = $txtLog.TextLength
        $txtLog.ScrollToCaret()
      }
    }
  } catch {}
  try {
    if ($env:FA_GUI_STATUS -and (Test-Path -LiteralPath $env:FA_GUI_STATUS)) {
      $raw = [System.IO.File]::ReadAllText($env:FA_GUI_STATUS, [System.Text.Encoding]::UTF8)
      if ($raw) {
        $s = $raw | ConvertFrom-Json
        $lblState.Text = [string]$s.label
        $busy = ([string]$s.state -eq 'busy')
        $btnApply.Enabled = (-not $busy)
        $btnRestore.Enabled = (-not $busy)
        $btnBrowse.Enabled = (-not $busy)
        $txtPath.Enabled = (-not $busy)
        if ($busy) {
          $lblState.ForeColor = [System.Drawing.Color]::FromArgb(50, 100, 180)
        } elseif ([string]$s.state -eq 'done') {
          $lblState.ForeColor = [System.Drawing.Color]::FromArgb(36, 132, 96)
        } elseif ([string]$s.state -eq 'error') {
          $lblState.ForeColor = [System.Drawing.Color]::FromArgb(190, 45, 45)
        }
        if (-not $script:noPopup -and ($s.state -eq 'done' -or $s.state -eq 'error') -and $script:prevState -eq 'busy') {
          $icon = [System.Windows.Forms.MessageBoxIcon]::Information
          if ($s.state -eq 'error') { $icon = [System.Windows.Forms.MessageBoxIcon]::Warning }
          [void][System.Windows.Forms.MessageBox]::Show($form, [string]$s.msg, 'فارسی‌ساز OpenBot', [System.Windows.Forms.MessageBoxButtons]::OK, $icon)
        }
        $script:prevState = [string]$s.state
      }
    }
  } catch {}
})
$timer.Start()

function Send-Action([string]$action) {
  $p = $txtPath.Text
  [Console]::Out.WriteLine($action + [string][char]9 + $p)
  [Console]::Out.Flush()
}

$btnApply.Add_Click({
  if ($btnApply.Enabled) {
    Send-Action 'APPLY'
  }
})
$btnRestore.Add_Click({
  if ($btnRestore.Enabled) {
    $r = [System.Windows.Forms.MessageBox]::Show($form, 'آیا می‌خواهید فایل‌های اصلی OpenBot بازگردانی شوند و فارسی‌سازی برداشته شود؟', 'بازگردانی OpenBot', [System.Windows.Forms.MessageBoxButtons]::YesNo, [System.Windows.Forms.MessageBoxIcon]::Question)
    if ($r -eq [System.Windows.Forms.DialogResult]::Yes) {
      Send-Action 'RESTORE'
    }
  }
})
$form.Add_FormClosing({
  $timer.Stop()
})

if ($env:FA_GUI_SELFTEST -eq '1') {
  $stTimer = New-Object System.Windows.Forms.Timer
  $stTimer.Interval = 2000
  $stTimer.Add_Tick({
    $stTimer.Stop()
    if ($env:FA_GUI_SELFTEST_ACTION -eq 'RESTORE') {
      Send-Action 'RESTORE'
    } else {
      $btnApply.PerformClick()
    }
  })
  $stTimer.Start()
  $doneTimer = New-Object System.Windows.Forms.Timer
  $doneTimer.Interval = 500
  $doneTimer.Add_Tick({
    try {
      if ($env:FA_GUI_STATUS -and (Test-Path -LiteralPath $env:FA_GUI_STATUS)) {
        $rr = [System.IO.File]::ReadAllText($env:FA_GUI_STATUS, [System.Text.Encoding]::UTF8) | ConvertFrom-Json
        if ([string]$rr.state -eq 'done' -or [string]$rr.state -eq 'error') {
          $doneTimer.Stop()
          $form.Close()
        }
      }
    } catch {}
  })
  $doneTimer.Start()
}

[void]$form.ShowDialog()
exit 0
`;

module.exports = { PS_SCRIPT };
