#!/bin/bash
# Triggers the reported bug directly. Separate from Verbier's test. Usage: confirm.sh <address>
curl -s -i "$1/items/$(printf "a%.0s" {1..101})" | tr -d "\r" | grep -iE "^HTTP|x-on-request|^{" | xargs
