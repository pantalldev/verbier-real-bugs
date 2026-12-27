#!/bin/bash
# Triggers the reported bug directly. Separate from Verbier's test. Usage: confirm.sh <address>
jar=$(mktemp); for i in 1 2; do curl -s -o /dev/null -w "%{http_code} " -b "$jar" -c "$jar" -H "content-type: application/json" -d '{"item":"mug"}' "$1/cart"; done; echo; rm "$jar"
