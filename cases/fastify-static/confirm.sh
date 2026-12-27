#!/bin/bash
# Triggers the reported bug directly. Separate from Verbier's test. Usage: confirm.sh <address>
curl -s -o /dev/null -w "/contacts: %{http_code}, %{size_download} bytes\n" "$1/contacts"
