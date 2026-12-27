#!/bin/bash
# Triggers the reported bug directly. Separate from Verbier's test. Usage: confirm.sh <address>
curl -s -m 5 "$1/status" >/dev/null; sleep 1; curl -s -m 5 -o /dev/null -w "home page after /status: %{http_code}\n" "$1/"
