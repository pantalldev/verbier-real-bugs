#!/bin/bash
# Triggers the reported bug directly. Separate from Verbier's test. Usage: confirm.sh <address>
curl -s -i "$1/stream" | tr -d "\r" | grep -iE "^HTTP|^hello:" | xargs
