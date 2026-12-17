!macro customInstall
  # Chromium's Windows AppContainer needs read access to the installed runtime.
  nsExec::ExecToLog '"$SYSDIR\icacls.exe" "$INSTDIR" /grant "*S-1-15-2-1:(OI)(CI)(RX)"'
  Pop $0
!macroend
