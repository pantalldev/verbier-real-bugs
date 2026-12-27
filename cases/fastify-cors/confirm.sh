#!/bin/bash
# Triggers the reported bug directly. Separate from Verbier's test. Usage: confirm.sh <address>
curl -s -i -H "origin: http://example.com" "$1/" | tr -d "\r" | grep -iE "^HTTP|^vary|^access-control-allow-origin" | xargs
